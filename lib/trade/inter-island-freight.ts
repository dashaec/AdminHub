/**
 * Inter-island freight rates from Nassau to Family Islands
 * Rates are per 100 lbs, based on typical mailboat and fast-freight pricing
 */

interface InterIslandRate {
  mailboatPer100lbs: number;
  fastFreightPer100lbs: number;
  airFreightPer100lbs: number;
  mailboatDays: number;
  fastFreightDays: number;
  airFreightDays: number;
}

const INTER_ISLAND_RATES: Record<string, InterIslandRate> = {
  "new-providence": {
    mailboatPer100lbs: 0,
    fastFreightPer100lbs: 0,
    airFreightPer100lbs: 0,
    mailboatDays: 0,
    fastFreightDays: 0,
    airFreightDays: 0,
  },
  "grand-bahama": {
    mailboatPer100lbs: 10,
    fastFreightPer100lbs: 25,
    airFreightPer100lbs: 65,
    mailboatDays: 2,
    fastFreightDays: 1,
    airFreightDays: 0.5,
  },
  abaco: {
    mailboatPer100lbs: 12,
    fastFreightPer100lbs: 30,
    airFreightPer100lbs: 75,
    mailboatDays: 6,
    fastFreightDays: 2,
    airFreightDays: 0.5,
  },
  eleuthera: {
    mailboatPer100lbs: 10,
    fastFreightPer100lbs: 25,
    airFreightPer100lbs: 65,
    mailboatDays: 4,
    fastFreightDays: 2,
    airFreightDays: 0.5,
  },
  exuma: {
    mailboatPer100lbs: 15,
    fastFreightPer100lbs: 38,
    airFreightPer100lbs: 85,
    mailboatDays: 12,
    fastFreightDays: 3,
    airFreightDays: 1,
  },
  andros: {
    mailboatPer100lbs: 8,
    fastFreightPer100lbs: 20,
    airFreightPer100lbs: 55,
    mailboatDays: 4,
    fastFreightDays: 2,
    airFreightDays: 0.5,
  },
  "long-island": {
    mailboatPer100lbs: 18,
    fastFreightPer100lbs: 45,
    airFreightPer100lbs: 95,
    mailboatDays: 14,
    fastFreightDays: 4,
    airFreightDays: 1,
  },
  "cat-island": {
    mailboatPer100lbs: 20,
    fastFreightPer100lbs: 50,
    airFreightPer100lbs: 100,
    mailboatDays: 10,
    fastFreightDays: 3,
    airFreightDays: 1,
  },
  bimini: {
    mailboatPer100lbs: 15,
    fastFreightPer100lbs: 38,
    airFreightPer100lbs: 80,
    mailboatDays: 3,
    fastFreightDays: 1,
    airFreightDays: 0.5,
  },
  inagua: {
    mailboatPer100lbs: 25,
    fastFreightPer100lbs: 60,
    airFreightPer100lbs: 120,
    mailboatDays: 18,
    fastFreightDays: 5,
    airFreightDays: 1.5,
  },
};

/**
 * Calculate inter-island freight cost and transit time
 * Uses mailboat rate as default (cheapest option)
 */
export function calculateInterIslandFreight(
  destinationIsland: string,
  weightKg: number,
  method: "mailboat" | "fast_freight" | "air" = "mailboat"
): { cost: number; transitDays: number } {
  const rate = INTER_ISLAND_RATES[destinationIsland];

  // Nassau (New Providence) = no inter-island freight
  if (!rate || destinationIsland === "new-providence") {
    return { cost: 0, transitDays: 0 };
  }

  const weightLbs = weightKg * 2.20462;
  const units = weightLbs / 100;

  let costPer100: number;
  let days: number;

  switch (method) {
    case "fast_freight":
      costPer100 = rate.fastFreightPer100lbs;
      days = rate.fastFreightDays;
      break;
    case "air":
      costPer100 = rate.airFreightPer100lbs;
      days = rate.airFreightDays;
      break;
    default:
      costPer100 = rate.mailboatPer100lbs;
      days = rate.mailboatDays;
  }

  return {
    cost: Math.round(units * costPer100 * 100) / 100,
    transitDays: Math.ceil(days),
  };
}
