using Institute.Application.Interfaces.IService;
using Institute.Domain.Entities;
using Institute.Domain.Enums;
using Microsoft.Extensions.Logging;

namespace Institute.Application.Services
{
    public enum PaymentState
    {
        /// <summary>The order is paid (now, or it already was).</summary>
        Paid,
        /// <summary>Not paid yet — the customer may still be on the Fawry page, or paying later (cash).</summary>
        Pending,
        /// <summary>Cancelled / expired / failed on Fawry's side.</summary>
        Failed,
        NotFound,
        /// <summary>The request was refused (e.g. paid amount differs from the order amount). Needs a human.</summary>
        Rejected
    }

    public sealed record PaymentConfirmation(PaymentState State, Order? Order = null, string? Message = null);

    /// <summary>
    /// The ONE place that turns a Fawry confirmation into "order paid + enrollments + email".
    /// Used by the webhook (primary path) and by the status check done when the customer returns (fallback).
    /// </summary>
    public class FawryPaymentProcessor
    {
        // Striped locks: the webhook, Fawry's retries and the "return page" check can hit the same order at the
        // same moment. Fixed size so it never grows. (Single instance; the status check inside also guards.)
        private static readonly SemaphoreSlim[] Gates =
            Enumerable.Range(0, 64).Select(_ => new SemaphoreSlim(1, 1)).ToArray();

        private static SemaphoreSlim GateFor(string key)
            => Gates[(uint)StringComparer.Ordinal.GetHashCode(key) % (uint)Gates.Length];

        private readonly ICheckoutService _checkout;
        private readonly FawryPaymentService _fawry;
        private readonly IOrderNotificationService _notification;
        private readonly ILogger<FawryPaymentProcessor> _logger;

        public FawryPaymentProcessor(
            ICheckoutService checkout,
            FawryPaymentService fawry,
            IOrderNotificationService notification,
            ILogger<FawryPaymentProcessor> logger)
        {
            _checkout = checkout;
            _fawry = fawry;
            _notification = notification;
            _logger = logger;
        }

        // ══════════════════════════════════════════════════════════════
        //  Webhook  (the caller has ALREADY verified the signature)
        // ══════════════════════════════════════════════════════════════
        public async Task<PaymentConfirmation> ProcessWebhookAsync(FawryWebhookPayload p, string rawPayload)
        {
            var orderNumber = p.MerchantRefNumber!;
            var gate = GateFor(orderNumber);
            await gate.WaitAsync();
            try
            {
                // Load AFTER taking the lock so we see what the other request just saved
                var order = await _checkout.GetOrderByNumberAsync(orderNumber);
                if (order == null)
                {
                    _logger.LogWarning("Fawry webhook for an unknown order {OrderNumber}", orderNumber);
                    return new PaymentConfirmation(PaymentState.NotFound);
                }

                var status = (p.OrderStatus ?? "").Trim().ToUpperInvariant();

                if (status == "PAID")
                {
                    if (order.Status == OrderStatus.Paid)
                        return new PaymentConfirmation(PaymentState.Paid, order, "already paid");

                    // Never mark an order as paid for a different amount than it was created with
                    if (p.OrderAmount != order.TotalAmount)
                    {
                        _logger.LogError(
                            "Fawry amount mismatch. OrderId={OrderId}, Expected={Expected}, Webhook={Actual}",
                            order.Id, order.TotalAmount, p.OrderAmount);
                        return new PaymentConfirmation(PaymentState.Rejected, order, "amount mismatch");
                    }

                    await FinalizePaidAsync(order, p.FawryRefNumber ?? p.RequestId ?? orderNumber, rawPayload);
                    return new PaymentConfirmation(PaymentState.Paid, order);
                }

                if (IsFinalFailure(status))
                {
                    await CancelIfPendingAsync(order, status);
                    return new PaymentConfirmation(PaymentState.Failed, order);
                }

                // NEW / UNPAID / REFUNDED / PARTIAL_REFUNDED ...: nothing to do here.
                // (Refunds are driven from our own RefundRequest flow, not from this notification.)
                return new PaymentConfirmation(
                    order.Status == OrderStatus.Paid ? PaymentState.Paid : PaymentState.Pending, order);
            }
            finally
            {
                gate.Release();
            }
        }

