import type { TradeCalculationInput, CostBreakdown, TradeCalculationResult } from "@/types/trade";
import { findHSCode } from "./duty-rates";
import { calculateVAT } from "./vat";
import { calculateShippingCost } from "./shipping-rates";
import { calculateInterIslandFreight } from "./inter-island-freight";
import {
  INSURANCE_RATE,
  ENVIRONMENTAL_LEVY_RATE,
  PROCESSING_FEE_TIERS,
} from "@/lib/constants";
import { addBusinessDays, format } from "date-fns";

/**
 * Core landed cost calculation engine for Bahamas imports.
 *
 * This is the heart of Caygo. It takes an import specification and returns
 * a complete cost breakdown following Bahamas Customs CIF-based assessment.
 *
 * Formula:
 * 1. Product Cost (FOB) = quantity * unitValue
 * 2. International Freight = rate lookup
 * 3. Insurance = (FOB + freight) * 1.5%
 * 4. CIF = FOB + freight + insurance
 * 5. Customs Duty = CIF * dutyRate
 * 6. VAT = (CIF + duty + excise) * 10%
 * 7. Excise = HS-code specific
 * 8. Environmental Levy = CIF * 1%
 * 9. Processing Fee = tier-based
 * 10. Inter-Island Freight = island-specific
 * 11. Total = sum of all
 */
export function calculateLandedCost(
  input: TradeCalculationInput
): TradeCalculationResult {
  const hsEntry = findHSCode(input.hsCode);
  const dutyRate = hsEntry?.dutyRate ?? 0.20; // Default 20% if HS code not found
  const exciseRate = hsEntry?.exciseRate ?? 0;
  const chapter = hsEntry?.chapter ?? 0;
  const isExempt = hsEntry?.isExempt ?? false;

  // 1. Product cost (FOB)
  const productCost = input.quantity * input.unitValue;

  // 2. International freight
  const shipping = calculateShippingCost(
    input.originCountry,
    input.quantity,
    input.unitValue,
    input.weightKg,
    input.volumeCBM
  );
  const internationalFreight = shipping.cost;

  // 3. Marine insurance (1.5% of FOB + freight)
  const insurance = (productCost + internationalFreight) * INSURANCE_RATE;

  // 4. CIF value
  const cifValue = productCost + internationalFreight + insurance;

  // 5. Customs duty
  let customsDuty = 0;
  if (!isExempt) {
    if (hsEntry?.dutyType === "SPECIFIC" && hsEntry.specificRate) {
      // Specific duty: per unit
      customsDuty = input.quantity * hsEntry.specificRate;
    } else if (hsEntry?.dutyType === "COMPOUND" && hsEntry.specificRate) {
      // Compound: ad valorem + specific per unit
      customsDuty = cifValue * dutyRate + input.quantity * hsEntry.specificRate;
    } else {
      // Ad valorem: percentage of CIF
      customsDuty = cifValue * dutyRate;
    }
  }

  // 6. Excise tax (for alcohol, tobacco, etc.)
  let exciseTax = 0;
  if (exciseRate > 0 && hsEntry) {
    // Excise is typically per unit (per liter, per stick, etc.)
    exciseTax = input.quantity * exciseRate;
  }

  // 7. VAT (10% on CIF + duty + excise)
  const vatAmount = calculateVAT(cifValue, customsDuty, exciseTax, input.hsCode, chapter);

  // 8. Environmental levy (1% of CIF)
  const environmentalLevy = cifValue * ENVIRONMENTAL_LEVY_RATE;

  // 9. Customs processing fee (tier-based)
  let processingFee = 50; // Default
  for (const tier of PROCESSING_FEE_TIERS) {
    if (cifValue <= tier.maxValue) {
      processingFee = tier.fee;
      break;
    }
  }

  // 10. Inter-island freight (if not Nassau/New Providence)
  const estimatedWeight = input.weightKg ?? input.quantity * 3; // ~3kg per unit default
  const interIsland = calculateInterIslandFreight(
    input.destinationIsland,
    estimatedWeight
  );
  const interIslandFreight = interIsland.cost;

  // 11. Total landed cost
  const totalLandedCost =
    cifValue +
    customsDuty +
    vatAmount +
    exciseTax +
    environmentalLevy +
    processingFee +
    interIslandFreight;

  const perUnitLandedCost = totalLandedCost / input.quantity;

  // Effective duty rate (how much more than product cost)
  const effectiveDutyRate =
    productCost > 0
      ? ((totalLandedCost - productCost) / productCost) * 100
      : 0;

  // Timing estimates
  const estimatedTransitDays = shipping.transitDays;
  const estimatedClearanceDays = cifValue > 5000 ? 3 : 2; // Larger shipments take longer
  const interIslandDays = interIsland.transitDays;
  const totalEstimatedDays =
    estimatedTransitDays + estimatedClearanceDays + interIslandDays;
  const estimatedDeliveryDate = addBusinessDays(new Date(), totalEstimatedDays);

  const costs: CostBreakdown = {
    productCost: round(productCost),
    internationalFreight: round(internationalFreight),
    insurance: round(insurance),
    cifValue: round(cifValue),
    customsDuty: round(customsDuty),
    dutyRate: dutyRate * 100,
    vatAmount: round(vatAmount),
    exciseTax: round(exciseTax),
    environmentalLevy: round(environmentalLevy),
    processingFee: round(processingFee),
    interIslandFreight: round(interIslandFreight),
    totalLandedCost: round(totalLandedCost),
    perUnitLandedCost: round(perUnitLandedCost),
    effectiveDutyRate: round(effectiveDutyRate),
  };

  return {
    costs,
    timing: {
      estimatedTransitDays,
      estimatedClearanceDays,
      totalEstimatedDays,
      estimatedDeliveryDate: format(estimatedDeliveryDate, "yyyy-MM-dd"),
    },
    route: {
      id: "default",
      carrier: "Tropical Shipping",
      originPort: input.originPort,
      destinationPort: input.destinationIsland === "new-providence" ? "NASSAU" : "NASSAU",
      transitDays: estimatedTransitDays,
      frequency: "Weekly - Tuesday",
      waypoints: [],
    },
    consolidation: [],
  };
}

/** Round to 2 decimal places */
function round(value: number): number {
  return Math.round(value * 100) / 100;
}
