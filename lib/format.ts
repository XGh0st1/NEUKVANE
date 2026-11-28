export type Currency = "USD" | "INR";

/**
 * Formats a price in USD or INR using luxury editorial conventions
 * (no trailing decimals for clean gallery presentation).
 */
export function formatPrice(
  priceUSD: number,
  priceINR: number,
  currency: Currency = "USD"
): string {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(priceINR);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(priceUSD);
}
