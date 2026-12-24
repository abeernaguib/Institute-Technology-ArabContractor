using Institute.Application.Interfaces;
using Institute.Application.Services;
using Institute.Domain.Entities;
using Institute.Domain.Enums;
using Institute.Domain.specifications;

namespace Institute.API.Helpers
{
    /// <summary>
    /// Safety net for lost webhooks: every 5 minutes asks Fawry about recent unpaid orders.
    /// </summary>
    public class FawryReconciliationService : BackgroundService
    {
        private readonly IServiceScopeFactory _scopes;
        private readonly ILogger<FawryReconciliationService> _logger;

        public FawryReconciliationService(IServiceScopeFactory scopes, ILogger<FawryReconciliationService> logger)
        {
            _scopes = scopes;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            using var timer = new PeriodicTimer(TimeSpan.FromMinutes(5));

            while (await timer.WaitForNextTickAsync(stoppingToken))
            {
                try
                {
                    // 48h = 24h reference lifetime + margin
                    var from = DateTime.UtcNow.AddHours(-48);
                    var to = DateTime.UtcNow.AddMinutes(-5);
                    List<string> numbers;

                    using (var scope = _scopes.CreateScope())
                    {
                        var orders = scope.ServiceProvider.GetRequiredService<IRepository<Order>>();
                        var spec = new BaseSpecification<Order>(o =>
                            (o.Status == OrderStatus.Pending || o.Status == OrderStatus.Cancelled) &&
                            o.CreatedAt >= from && o.CreatedAt <= to);
                        numbers = (await orders.GetAllWithSpecAsync(spec)).Select(o => o.OrderNumber).ToList();
                    }

                    foreach (var number in numbers)
                    {
                        if (stoppingToken.IsCancellationRequested) break;
                        try
                        {
                            // A scope per order: one failure must not poison the next DbContext
                            using var scope = _scopes.CreateScope();
                            var processor = scope.ServiceProvider.GetRequiredService<FawryPaymentProcessor>();
                            await processor.RefreshFromFawryAsync(number);
                        }
                        catch (Exception ex)
                        {
                            _logger.LogError(ex, "Fawry reconciliation failed for {OrderNumber}", number);
                        }
                    }
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    _logger.LogError(ex, "Fawry reconciliation cycle failed");
                }
            }
        }
    }
}
