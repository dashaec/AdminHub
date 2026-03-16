import type { CostBreakdown } from "@/types/trade";

export interface DemoQuote {
  id: string;
  createdAt: string;
  productDescription: string;
  hsCode: string;
  quantity: number;
  unitValue: number;
  originCountry: string;
  originPort: string;
  destinationIsland: string;
  costBreakdown: {
    fobCost: number;
    internationalFreight: number;
    insurance: number;
    cifValue: number;
    customsDuty: number;
    dutyRate: number;
    vat: number;
    exciseTax: number;
    environmentalLevy: number;
    processingFee: number;
    interIslandFreight: number;
    totalLandedCost: number;
    perUnitCost: number;
    effectiveDutyRate: number;
  };
  consolidationSavings: number | null;
}

/**
 * Demo trade calculation quotes for a Caygo user.
 * 4 realistic past calculations showing different product categories.
 * Costs computed using duty rates from duty-rates.ts and constants from constants.ts:
 *   VAT = 10%, Environmental Levy = 1%, Insurance = 1.5% of FOB,
 *   Processing fee tiers: $10 (<=250), $25 (<=5000), $50 (>5000).
 */
export const DEMO_QUOTES: DemoQuote[] = [
  // ──────────────── 1. Samsung 55" TVs from Miami ────────────────
  // HS 8528.72 — TV sets, LCD/LED — 25% duty
  // 10 units x $450 = $4,500 FOB
  // Freight: $850, Insurance: $67.50 (1.5%), CIF: $5,417.50
  // Duty: 25% of CIF = $1,354.38
  // VAT: 10% of (CIF + Duty) = $677.19
  // Excise: 0, Env levy: 1% of CIF = $54.18, Processing: $50
  // Inter-island: $0 (Nassau direct)
  // Total = $7,553.25
  {
    id: "qt_001",
    createdAt: "2026-03-10T14:30:00Z",
    productDescription: 'Samsung 55" Crystal UHD 4K Smart TV (UN55CU7000)',
    hsCode: "8528.72",
    quantity: 10,
    unitValue: 450.00,
    originCountry: "United States",
    originPort: "Miami, FL",
    destinationIsland: "New Providence (Nassau)",
    costBreakdown: {
      fobCost: 4500.00,
      internationalFreight: 850.00,
      insurance: 67.50,
      cifValue: 5417.50,
      customsDuty: 1354.38,
      dutyRate: 0.25,
      vat: 677.19,
      exciseTax: 0,
      environmentalLevy: 54.18,
      processingFee: 50.00,
      interIslandFreight: 0,
      totalLandedCost: 7553.25,
      perUnitCost: 755.33,
      effectiveDutyRate: 0.394,
    },
    consolidationSavings: 320.00,
  },

  // ──────────────── 2. Building materials from China ────────────────
  // Ceramic tiles HS 6907.21 — 10% duty
  // 500 sqm x $8/sqm = $4,000 FOB
  // Freight: $2,200 (China to Nassau), Insurance: $60, CIF: $6,260
  // Duty: 10% of CIF = $626
  // VAT: 10% of (CIF + Duty) = $688.60
  // Excise: 0, Env levy: 1% of CIF = $62.60, Processing: $50
  // Inter-island: $0 (Nassau)
  // Total = $7,687.20
  {
    id: "qt_002",
    createdAt: "2026-03-05T09:15:00Z",
    productDescription: "Porcelain floor tiles, 60x60cm, polished finish",
    hsCode: "6907.21",
    quantity: 500,
    unitValue: 8.00,
    originCountry: "China",
    originPort: "Shanghai, China",
    destinationIsland: "New Providence (Nassau)",
    costBreakdown: {
      fobCost: 4000.00,
      internationalFreight: 2200.00,
      insurance: 60.00,
      cifValue: 6260.00,
      customsDuty: 626.00,
      dutyRate: 0.10,
      vat: 688.60,
      exciseTax: 0,
      environmentalLevy: 62.60,
      processingFee: 50.00,
      interIslandFreight: 0,
      totalLandedCost: 7687.20,
      perUnitCost: 15.37,
      effectiveDutyRate: 0.357,
    },
    consolidationSavings: null,
  },

  // ──────────────── 3. Restaurant wine from Florida ────────────────
  // HS 2204.21 — Wine <= 2L — 45% duty + $2.50/bottle excise
  // 120 bottles x $18 = $2,160 FOB
  // Freight: $380, Insurance: $32.40, CIF: $2,572.40
  // Duty: 45% of CIF = $1,157.58
  // VAT: 10% of (CIF + Duty) = $372.998 ~ $373.00
  // Excise: $2.50 x 120 = $300, Env levy: 1% of CIF = $25.72, Processing: $25
  // Inter-island: $250 (Nassau -> George Town, Exuma)
  // Total = $4,703.70
  {
    id: "qt_003",
    createdAt: "2026-02-28T16:45:00Z",
    productDescription: "Assorted California wines — Cabernet Sauvignon & Chardonnay",
    hsCode: "2204.21",
    quantity: 120,
    unitValue: 18.00,
    originCountry: "United States",
    originPort: "Fort Lauderdale, FL",
    destinationIsland: "Exuma",
    costBreakdown: {
      fobCost: 2160.00,
      internationalFreight: 380.00,
      insurance: 32.40,
      cifValue: 2572.40,
      customsDuty: 1157.58,
      dutyRate: 0.45,
      vat: 373.00,
      exciseTax: 300.00,
      environmentalLevy: 25.72,
      processingFee: 25.00,
      interIslandFreight: 250.00,
      totalLandedCost: 4703.70,
      perUnitCost: 39.20,
      effectiveDutyRate: 0.831,
    },
    consolidationSavings: 185.00,
  },

  // ──────────────── 4. Clothing from UK ────────────────
  // HS 6105.10 — Men's shirts, knitted, cotton — 20% duty
  // 200 units x $25 = $5,000 FOB
  // Freight: $1,400 (UK to Nassau transship to Eleuthera)
  // Insurance: $75, CIF: $6,475
  // Duty: 20% of CIF = $1,295
  // VAT: 10% of (CIF + Duty) = $777
  // Excise: 0, Env levy: 1% of CIF = $64.75, Processing: $50
  // Inter-island: $180 (Nassau -> Governor's Harbour)
  // Total = $8,841.75
  {
    id: "qt_004",
    createdAt: "2026-02-20T11:00:00Z",
    productDescription: "Men's polo shirts, 100% cotton, assorted colours",
    hsCode: "6105.10",
    quantity: 200,
    unitValue: 25.00,
    originCountry: "United Kingdom",
    originPort: "Felixstowe, UK",
    destinationIsland: "Eleuthera",
    costBreakdown: {
      fobCost: 5000.00,
      internationalFreight: 1400.00,
      insurance: 75.00,
      cifValue: 6475.00,
      customsDuty: 1295.00,
      dutyRate: 0.20,
      vat: 777.00,
      exciseTax: 0,
      environmentalLevy: 64.75,
      processingFee: 50.00,
      interIslandFreight: 180.00,
      totalLandedCost: 8841.75,
      perUnitCost: 44.21,
      effectiveDutyRate: 0.438,
    },
    consolidationSavings: null,
  },
];
