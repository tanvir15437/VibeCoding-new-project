const LOCALE = "en-IN";

/** 1800000 → "18,00,000" (South-Asian digit grouping) */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat(LOCALE).format(value);
}

/** 0.5 → "50%" */
export function formatPercent(ratio: number): string {
  return new Intl.NumberFormat(LOCALE, { style: "percent", maximumFractionDigits: 0 }).format(ratio);
}

/** 30 → "৳30L" (value already in lakh) */
export function formatLakh(value: number): string {
  return `৳${value}L`;
}

/** Greeting for the given time of day. */
export function getGreeting(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
