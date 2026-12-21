namespace Institute.Application.Configurations
{
    /// <summary>
    /// Fawry Pay settings — the "Fawry" section of appsettings / App Settings.
    ///
    /// Secrets (MerchantCode, SecurityKey) must be set in the Azure App Settings
    /// (Fawry__MerchantCode, Fawry__SecurityKey) and never committed to git.
    /// </summary>
    public class FawrySettings
    {
        public string MerchantCode { get; set; } = "";
        public string SecurityKey { get; set; } = "";

        /// <summary>"Staging" (test account) or "Production".</summary>
        public string Environment { get; set; } = "Staging";

        /// <summary>Where Fawry sends the customer back after payment. Keep it WITHOUT a query string.</summary>
        public string ReturnUrl { get; set; } = "";

        /// <summary>
        /// Public https URL of POST /api/Checkout/fawry-webhook.
        /// Optional: when empty, Fawry uses the "Payment Notifications URL" saved in the Fawry portal.
        /// </summary>
        public string WebhookUrl { get; set; } = "";

        /// <summary>"ar-eg" or "en-gb".</summary>
        public string Language { get; set; } = "ar-eg";

        public bool IsProduction =>
            string.Equals(Environment, "Production", StringComparison.OrdinalIgnoreCase);

        private string Host => IsProduction
            ? "https://www.atfawry.com"
            : "https://atfawry.fawrystaging.com";

        public string InitUrl => $"{Host}/fawrypay-api/api/payments/init";
        public string RefundUrl => $"{Host}/ECommerceWeb/Fawry/payments/refund";
        public string StatusUrl => $"{Host}/ECommerceWeb/Fawry/payments/status/v2";

        public bool IsConfigured =>
            !string.IsNullOrWhiteSpace(MerchantCode) &&
            !string.IsNullOrWhiteSpace(SecurityKey) &&
            !string.IsNullOrWhiteSpace(ReturnUrl);
    }
}
