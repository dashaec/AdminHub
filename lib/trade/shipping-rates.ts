/**
 * International shipping rate estimation
 * Rates are approximations based on typical LCL (Less than Container Load) pricing
 * for the Caribbean trade lanes.
 */

interface ShippingRate {
  costPerCBM: number;   // Cost per cubic meter
  costPerKG: number;    // Cost per kilogram
  minCharge: number;    // Minimum charge
  transitDays: number;
}

/** Rates from common origin countries to Nassau */
const INTERNATIONAL_RATES: Record<string, ShippingRate> = {
  US: {
    costPerCBM: 85,
    costPerKG: 0.45,
    minCharge: 150,
    transitDays: 3,
  },
  CN: {
    costPerCBM: 150,
    costPerKG: 0.80,
    minCharge: 350,
    transitDays: 28,
  },
  GB: {
    costPerCBM: 130,
    costPerKG: 0.70,
    minCharge: 300,
    transitDays: 18,
  },
  CA: {
    costPerCBM: 95,
    costPerKG: 0.50,
    minCharge: 175,
    transitDays: 5,
  },
  JM: {
    costPerCBM: 65,
    costPerKG: 0.35,
    minCharge: 100,
    transitDays: 2,
  },
  TT: {
    costPerCBM: 80,
    costPerKG: 0.40,
    minCharge: 125,
    transitDays: 4,
  },
  // Default for countries not listed
  DEFAULT: {
    costPerCBM: 140,
    costPerKG: 0.75,
    minCharge: 300,
    transitDays: 21,
  },
};

/**
 * Estimate the volume/weight of a shipment if not provided.
 * Uses a general formula based on product value (rough heuristic).
 */
function estimateShipmentSize(
  quantity: number,
  unitValue: number
): { volumeCBM: number; weightKG: number } {
  // Rough heuristic: higher value items tend to be smaller/lighter per unit
  // Low value ($0-$50): ~0.03 CBM, ~5kg per unit (bulk goods)
  // Mid value ($50-$500): ~0.015 CBM, ~3kg per unit (consumer goods)
  // High value ($500+): ~0.008 CBM, ~2kg per unit (electronics, etc.)
  let volumePerUnit: number;
  let weightPerUnit: number;

  if (unitValue < 50) {
    volumePerUnit = 0.03;
    weightPerUnit = 5;
  } else if (unitValue < 500) {
    volumePerUnit = 0.015;
    weightPerUnit = 3;
  } else {
    volumePerUnit = 0.008;
    weightPerUnit = 2;
  }

  return {
    volumeCBM: quantity * volumePerUnit,
    weightKG: quantity * weightPerUnit,
  };
}

/**
 * Calculate international shipping cost
 * Uses the greater of weight-based or volume-based rate (industry standard)
 */
export function calculateShippingCost(
  originCountry: string,
  quantity: number,
  unitValue: number,
  weightKg?: number,
  volumeCBM?: number
): { cost: number; transitDays: number } {
  const rate = INTERNATIONAL_RATES[originCountry] ?? INTERNATIONAL_RATES.DEFAULT;

  const estimated = estimateShipmentSize(quantity, unitValue);
  const actualVolume = volumeCBM ?? estimated.volumeCBM;
  const actualWeight = weightKg ?? estimated.weightKG;

  const volumeCost = actualVolume * rate.costPerCBM;
  const weightCost = actualWeight * rate.costPerKG;

  // Use whichever is greater (standard practice)
  const shippingCost = Math.max(volumeCost, weightCost, rate.minCharge);

  return {
    cost: Math.round(shippingCost * 100) / 100,
    transitDays: rate.transitDays,
  };
}