        // ══════════════════════════════════════════════════════════════
        //  Fallback: ask Fawry directly (customer is back on our site but the webhook has not arrived yet)
        // ══════════════════════════════════════════════════════════════
        public async Task<PaymentConfirmation> RefreshFromFawryAsync(string orderNumber)
        {
            var gate = GateFor(orderNumber);
            await gate.WaitAsync();
            try
            {
                var order = await _checkout.GetOrderByNumberAsync(orderNumber);
                if (order == null)
                    return new PaymentConfirmation(PaymentState.NotFound);

                if (order.Status == OrderStatus.Paid)
                    return new PaymentConfirmation(PaymentState.Paid, order);

                // Pending AND Cancelled are both checked: an order we cancelled when the customer started a
                // newer checkout can still be paid on Fawry's side — that money must not be lost.
                var st = await _fawry.GetPaymentStatusAsync(order.OrderNumber);

                if (!st.Success)
                {
                    // Fawry could not tell us. Not a failure: the webhook may still arrive.
                    _logger.LogInformation("Fawry status unavailable for {OrderNumber}: {Message}", orderNumber, st.Message);
                    return new PaymentConfirmation(
                        order.Status == OrderStatus.Cancelled ? PaymentState.Failed : PaymentState.Pending, order);
                }

                if (st.Status == "PAID")
                {
                    if (st.OrderAmount != order.TotalAmount)
                    {
                        _logger.LogError(
                            "Fawry amount mismatch (status API). OrderId={OrderId}, Expected={Expected}, Fawry={Actual}",
                            order.Id, order.TotalAmount, st.OrderAmount);
                        return new PaymentConfirmation(PaymentState.Rejected, order, "amount mismatch");
                    }

                    await FinalizePaidAsync(order, st.FawryRefNumber ?? orderNumber, st.Raw ?? "VerifiedByFawryStatusApi");
                    return new PaymentConfirmation(PaymentState.Paid, order);
                }

                if (IsFinalFailure(st.Status))
                {
                    await CancelIfPendingAsync(order, st.Status);
                    return new PaymentConfirmation(PaymentState.Failed, order);
                }

                // NEW / UNPAID: still waiting
                return new PaymentConfirmation(
                    order.Status == OrderStatus.Cancelled ? PaymentState.Failed : PaymentState.Pending, order);
            }
            finally
            {
                gate.Release();
            }
        }

        // ══════════════════════════════════════════════════════════════
        private static bool IsFinalFailure(string status)
            => status is "CANCELED" or "CANCELLED" or "EXPIRED" or "FAILED";

        private async Task FinalizePaidAsync(Order order, string fawryRef, string rawResponse)
        {
            if (order.Status == OrderStatus.Cancelled)
                _logger.LogWarning(
                    "Fawry paid an order that had been cancelled (customer started a newer checkout). OrderId={OrderId}. " +
                    "Marking it paid; check that the customer was not charged twice.", order.Id);

            await _checkout.MarkOrderAsPaidAsync(order, fawryRef, rawResponse, PaymentMethod.Fawry);

            _logger.LogInformation(
                "✅ Fawry payment confirmed. OrderId={OrderId}, FawryRef={Ref}, UserId={UserId}, Amount={Amount}",
                order.Id, fawryRef, order.UserId, order.TotalAmount);

            // Email notification — a failure here must never affect the payment
            try
            {
                await _notification.NotifyOrderPaidAsync(order.Id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Order-paid email failed. OrderId={OrderId}", order.Id);
            }
        }

        private async Task CancelIfPendingAsync(Order order, string fawryStatus)
        {
            // A late "expired" must never downgrade an order that is already paid
            if (order.Status != OrderStatus.Pending)
                return;

            order.Status = OrderStatus.Cancelled;
            await _checkout.UpdateOrderAsync(order);
            _logger.LogInformation("Fawry order {Status}. OrderId={OrderId} cancelled.", fawryStatus, order.Id);
        }
    }
}
