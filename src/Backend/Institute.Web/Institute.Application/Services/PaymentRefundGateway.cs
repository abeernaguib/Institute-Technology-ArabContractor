using Institute.Application.Interfaces.IService;
using Institute.Domain.Entities;
using Institute.Domain.Enums;

namespace Institute.Application.Services
{
    public class PaymentRefundGateway : IRefundGateway
    {
        private readonly FawryPaymentService _fawry;
        private readonly BankPaymentService _bank;

        public PaymentRefundGateway(FawryPaymentService fawry, BankPaymentService bank)
        {
            _fawry = fawry;
            _bank = bank;
        }

        public Task<(bool IsSuccess, string? GatewayResponse)> RefundAsync(
            Order order, Payment payment, decimal amount, string? reason)
        {
            var transactionRef = payment.TransactionRef ?? "";

            // New orders: Fawry. Orders paid before the switch (PaymentMethod.Visa) still refund through Banque Misr.
            return payment.Method == PaymentMethod.Fawry
                ? _fawry.RefundAsync(transactionRef, amount, reason)
                : _bank.RefundPaymentAsync(order.OrderNumber, transactionRef, amount);
        }
    }
}
