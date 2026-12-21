//using Institute.Domain.Entities;
//using System.Threading.Tasks;

//namespace Institute.Application.Interfaces.IService
//{
//    public interface ICheckoutService
//    {
//        Task<Order> CreateOrderAsync(int userId);
//        Task<AppUser> GetUserByClerkIdAsync(string clerkUserId);
//        Task UpdateOrderGatewayDataAsync(Order order);
//        Task<Order?> GetOrderByIdAsync(int orderId);
//     //   Task<Payment> ProcessPaymentAsync(int orderId, string transactionRef, string gatewayResponse, bool success);
//        Task<Payment> MarkOrderAsPaidAsync(Order order, string transactionRef, string gatewayResponse);
//        Task UpdateOrderAsync(Order order);
//    }
//}

using Institute.Domain.Entities;
using Institute.Domain.Enums;
using System.Threading.Tasks;

namespace Institute.Application.Interfaces.IService
{
    public interface ICheckoutService
    {
        Task<Order> CreateOrderAsync(int userId);
        Task<AppUser> GetUserByClerkIdAsync(string clerkUserId);
        Task UpdateOrderGatewayDataAsync(Order order);
        Task<Order?> GetOrderByIdAsync(int orderId);
        /// <summary>Finds an order by its public reference (Order.OrderNumber = the Fawry merchantRefNum).</summary>
        Task<Order?> GetOrderByNumberAsync(string orderNumber);
        //   Task<Payment> ProcessPaymentAsync(int orderId, string transactionRef, string gatewayResponse, bool success);
        Task<Payment> MarkOrderAsPaidAsync(Order order, string transactionRef, string gatewayResponse, PaymentMethod method = PaymentMethod.Fawry);
        Task UpdateOrderAsync(Order order);
    }
}