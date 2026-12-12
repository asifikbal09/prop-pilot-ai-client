/**
 * Format BDT prices in Bangladesh-native Crore / Lakh notation.
 * Examples:
 *  - 25000000 -> "৳2.50 Cr"
 *  - 8500000  -> "৳85.0 Lakh"
 *  - 45000    -> "৳45,000"
 */
export function formatBdtCompact(
  amount: number | string,
  options?: { listingType?: "sale" | "rent" },
): string {
  const num = typeof amount === "string" ? Number(amount) : amount;
  if (!Number.isFinite(num)) return "৳0";

  const suffix = options?.listingType === "rent" ? "/mo" : "";

  if (num >= 10_000_000) {
    const crore = num / 10_000_000;
    return `৳${crore.toFixed(crore % 1 === 0 ? 0 : 2)} Cr${suffix}`;
  }

  if (num >= 100_000) {
    const lakh = num / 100_000;
    return `৳${lakh.toFixed(lakh % 1 === 0 ? 0 : 1)} Lakh${suffix}`;
  }

  return `৳${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(num)}${suffix}`;
}

export function formatBdtExact(amount: number | string): string {
  const num = typeof amount === "string" ? Number(amount) : amount;
  if (!Number.isFinite(num)) return "৳0";
  return `৳${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(num)}`;
}

export function formatSqft(sqft: number): string {
  return `${new Intl.NumberFormat("en-US").format(sqft)} sft`;
}
