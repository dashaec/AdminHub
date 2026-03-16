import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { DEMO_SHIPMENTS } from "@/lib/data/demo-shipments";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    let shipments;

    try {
      // Try to fetch from database
      const dbShipments = await db.shipment.findMany({
        include: { events: true },
        orderBy: { createdAt: "desc" },
      });

      if (dbShipments.length > 0) {
        shipments = dbShipments;
      } else {
        // DB is connected but empty — fall back to demo data
        shipments = DEMO_SHIPMENTS;
      }
    } catch {
      // No database connection — fall back to demo data
      shipments = DEMO_SHIPMENTS;
    }

    if (status) {
      const upperStatus = status.toUpperCase();
      shipments = shipments.filter(
        (s) => s.status === upperStatus
      );
    }

    return NextResponse.json(shipments);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: "Failed to fetch shipments", message },
      { status: 500 }
    );
  }
}
