export interface TradeCalculationInput {
  productDescription: string;
  hsCode: string;
  quantity: number;
  unitValue: number;
  originCountry: string;
  originPort: string;
  destinationIsland: string;
  weightKg?: number;
  volumeCBM?: number;
}

export interface CostBreakdown {
  productCost: number;
  internationalFreight: number;
  insurance: number;
  cifValue: number;
  customsDuty: number;
  dutyRate: number;
  vatAmount: number;
  exciseTax: number;
  environmentalLevy: number;
  processingFee: number;
  interIslandFreight: number;
  totalLandedCost: number;
  perUnitLandedCost: number;
  effectiveDutyRate: number;
}

export interface ConsolidationOpportunity {
  id: string;
  originPort: string;
  destinationPort: string;
  departureWindow: string;
  containerType: string;
  currentVolumeCBM: number;
  maxVolumeCBM: number;
  memberCount: number;
  estimatedSavingsPercent: number;
  estimatedSavingsAmount: number;
  status: "OPEN" | "FILLING" | "ALMOST_FULL";
}

export interface TradeCalculationResult {
  costs: CostBreakdown;
  timing: {
    estimatedTransitDays: number;
    estimatedClearanceDays: number;
    totalEstimatedDays: number;
    estimatedDeliveryDate: string;
  };
  route: {
    id: string;
    carrier: string;
    originPort: string;
    destinationPort: string;
    transitDays: number;
    frequency: string;
    waypoints: [number, number][];
  };
  consolidation: ConsolidationOpportunity[];
  consolidatedCost?: number;
  consolidationSavings?: number;
  consolidationSavingsPercent?: number;
}

export interface HSCodeEntry {
  code: string;
  description: string;
  chapter: number;
  dutyRate: number;
  dutyType: "AD_VALOREM" | "SPECIFIC" | "COMPOUND";
  specificRate?: number;
  unit?: string;
  exciseRate: number;
  isExempt: boolean;
}
