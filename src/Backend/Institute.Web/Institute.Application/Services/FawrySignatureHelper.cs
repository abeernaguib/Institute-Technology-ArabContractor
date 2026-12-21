using System.Globalization;
using System.Security.Cryptography;
using System.Text;

namespace Institute.Application.Services
{
    /// <summary>
    /// Builds / verifies the SHA-256 signatures used by Fawry Pay.
    /// Ported from the standalone FawryPayment project. Only what the hosted checkout needs is kept
    /// (no direct card-charge signatures: card data must never pass through our server).
    ///
    /// All numbers use the invariant culture with 2 decimals ("10.00"); otherwise a server
    /// running with an Arabic culture would build a different string and the signature would not match.
    /// </summary>
    public static class FawrySignatureHelper
    {
        private static string Money(decimal value) => value.ToString("F2", CultureInfo.InvariantCulture);

        /// <summary>
        /// Checkout link signature:
        /// merchantCode + merchantRefNum + customerProfileId + returnUrl + (itemId + quantity + price)* + secureKey
        /// Items are sorted by itemId.
        /// </summary>
        public static string GenerateCheckoutLinkSignature(
            string merchantCode,
            string merchantRefNum,
            string? customerProfileId,
            string returnUrl,
            IEnumerable<(string itemId, int quantity, decimal price)> items,
            string secureKey)
        {
            var sb = new StringBuilder();
            sb.Append(merchantCode).Append(merchantRefNum).Append(customerProfileId ?? "").Append(returnUrl);

            foreach (var item in items.OrderBy(x => x.itemId, StringComparer.Ordinal))
            {
                sb.Append(item.itemId)
                  .Append(item.quantity.ToString(CultureInfo.InvariantCulture))
                  .Append(Money(item.price));
            }

            sb.Append(secureKey);
            return ComputeSha256(sb.ToString());
        }

        /// <summary>Get payment status signature: merchantCode + merchantRefNumber + secureKey</summary>
        public static string GenerateGetStatusSignature(string merchantCode, string merchantRefNumber, string secureKey)
            => ComputeSha256(merchantCode + merchantRefNumber + secureKey);

        /// <summary>Refund signature: merchantCode + referenceNumber + refundAmount + reason(if any) + secureKey</summary>
        public static string GenerateRefundSignature(
            string merchantCode, string referenceNumber, decimal refundAmount, string? reason, string secureKey)
        {
            var s = merchantCode + referenceNumber + Money(refundAmount);
            if (!string.IsNullOrEmpty(reason))
                s += reason;
            s += secureKey;
            return ComputeSha256(s);
        }

        /// <summary>
        /// Server notification (webhook) v2 signature:
        /// fawryRefNumber + merchantRefNum + paymentAmount + orderAmount + orderStatus
        ///   + paymentMethod + paymentRefrenceNumber(if any) + secureKey
        /// </summary>
        public static bool VerifyWebhookSignature(
            string? fawryRefNumber,
            string? merchantRefNumber,
            decimal paymentAmount,
            decimal orderAmount,
            string? orderStatus,
            string? paymentMethod,
            string? paymentReferenceNumber,
            string? receivedSignature,
            string secureKey)
        {
            // An empty key would make the signature computable by anyone: never accept in that case
            if (string.IsNullOrWhiteSpace(secureKey) || string.IsNullOrWhiteSpace(receivedSignature))
                return false;

            var s = fawryRefNumber + merchantRefNumber +
                    Money(paymentAmount) + Money(orderAmount) +
                    orderStatus + paymentMethod + (paymentReferenceNumber ?? "") + secureKey;

            var expected = Encoding.UTF8.GetBytes(ComputeSha256(s));
            var received = Encoding.UTF8.GetBytes(receivedSignature.Trim().ToLowerInvariant());

            return CryptographicOperations.FixedTimeEquals(expected, received);
        }

        private static string ComputeSha256(string input)
            => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(input))).ToLowerInvariant();
    }
}
