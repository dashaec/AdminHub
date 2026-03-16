import { NextResponse } from "next/server";
import type { ConsolidationOpportunity } from "@/types/trade";

/**
 * Inline mock consolidation data.
 * This can be swapped for an import from lib/data/demo-consolidations.ts
 * once that file is created by another agent.
 */
const DEMO_CONSOLIDATIONS: ConsolidationOpportunity[] = [
  {
    id: "consol-001",
    originPort: "MIAMI",
    destinationPort: "NASSAU",
    departureWindow: "2026-03-22 — 2026-03-25",
    containerType: "20ft Standard",
    currentVolumeCBM: 12.4,
    maxVolumeCBM: 33.0,
    memberCount: 4,
    estimatedSavingsPercent: 28,
    estimatedSavingsAmount: 420,
    status: "OPEN",
  },
  {
    id: "consol-002",
    originPort: "MIAMI",
    destinationPort: "FREEPORT",
    departureWindow: "2026-03-20 — 2026-03-22",
    containerType: "20ft Standard",
    currentVolumeCBM: 24.8,
    maxVolumeCBM: 33.0,
    memberCount: 7,
    estimatedSavingsPercent: 35,
    estimatedSavingsAmount: 610,
    status: "ALMOST_FULL",
  },
  {
    id: "consol-003",
    originPort: "FT_LAUDERDALE",
    destinationPort: "NASSAU",
    departureWindow: "2026-03-27 — 2026-03-30",
    containerType: "40ft Standard",
    currentVolumeCBM: 28.5,
    maxVolumeCBM: 67.0,
    memberCount: 6,
    estimatedSavingsPercent: 22,
    estimatedSavingsAmount: 350,
    status: "FILLING",
  },
  {
    id: "consol-004",
    originPort: "MIAMI",
    destinationPort: "GEORGE_TOWN",
    departureWindow: "2026-04-01 — 2026-04-04",
    containerType: "20ft Standard",
    currentVolumeCBM: 8.2,
    maxVolumeCBM: 33.0,
    memberCount: 3,
    estimatedSavingsPercent: 18,
    estimatedSavingsAmount: 275,
    status: "OPEN",
  },
  {
    id: "consol-005",
    originPort: "FT_LAUDERDALE",
    destinationPort: "MARSH_HARBOUR",
    departureWindow: "2026-03-24 — 2026-03-27",
    containerType: "20ft Standard",
    currentVolumeCBM: 19.6,
    maxVolumeCBM: 33.0,
    memberCount: 5,
    estimatedSavingsPercent: 30,
    estimatedSavingsAmount: 490,
    status: "FILLING",
  },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const origin = searchParams.get("origin");
    const destination = searchParams.get("destination");
    const volume = searchParams.get("volume");

    let results = [...DEMO_CONSOLIDATIONS];

    if (origin) {
      results = results.filter((c) => c.originPort === origin);
    }

    if (destination) {
      // Match by destination port directly, or resolve island id to port name
      results = results.filter(
        (c) =>
          c.destinationPort === destination ||
          c.destinationPort.toLowerCase().replace(/_/g, "-") === destination
      );
    }

    if (volume) {
      const volumeNum = parseFloat(volume);
      if (!isNaN(volumeNum)) {
        // Only show consolidations that still have room for the requested volume
        results = results.filter(
          (c) => c.maxVolumeCBM - c.currentVolumeCBM >= volumeNum
        );
      }
    }

    // Sort by estimated savings descending
    results.sort((a, b) => b.estimatedSavingsAmount - a.estimatedSavingsAmount);

    return NextResponse.json(results);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: "Failed to fetch consolidation opportunities", message },
      { status: 500 }
    );
  }
}
