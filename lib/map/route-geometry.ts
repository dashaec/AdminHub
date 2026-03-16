/** Pre-defined shipping route waypoints for Caribbean map visualization */

export interface ShippingLane {
  waypoints: [number, number][];
  transitDays: number;
  distance: string;
}

export const SHIPPING_LANES: Record<string, ShippingLane> = {
  // Miami routes
  MIAMI_TO_NASSAU: {
    waypoints: [
      [25.77, -80.17],
      [25.6, -79.5],
      [25.3, -78.5],
      [25.08, -77.34],
    ],
    transitDays: 3,
    distance: "184 nm",
  },
  MIAMI_TO_FREEPORT: {
    waypoints: [
      [25.77, -80.17],
      [26.1, -79.5],
      [26.53, -78.7],
    ],
    transitDays: 1,
    distance: "65 nm",
  },
  MIAMI_TO_BIMINI: {
    waypoints: [
      [25.77, -80.17],
      [25.73, -79.3],
    ],
    transitDays: 1,
    distance: "50 nm",
  },

  // Fort Lauderdale routes
  FT_LAUDERDALE_TO_NASSAU: {
    waypoints: [
      [26.09, -80.12],
      [25.8, -79.3],
      [25.4, -78.3],
      [25.08, -77.34],
    ],
    transitDays: 3,
    distance: "190 nm",
  },
  FT_LAUDERDALE_TO_FREEPORT: {
    waypoints: [
      [26.09, -80.12],
      [26.3, -79.4],
      [26.53, -78.7],
    ],
    transitDays: 1,
    distance: "70 nm",
  },

  // Inter-island routes (from Nassau)
  NASSAU_TO_MARSH_HARBOUR: {
    waypoints: [
      [25.08, -77.34],
      [25.5, -77.2],
      [26.0, -77.1],
      [26.54, -77.06],
    ],
    transitDays: 6,
    distance: "105 nm",
  },
  NASSAU_TO_GOVERNORS_HARBOUR: {
    waypoints: [
      [25.08, -77.34],
      [25.1, -76.8],
      [25.2, -76.24],
    ],
    transitDays: 4,
    distance: "50 nm",
  },
  NASSAU_TO_GEORGE_TOWN: {
    waypoints: [
      [25.08, -77.34],
      [24.5, -76.8],
      [24.0, -76.3],
      [23.52, -75.79],
    ],
    transitDays: 12,
    distance: "163 nm",
  },
  NASSAU_TO_FRESH_CREEK: {
    waypoints: [
      [25.08, -77.34],
      [24.9, -77.55],
      [24.76, -77.76],
    ],
    transitDays: 4,
    distance: "40 nm",
  },
  NASSAU_TO_CLARENCE_TOWN: {
    waypoints: [
      [25.08, -77.34],
      [24.3, -76.5],
      [23.6, -75.8],
      [23.1, -74.98],
    ],
    transitDays: 14,
    distance: "200 nm",
  },
  NASSAU_TO_ARTHURS_TOWN: {
    waypoints: [
      [25.08, -77.34],
      [24.7, -76.6],
      [24.62, -75.67],
    ],
    transitDays: 10,
    distance: "130 nm",
  },
  NASSAU_TO_MATTHEW_TOWN: {
    waypoints: [
      [25.08, -77.34],
      [23.5, -76.0],
      [22.0, -74.5],
      [20.95, -73.67],
    ],
    transitDays: 18,
    distance: "350 nm",
  },
};

export function getRoute(originPort: string, destinationPort: string): ShippingLane | null {
  const key = `${originPort}_TO_${destinationPort}`;
  return SHIPPING_LANES[key] ?? null;
}
