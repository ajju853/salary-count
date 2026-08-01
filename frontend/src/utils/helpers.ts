/**
 * Format a number as Indian Rupee currency.
 * e.g. 1234567 → "₹12,34,567"
 */
export function formatCurrency(value: number): string {
  if (isNaN(value)) return "₹0";
  const parts = value.toFixed(0).split(".");
  let intPart = parts[0];
  const isNegative = intPart.startsWith("-");
  if (isNegative) intPart = intPart.slice(1);

  // Indian grouping: last 3 digits, then groups of 2
  if (intPart.length > 3) {
    const lastThree = intPart.slice(-3);
    const rest = intPart.slice(0, -3);
    intPart =
      rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
  }

  return (isNegative ? "-" : "") + "₹" + intPart;
}

/**
 * Shorten large numbers for display.
 * e.g. 1200000 → "12.0 L" or "₹12.0 LPA"
 */
export function formatLakh(value: number, suffix = "L"): string {
  const lakhs = value / 100000;
  return `${lakhs.toFixed(1)} ${suffix}`;
}
