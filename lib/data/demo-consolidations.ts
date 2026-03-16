import type { ConsolidationOpportunity } from "@/types/trade";

export interface ConsolidationMember {
  businessName: string;
  goods: string;
  volumeCBM: number;
}

export interface DemoConsolidation {
  id: string;
  name: string;
  originPort: string;
  destinationPort: string;
  departureWindow: string;
  containerType: "20ft" | "40ft";
  containerCapacityCBM: number;
  currentFill: number;
  memberCount: number;
  estimatedSavingsPercent: number;
  members: ConsolidationMember[];
  status: "OPEN" | "FILLING" | "CONFIRMED";
}

/**
 * Demo consolidation opportunities for Caygo platform.
 * 5 realistic container-sharing pools across Bahamian routes.
 * Dates are relative to March 2026.
 */
export const DEMO_CONSOLIDATIONS: DemoConsolidation[] = [
  // ──────────────── 1. Miami to Nassau — Electronics pool (almost full) ────────────────
  {
    id: "csl_001",
    name: "Miami Electronics Pool - March",
    originPort: "Miami, FL",
    destinationPort: "NASSAU",
    departureWindow: "March 24 - March 28, 2026",
    containerType: "40ft",
    containerCapacityCBM: 67.5,
    currentFill: 0.88,
    memberCount: 5,
    estimatedSavingsPercent: 28,
    members: [
      {
        businessName: "Island Electronics Ltd.",
        goods: "Samsung TVs, soundbars, home theater systems",
        volumeCBM: 14.2,
      },
      {
        businessName: "TechZone Bahamas",
        goods: "Laptops, tablets, smartphone accessories",
        volumeCBM: 8.5,
      },
      {
        businessName: "Nassau Office Supplies Co.",
        goods: "Printers, monitors, networking equipment",
        volumeCBM: 12.0,
      },
      {
        businessName: "Cable Bahamas Retail",
        goods: "Routers, set-top boxes, cable modems",
        volumeCBM: 15.8,
      },
      {
        businessName: "Smart Home BH",
        goods: "Security cameras, smart locks, thermostats",
        volumeCBM: 8.9,
      },
    ],
    status: "FILLING",
  },

  // ──────────────── 2. Fort Lauderdale to Freeport — Building materials ────────────────
  {
    id: "csl_002",
    name: "Freeport Building Materials - Late March",
    originPort: "Fort Lauderdale, FL",
    destinationPort: "FREEPORT",
    departureWindow: "March 26 - March 31, 2026",
    containerType: "40ft",
    containerCapacityCBM: 67.5,
    currentFill: 0.62,
    memberCount: 3,
    estimatedSavingsPercent: 22,
    members: [
      {
        businessName: "Grand Bahama Construction Co.",
        goods: "Cement, rebar, galvanized roofing sheets",
        volumeCBM: 18.5,
      },
      {
        businessName: "Freeport Home Centre",
        goods: "PVC pipes, electrical fittings, paint",
        volumeCBM: 12.3,
      },
      {
        businessName: "Island Tile & Flooring",
        goods: "Ceramic tiles, adhesive, grout",
        volumeCBM: 11.0,
      },
    ],
    status: "OPEN",
  },

  // ──────────────── 3. Miami to Marsh Harbour — Mixed goods for Abaco ────────────────
  {
    id: "csl_003",
    name: "Abaco Mixed Goods Pool - March",
    originPort: "Miami, FL",
    destinationPort: "MARSH_HARBOUR",
    departureWindow: "March 19 - March 22, 2026",
    containerType: "20ft",
    containerCapacityCBM: 33.0,
    currentFill: 0.93,
    memberCount: 4,
    estimatedSavingsPercent: 35,
    members: [
      {
        businessName: "Abaco Grocery & Supply",
        goods: "Canned goods, dry foods, cleaning supplies",
        volumeCBM: 9.8,
      },
      {
        businessName: "Nippers Beach Bar",
        goods: "Spirits, beer, bar supplies",
        volumeCBM: 6.5,
      },
      {
        businessName: "Treasure Cay Hardware",
        goods: "Power tools, fasteners, lumber accessories",
        volumeCBM: 8.2,
      },
      {
        businessName: "Hope Town Auto Parts",
        goods: "Brake pads, oil filters, batteries",
        volumeCBM: 6.2,
      },
    ],
    status: "FILLING",
  },

  // ──────────────── 4. Miami to George Town — Exuma hospitality ────────────────
  {
    id: "csl_004",
    name: "Exuma Hospitality Supplies - April",
    originPort: "Miami, FL",
    destinationPort: "GEORGE_TOWN",
    departureWindow: "April 1 - April 5, 2026",
    containerType: "20ft",
    containerCapacityCBM: 33.0,
    currentFill: 0.39,
    memberCount: 2,
    estimatedSavingsPercent: 18,
    members: [
      {
        businessName: "Sandals Emerald Bay",
        goods: "Bed linen, towels, guest amenities",
        volumeCBM: 7.0,
      },
      {
        businessName: "Catch a Fire Bar & Grill",
        goods: "Kitchen equipment, tableware, wine glasses",
        volumeCBM: 5.8,
      },
    ],
    status: "OPEN",
  },

  // ──────────────── 5. Jacksonville to Nassau — Confirmed vehicle parts ────────────────
  {
    id: "csl_005",
    name: "Nassau Auto Parts Consolidation - March",
    originPort: "Jacksonville, FL",
    destinationPort: "NASSAU",
    departureWindow: "March 17 - March 19, 2026",
    containerType: "20ft",
    containerCapacityCBM: 33.0,
    currentFill: 1.0,
    memberCount: 4,
    estimatedSavingsPercent: 31,
    members: [
      {
        businessName: "Nassau Motor Company",
        goods: "Toyota & Honda OEM parts, filters, belts",
        volumeCBM: 10.5,
      },
      {
        businessName: "Bahamas Muffler & Brake",
        goods: "Exhaust systems, brake rotors, calipers",
        volumeCBM: 8.0,
      },
      {
        businessName: "Island Tire Centre",
        goods: "Passenger and light-truck tires (assorted)",
        volumeCBM: 9.5,
      },
      {
        businessName: "AutoZone Bahamas",
        goods: "Batteries, wiper blades, headlamp bulbs",
        volumeCBM: 5.0,
      },
    ],
    status: "CONFIRMED",
  },
];
