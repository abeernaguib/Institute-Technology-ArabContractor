using Institute.Domain.Entities;

namespace Institute.Application.Interfaces.IService
{
    /// <summary>
    /// Sends a refund to whichever gateway took the original payment
    /// (Fawry for new orders, Banque Misr for orders paid before the switch).
    /// </summary>
    public interface IRefundGateway
    {
        Task<(bool IsSuccess, string? GatewayResponse)> RefundAsync(
            Order order, Payment payment, decimal amount, string? reason);
    }
}
