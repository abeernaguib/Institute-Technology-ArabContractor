using Azure;
using Institute.Application.Configurations;
using Institute.Domain.Entities;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using System.Globalization;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace Institute.Application.Services
{
    // ── Result types ──────────────────────────────────────────────────────

    public class FawryCheckoutResult
    {
        public bool Success { get; set; }
        public string? Message { get; set; }
        public string? RedirectUrl { get; set; }
    }

    public class FawryStatusResult
    {
        /// <summary>false = Fawry could not tell us (network error, unknown order...). NOT the same as "unpaid".</summary>
        public bool Success { get; set; }
        public string? Message { get; set; }

        /// <summary>PAID, CANCELED, EXPIRED, FAILED, NEW, UNPAID, ...</summary>
        public string Status { get; set; } = "UNKNOWN";
        public string? FawryRefNumber { get; set; }
        public decimal PaymentAmount { get; set; }
        public decimal OrderAmount { get; set; }
        public string? Raw { get; set; }
    }

    /// <summary>Fields of the Fawry server notification (webhook) v2 that we use.</summary>
    public class FawryWebhookPayload
    {
        public string? RequestId { get; set; }
        public string? FawryRefNumber { get; set; }
        public string? MerchantRefNumber { get; set; }
        public string? OrderStatus { get; set; }
        public string? PaymentMethod { get; set; }
        public string? PaymentReferenceNumber { get; set; }
        public string? MessageSignature { get; set; }
        public decimal PaymentAmount { get; set; }
        public decimal OrderAmount { get; set; }
    }

    /// <summary>
    /// Fawry Pay "hosted checkout" integration:
    ///   1. InitiateCheckoutAsync → returns the Fawry page URL the customer is redirected to
    ///   2. Fawry calls our webhook (ParseWebhook / VerifyWebhookSignature)
    ///   3. GetPaymentStatusAsync → server-to-server fallback when the webhook is late
    ///   4. RefundAsync → refund back to the original payment method
    /// </summary>
    public class FawryPaymentService
    {
        public const string HttpClientName = "FawryClient";

        private static readonly CultureInfo Inv = CultureInfo.InvariantCulture;

        private static readonly JsonSerializerOptions JsonOptions = new()
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
            Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
        };

        private readonly IHttpClientFactory _httpClientFactory;
        private readonly FawrySettings _settings;
        private readonly ILogger<FawryPaymentService> _logger;

        public FawryPaymentService(
            IHttpClientFactory httpClientFactory,
            IOptions<FawrySettings> options,
            ILogger<FawryPaymentService> logger)
        {
            _httpClientFactory = httpClientFactory;
            _settings = options.Value;
            _logger = logger;
        }

        // ══════════════════════════════════════════════════════════════
        //  1) Initiate checkout
        // ══════════════════════════════════════════════════════════════

        /// <summary>
        /// order.Items (with Planwork loaded) must be filled in.
        /// The Fawry merchantRefNum is order.OrderNumber, which is also how we find the order again.
        /// </summary>
        public async Task<FawryCheckoutResult> InitiateCheckoutAsync(Order order, AppUser user)
        {
            if (!_settings.IsConfigured)
            {
                _logger.LogError("Fawry is not configured (MerchantCode / SecurityKey / ReturnUrl missing).");
                return Fail("بوابة الدفع غير مهيأة حالياً. يرجى التواصل مع الدعم الفني.");
            }

            // Fawry rejects items with price 0; free items are still enrolled when the order is paid.
            var lines = order.Items
                .Where(i => i.Price > 0)
                .OrderBy(i => i.PlanworkId)
                .Select(i => new ChargeItem
                {
                    ItemId = i.PlanworkId.ToString(Inv),
                    // Firewall test: plain text outside Production
                    Description = _settings.IsProduction
                        ? Trunc(i.Planwork?.ServiceTitle, 200) ?? $"Course {i.PlanworkId}"
                        : $"Course {i.PlanworkId}",
                    Price = i.Price,
                    Quantity = 1
                })
                .ToList();

            if (lines.Count == 0)
                return Fail("لا توجد دورات مدفوعة في هذا الطلب.");

            // Fawry charges the sum of the items, and the webhook amount is compared to order.TotalAmount:
            // they must be identical.
            if (lines.Sum(l => l.Price) != order.TotalAmount)
            {
                _logger.LogError("Fawry: items total {Items} != order total {Total}. OrderId={OrderId}",
                    lines.Sum(l => l.Price), order.TotalAmount, order.Id);
                return Fail("إجمالي الطلب غير متطابق مع أسعار الدورات. يرجى مراجعة السلة.");
            }

            var customerProfileId = user.Id.ToString(Inv);

            var signature = FawrySignatureHelper.GenerateCheckoutLinkSignature(
                _settings.MerchantCode,
                order.OrderNumber,
                customerProfileId,
                _settings.ReturnUrl,
                lines.Select(l => (l.ItemId, l.Quantity, l.Price)),
                _settings.SecurityKey);

            var fullName = $"{user.FirstName} {user.LastName}".Trim();

            var request = new CheckoutRequest
            {
                MerchantCode = _settings.MerchantCode,
                MerchantRefNum = order.OrderNumber,
                CustomerProfileId = customerProfileId,
                CustomerName = !_settings.IsProduction
                    ? "Test User"
                    : string.IsNullOrWhiteSpace(fullName) ? user.Username : fullName,
                CustomerEmail = string.IsNullOrWhiteSpace(user.Email) ? null : user.Email,
                CustomerMobile = NormalizeEgyptMobile(user.Phone),
                Language = string.IsNullOrWhiteSpace(_settings.Language) ? "ar-eg" : _settings.Language,
                ChargeItems = lines,
                ReturnUrl = _settings.ReturnUrl,
                OrderWebHookUrl = string.IsNullOrWhiteSpace(_settings.WebhookUrl) ? null : _settings.WebhookUrl,
                PaymentExpiry = DateTimeOffset.UtcNow.AddHours(24).ToUnixTimeMilliseconds(),
                Signature = signature,
                AuthCaptureModePayment = false
                // PaymentMethod is intentionally NOT sent: the customer picks any method enabled on our Fawry account.
            };

            try
            {
                var client = _httpClientFactory.CreateClient(HttpClientName);
                using var content = new StringContent(
                    JsonSerializer.Serialize(request, JsonOptions), Encoding.UTF8, "application/json");

                using var response = await client.PostAsync(_settings.InitUrl, content);
                var body = (await response.Content.ReadAsStringAsync()).Trim();

                // Staging only: show Fawry's real answer on screen to find the problem.
                string Explain(string normal) => _settings.IsProduction
                    ? normal
                    : $"رد فوري (HTTP {(int)response.StatusCode}): {Truncate(body)}";

                if (!response.IsSuccessStatusCode)
                {
                    _logger.LogError("Fawry init failed. HTTP {Status}. OrderId={OrderId}. Body={Body}",
                        (int)response.StatusCode, order.Id, Truncate(body));
                    return Fail(Explain("فشل الاتصال ببوابة الدفع. يرجى المحاولة مرة أخرى."));
                }

                string? redirectUrl;

                // The init endpoint answers either with JSON ({ redirectUrl, statusCode, ... }) or with the bare URL.
                if (body.StartsWith("{"))
                {
                    using var doc = JsonDocument.Parse(body);
                    var root = doc.RootElement;
                    var statusCode = Int(root, "statusCode");
                    redirectUrl = Str(root, "redirectUrl");

                    if (string.IsNullOrWhiteSpace(redirectUrl) || (statusCode.HasValue && statusCode.Value != 200))
                    {
                        _logger.LogError("Fawry init rejected. OrderId={OrderId}. Code={Code}. Description={Description}",
                            order.Id, statusCode, Str(root, "statusDescription"));
                        return Fail(Explain("رفضت بوابة الدفع الطلب. يرجى المحاولة مرة أخرى أو التواصل مع الدعم."));
                    }
                }
                else
                {
                    redirectUrl = body.Trim('"');
                }

                if (!redirectUrl.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
                {
                    _logger.LogError("Fawry init returned an unexpected response. OrderId={OrderId}. Body={Body}",
                        order.Id, Truncate(body));
                    return Fail(Explain("استجابة غير متوقعة من بوابة الدفع. يرجى المحاولة لاحقاً."));
                }

                return new FawryCheckoutResult { Success = true, RedirectUrl = redirectUrl };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Fawry init threw. OrderId={OrderId}", order.Id);
                return Fail("تعذر الاتصال ببوابة الدفع. يرجى المحاولة لاحقاً.");
            }

            static FawryCheckoutResult Fail(string message) => new() { Success = false, Message = message };
        }
        // ══════════════════════════════════════════════════════════════
        //  2) Webhook
        // ══════════════════════════════════════════════════════════════

        /// <summary>Returns null when the body is not a JSON object.</summary>
        public static FawryWebhookPayload? ParseWebhook(string raw)
        {
            try
            {
                using var doc = JsonDocument.Parse(raw);
                var r = doc.RootElement;
                if (r.ValueKind != JsonValueKind.Object)
                    return null;

                return new FawryWebhookPayload
                {
                    RequestId = Str(r, "requestId"),
                    FawryRefNumber = Str(r, "fawryRefNumber"),
                    MerchantRefNumber = Str(r, "merchantRefNumber"),
                    OrderStatus = Str(r, "orderStatus"),
                    PaymentMethod = Str(r, "paymentMethod"),
                    // (sic) Fawry spells this field "paymentRefrenceNumber"
                    PaymentReferenceNumber = Str(r, "paymentRefrenceNumber") ?? Str(r, "paymentReferenceNumber"),
                    MessageSignature = Str(r, "messageSignature"),
                    PaymentAmount = Dec(r, "paymentAmount"),
                    OrderAmount = Dec(r, "orderAmount")
                };
            }
            catch (JsonException)
            {
                return null;
            }
        }

        public bool VerifyWebhookSignature(FawryWebhookPayload p)
            => FawrySignatureHelper.VerifyWebhookSignature(
                p.FawryRefNumber, p.MerchantRefNumber, p.PaymentAmount, p.OrderAmount,
                p.OrderStatus, p.PaymentMethod, p.PaymentReferenceNumber,
                p.MessageSignature, _settings.SecurityKey);

        // ══════════════════════════════════════════════════════════════
        //  3) Payment status (fallback when the webhook has not arrived)
        // ══════════════════════════════════════════════════════════════

        public async Task<FawryStatusResult> GetPaymentStatusAsync(string merchantRefNum)
        {
            if (!_settings.IsConfigured)
                return new FawryStatusResult { Success = false, Message = "Fawry is not configured." };

            try
            {
                var signature = FawrySignatureHelper.GenerateGetStatusSignature(
                    _settings.MerchantCode, merchantRefNum, _settings.SecurityKey);

                // merchantCode can contain '+', '/' and '=' → must be URL-encoded
                var url = $"{_settings.StatusUrl}" +
                          $"?merchantCode={Uri.EscapeDataString(_settings.MerchantCode)}" +
                          $"&merchantRefNumber={Uri.EscapeDataString(merchantRefNum)}" +
                          $"&signature={signature}";

                var client = _httpClientFactory.CreateClient(HttpClientName);
                using var response = await client.GetAsync(url);
                var body = (await response.Content.ReadAsStringAsync()).Trim();

                if (!body.StartsWith("{"))
                {
                    _logger.LogWarning("Fawry status: unexpected response. HTTP {Status}. Body={Body}",
                        (int)response.StatusCode, Truncate(body));
                    return new FawryStatusResult { Success = false, Message = "Unexpected response from Fawry.", Raw = body };
                }

                using var doc = JsonDocument.Parse(body);
                var root = doc.RootElement;

                var paymentStatus = Str(root, "paymentStatus");
                var orderStatus = Str(root, "orderStatus");

                if (paymentStatus == null && orderStatus == null)
                {
                    // Typically an error such as "order not found"
                    return new FawryStatusResult
                    {
                        Success = false,
                        Message = Str(root, "statusDescription") ?? "No status returned by Fawry.",
                        Raw = body
                    };
                }

                return new FawryStatusResult
                {
                    Success = true,
                    Status = NormalizeStatus(paymentStatus, orderStatus),
                    FawryRefNumber = Str(root, "fawryRefNumber"),
                    PaymentAmount = Dec(root, "paymentAmount"),
                    OrderAmount = Dec(root, "orderAmount"),
                    Raw = body
                };
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Fawry status check failed for {Ref}", merchantRefNum);
                return new FawryStatusResult { Success = false, Message = ex.Message };
            }
        }

        // ══════════════════════════════════════════════════════════════
        //  4) Refund
        // ══════════════════════════════════════════════════════════════

        /// <param name="fawryRefNumber">The Fawry reference we saved in Payment.TransactionRef.</param>
        public async Task<(bool IsSuccess, string? GatewayResponse)> RefundAsync(
            string fawryRefNumber, decimal amount, string? reason)
        {
            if (!_settings.IsConfigured)
                return (false, "Fawry is not configured.");

            try
            {
                var signature = FawrySignatureHelper.GenerateRefundSignature(
                    _settings.MerchantCode, fawryRefNumber, amount, reason, _settings.SecurityKey);

                var request = new RefundRequest
                {
                    MerchantCode = _settings.MerchantCode,
                    ReferenceNumber = fawryRefNumber,
                    RefundAmount = amount,
                    Reason = string.IsNullOrEmpty(reason) ? null : reason,
                    Signature = signature
                };

                var client = _httpClientFactory.CreateClient(HttpClientName);
                using var content = new StringContent(
                    JsonSerializer.Serialize(request, JsonOptions), Encoding.UTF8, "application/json");

                using var response = await client.PostAsync(_settings.RefundUrl, content);
                var body = (await response.Content.ReadAsStringAsync()).Trim();

                if (!response.IsSuccessStatusCode || !body.StartsWith("{"))
                    return (false, body);

                using var doc = JsonDocument.Parse(body);
                return (Int(doc.RootElement, "statusCode") == 200, body);
            }
            catch (Exception ex)
            {
                return (false, ex.Message);
            }
        }

        // ══════════════════════════════════════════════════════════════
        //  Helpers
        // ══════════════════════════════════════════════════════════════

        /// <summary>One value: PAID wins; otherwise a final failure status; otherwise whatever Fawry said.</summary>
        internal static string NormalizeStatus(string? paymentStatus, string? orderStatus)
        {
            var p = paymentStatus?.Trim().ToUpperInvariant();
            var o = orderStatus?.Trim().ToUpperInvariant();

            if (p == "PAID" || o == "PAID") return "PAID";

            foreach (var s in new[] { o, p })
            {
                if (s is "CANCELED" or "CANCELLED") return "CANCELED";
                if (s is "EXPIRED" or "FAILED") return s;
            }

            return o ?? p ?? "UNKNOWN";
        }

        /// <summary>Keeps only valid Egyptian mobiles (01xxxxxxxxx); anything else is simply not sent.</summary>
        internal static string? NormalizeEgyptMobile(string? phone)
        {
            if (string.IsNullOrWhiteSpace(phone)) return null;

            var digits = new string(phone.Where(c => c is >= '0' and <= '9').ToArray());

            if (digits.StartsWith("0020")) digits = "0" + digits[4..];
            else if (digits.StartsWith("20") && digits.Length == 12) digits = "0" + digits[2..];
            else if (digits.Length == 10 && digits.StartsWith("1")) digits = "0" + digits;

            return System.Text.RegularExpressions.Regex.IsMatch(digits, "^01[0125][0-9]{8}$") ? digits : null;
        }

        private static string? Str(JsonElement obj, string name)
        {
            if (!obj.TryGetProperty(name, out var v)) return null;
            return v.ValueKind switch
            {
                JsonValueKind.String => v.GetString(),
                JsonValueKind.Number => v.GetRawText(),
                _ => null
            };
        }

        private static int? Int(JsonElement obj, string name)
        {
            if (!obj.TryGetProperty(name, out var v)) return null;
            if (v.ValueKind == JsonValueKind.Number && v.TryGetInt32(out var n)) return n;
            if (v.ValueKind == JsonValueKind.String && int.TryParse(v.GetString(), NumberStyles.Integer, Inv, out var s)) return s;
            return null;
        }

        // Always invariant culture: decimal.Parse(string) would use the server culture
        private static decimal Dec(JsonElement obj, string name)
        {
            if (!obj.TryGetProperty(name, out var v)) return 0m;
            if (v.ValueKind == JsonValueKind.Number && v.TryGetDecimal(out var d)) return d;
            if (v.ValueKind == JsonValueKind.String &&
                decimal.TryParse(v.GetString(), NumberStyles.Number, Inv, out var parsed)) return parsed;
            return 0m;
        }

        private static string? Trunc(string? s, int max)
            => string.IsNullOrWhiteSpace(s) ? null : (s.Length <= max ? s : s[..max]);

        private static string Truncate(string? s)
            => s != null && s.Length > 300 ? s[..300] + "..." : s ?? "";

        // ── Request bodies (camelCase on the wire; nulls are omitted) ────
        private sealed class CheckoutRequest
        {
            public string MerchantCode { get; set; } = "";
            public string MerchantRefNum { get; set; } = "";
            public string? CustomerProfileId { get; set; }
            public string? CustomerName { get; set; }
            public string? CustomerEmail { get; set; }
            public string? CustomerMobile { get; set; }
            public string Language { get; set; } = "ar-eg";
            public List<ChargeItem> ChargeItems { get; set; } = new();
            public string ReturnUrl { get; set; } = "";
            public string? OrderWebHookUrl { get; set; }
            public string Signature { get; set; } = "";
            public bool AuthCaptureModePayment { get; set; }
            public long PaymentExpiry { get; set; }
        }

        private sealed class ChargeItem
        {
            public string ItemId { get; set; } = "";
            public string? Description { get; set; }
            public decimal Price { get; set; }
            public int Quantity { get; set; }
        }

        private sealed class RefundRequest
        {
            public string MerchantCode { get; set; } = "";
            public string ReferenceNumber { get; set; } = "";
            public decimal RefundAmount { get; set; }
            public string? Reason { get; set; }
            public string Signature { get; set; } = "";
        }
    }
}
