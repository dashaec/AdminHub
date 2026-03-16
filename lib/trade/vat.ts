import { BAHAMAS_VAT_RATE } from "@/lib/constants";

/** HS chapters fully exempt from VAT */
const VAT_EXEMPT_CHAPTERS = [30]; // Pharmaceuticals

/** Individual HS codes that are zero-rated for VAT */
const VAT_ZERO_RATED_CODES = [
  "0401.10", "0401.20", "0402.10", // Milk
  "1101.00",                         // Flour
  "1905.10",                         // Bread
  "1006.30",                         // Rice
  "1701.99",                         // Sugar
  "0407.11",                         // Eggs
  "4901.10", "4903.00",             // Books, educational
];

function isVATExempt(chapter: number): boolean {
  return VAT_EXEMPT_CHAPTERS.includes(chapter);
}

function isZeroRated(code: string): boolean {
  return VAT_ZERO_RATED_CODES.includes(code);
}

/**
 * Calculate Bahamas VAT (10%)
 * VAT = (CIF + duty + excise) * 10%
 * Exempt: pharmaceuticals
 * Zero-rated: basic foodstuffs, educational materials
 */
export function calculateVAT(
  cifValue: number,
  duty: number,
  excise: number,
  hsCode: string,
  chapter: number
): number {
  if (isVATExempt(chapter)) return 0;
  if (isZeroRated(hsCode)) return 0;
  return (cifValue + duty + excise) * BAHAMAS_VAT_RATE;
}
