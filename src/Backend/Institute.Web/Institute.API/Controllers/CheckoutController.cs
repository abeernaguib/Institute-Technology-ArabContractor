

using Institute.Application.Interfaces.IService;
using Institute.Application.Services;
using Institute.Domain.Entities;
using Institute.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Logging;
using System.Text;

namespace Institute.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class CheckoutController : ControllerBase
    {
        private readonly ICheckoutService _checkoutService;
        private readonly FawryPaymentService _fawry;
        private readonly FawryPaymentProcessor _processor;
        private readonly ICurrentUserService _currentUser;
        private readonly ILogger<CheckoutController> _logger;

        public CheckoutController(
            ICheckoutService checkoutService,
            FawryPaymentService fawry,
            FawryPaymentProcessor processor,
            ICurrentUserService currentUser,
            ILogger<CheckoutController> logger)
        {
            _checkoutService = checkoutService;
            _fawry = fawry;
            _processor = processor;
            _currentUser = currentUser;
            _logger = logger;
        }

        /// <summary>
        /// POST /api/checkout/checkout
        /// Called by the React frontend when the user clicks "المتابعة إلى الدفع".
        /// 1. Gets the user from the Clerk JWT
        /// 2. Creates an Order from their Cart
        /// 3. Asks Fawry for a hosted checkout link
        /// 4. Returns { redirectUrl } — the frontend sends the browser there
        /// The order is marked paid later, by Fawry's webhook (see FawryWebhook).
        /// </summary>
        [HttpPost("checkout")]
        [EnableRateLimiting("CheckoutLimit")]
        public async Task<IActionResult> Checkout()
        {
            // 1️⃣ Get ClerkUserId from the JWT token
            var clerkUserId = _currentUser.UserId;
            if (string.IsNullOrEmpty(clerkUserId))
            {
                _logger.LogWarning("⚠️ Checkout attempt with no ClerkUserId.");
                return Unauthorized(new { success = false, message = "غير مصرح. يرجى تسجيل الدخول." });
            }

            // 2️⃣ Find the AppUser in the database
            var user = await _checkoutService.GetUserByClerkIdAsync(clerkUserId);
            if (user == null)
            {
                _logger.LogWarning("⚠️ Checkout: user not found in DB. ClerkId={ClerkId}", clerkUserId);
                return BadRequest(new { success = false, message = "المستخدم غير موجود في قاعدة البيانات." });
            }

            // 3️⃣ Create Order from the user's active Cart
            Order order;
            try
            {
                order = await _checkoutService.CreateOrderAsync(user.Id);
                _logger.LogInformation(
                    "🛒 Order created. OrderId={OrderId}, UserId={UserId}, Amount={Amount}",
                    order.Id, user.Id, order.TotalAmount);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(
                    "⚠️ CreateOrder failed. UserId={UserId}, Reason={Reason}",
                    user.Id, ex.Message);
                return BadRequest(new { success = false, message = ex.Message });
            }

            // Fawry needs the course titles, so reload the order with its items
            var fullOrder = await _checkoutService.GetOrderByIdAsync(order.Id) ?? order;

            // 4️⃣ Ask Fawry for the hosted checkout link
            var init = await _fawry.InitiateCheckoutAsync(fullOrder, user);
            if (!init.Success || string.IsNullOrEmpty(init.RedirectUrl))
            {
                _logger.LogError(
                    "❌ Fawry checkout failed. OrderId={OrderId}, Message={Message}",
                    fullOrder.Id, init.Message);

                // Nothing can ever pay this order: do not leave it pending
                fullOrder.Status = OrderStatus.Cancelled;
                await _checkoutService.UpdateOrderAsync(fullOrder);

                return StatusCode(502, new
                {
                    success = false,
                    message = init.Message ?? "فشل الاتصال ببوابة الدفع."
                });
            }

            _logger.LogInformation("🏦 Fawry checkout link created. OrderId={OrderId}", fullOrder.Id);

            // 5️⃣ Return the link to the React frontend
            return Ok(new
            {
                success = true,
                message = "تم إنشاء رابط الدفع بنجاح",
                data = new
                {
                    orderId = fullOrder.Id,
                    orderNumber = fullOrder.OrderNumber,
                    amount = fullOrder.TotalAmount,
                    redirectUrl = init.RedirectUrl
                }
            });
        }

        /// <summary>
        /// POST /api/checkout/fawry-webhook
        /// Fawry's server notification (v2). This is the authoritative "payment done" signal: it also covers
        /// customers who never come back to the site and cash payments made later at a Fawry outlet.
        ///
        /// Not authenticated by JWT: authenticity comes from the SHA-256 messageSignature.
        /// Any non-2xx answer makes Fawry send the notification again.
        /// Register this URL in the Fawry portal (Settings → Payment Notifications URL).
        /// </summary>
        [HttpPost("fawry-webhook")]
        [AllowAnonymous]
        public async Task<IActionResult> FawryWebhook()
        {
            string raw;
            using (var reader = new StreamReader(Request.Body, Encoding.UTF8))
                raw = await reader.ReadToEndAsync();

            var payload = FawryPaymentService.ParseWebhook(raw);
            if (payload == null || string.IsNullOrWhiteSpace(payload.MerchantRefNumber))
            {
                _logger.LogWarning("⚠️ Fawry webhook with an unreadable body.");
                return BadRequest();
            }

            // Forged / tampered request: reject it (not retryable)
            if (!_fawry.VerifyWebhookSignature(payload))
            {
                _logger.LogWarning(
                    "⚠️ Fawry webhook rejected: invalid signature. Ref={Ref}", payload.MerchantRefNumber);
                return BadRequest();
            }

            try
            {
                var result = await _processor.ProcessWebhookAsync(payload, raw);

                _logger.LogInformation(
                    "Fawry webhook {RequestId} for {Ref} ({Status}) → {State}",
                    payload.RequestId, payload.MerchantRefNumber, payload.OrderStatus, result.State);

                // Rejected (amount mismatch) cannot be fixed by a retry; everything else is acknowledged
                return result.State == PaymentState.Rejected ? BadRequest() : Ok();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Fawry webhook processing failed. Ref={Ref}", payload.MerchantRefNumber);
                return StatusCode(500); // Fawry will send it again
            }
        }

        /// <summary>
        /// GET /api/checkout/result?orderNumber=...
        /// Called by the "payment return" page after Fawry sends the customer back.
        /// It only READS the state set by the webhook; if the order is still pending it asks Fawry directly.
        /// Nothing in the URL is trusted as proof of payment (the customer can type anything there).
        /// status: "paid" | "pending" | "failed"
        /// </summary>
        [HttpGet("result")]
        [AllowAnonymous]
        public async Task<IActionResult> PaymentResult([FromQuery] string? orderNumber)
        {
            if (string.IsNullOrWhiteSpace(orderNumber))
                return BadRequest(new { success = false, message = "مرجع الطلب مفقود." });

            var order = await _checkoutService.GetOrderByNumberAsync(orderNumber);
            if (order == null)
            {
                _logger.LogWarning("⚠️ PaymentResult: order not found. OrderNumber={OrderNumber}", orderNumber);
                return NotFound(new { success = false, message = "الطلب غير موجود." });
            }

            // 🛡️ Order ownership (when the caller is logged in)
            if (User.Identity?.IsAuthenticated == true)
            {
                var currentUser = await _checkoutService.GetUserByClerkIdAsync(_currentUser.UserId);
                if (currentUser == null || order.UserId != currentUser.Id)
                {
                    _logger.LogWarning(
                        "⚠️ PaymentResult: ownership mismatch. OrderId={OrderId}, UserId={UserId}",
                        order.Id, currentUser?.Id);
                    return Forbid();
                }
            }

            var confirmation = order.Status == OrderStatus.Paid
                ? new PaymentConfirmation(PaymentState.Paid, order)
                : await _processor.RefreshFromFawryAsync(order.OrderNumber);

            var status = confirmation.State switch
            {
                PaymentState.Paid => "paid",
                PaymentState.Pending => "pending",
                _ => "failed"
            };

            string? message = confirmation.State switch
            {
                PaymentState.Failed => "لم تتم عملية الدفع أو تم إلغاؤها.",
                PaymentState.Rejected => "تعذر تأكيد الدفع تلقائياً. يرجى التواصل مع الدعم الفني.",
                PaymentState.NotFound => "الطلب غير موجود.",
                _ => null
            };

            return Ok(new
            {
                success = true,
                status,
                isSuccess = confirmation.State == PaymentState.Paid,
                orderId = order.Id,
                orderNumber = order.OrderNumber,
                message
            });
        }

        /// <summary>
        /// GET /api/checkout/order/{orderId}
        /// Returns order details — only for the order owner and only if Paid.
        /// </summary>
        [HttpGet("order/{orderId}")]
        public async Task<IActionResult> GetOrderDetails(int orderId)
        {
            if (orderId <= 0)
                return BadRequest(new { success = false, message = "رقم الطلب غير صحيح." });

            var order = await _checkoutService.GetOrderByIdAsync(orderId);
            if (order == null)
                return NotFound(new { success = false, message = "الطلب غير موجود." });

            if (order.Status != OrderStatus.Paid)
                return BadRequest(new { success = false, message = "لم يتم تأكيد الدفع بعد." });

            // 🛡️ Ownership check (the endpoint requires a logged-in user)
            var currentUser = await _checkoutService.GetUserByClerkIdAsync(_currentUser.UserId ?? "");
            if (currentUser == null || order.UserId != currentUser.Id)
            {
                _logger.LogWarning("⚠️ GetOrderDetails: ownership mismatch. OrderId={OrderId}", orderId);
                return Forbid();
            }

            return Ok(new
            {
                success = true,
                data = new
                {
                    orderId = order.Id,
                    orderNumber = order.OrderNumber,
                    totalAmount = order.TotalAmount,
                    currency = "EGP",
                    status = order.Status.ToString(),
                    createdAt = order.CreatedAt,
                    items = order.Items.Select(i => new
                    {
                        planworkId = i.PlanworkId,
                        price = i.Price,
                        roundId = i.RoundId,
                        roundStart = i.Round?.StartDate.ToString("yyyy-MM-dd"),
                        roundEnd = i.Round?.EndDate.ToString("yyyy-MM-dd")
                    })
                }
            });
        }
    }
}
