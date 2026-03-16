import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format currency in BSD (pegged 1:1 to USD) */
export function formatCurrency(
  amount: number,
  options?: { showCurrency?: boolean; decimals?: number }
): string {
  const { showCurrency = true, decimals = 2 } = options ?? {};
  const formatted = new Intl.NumberFormat("en-US", {
    style: showCurrency ? "currency" : "decimal",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);

  return showCurrency ? formatted.replace("$", "BSD $") : formatted;
}

/** Format a number with commas */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

/** Format percentage */
export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/** Delay helper for staggered animations */
export function staggerDelay(index: number, baseDelay = 100): number {
  return index * baseDelay;
}

/** Generate a random tracking number */
export function generateTrackingNumber(): string {
  const prefix = "CYG";
  const num = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${prefix}-${num}`;
}
