import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { DEMO_SHIPMENTS } from "@/lib/data/demo-shipments";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    let shipment;

    try {
      // Try to fetch from database
      shipment = await db.shipment.findUnique({
        where: { id },
        include: { events: true },
      });
    } catch {
      // No database connection — fall back to demo data
      shipment = null;
    }

    // If not found in DB, try demo data
    if (!shipment) {
      shipment = DEMO_SHIPMENTS.find((s) => s.id === id) ?? null;
    }

    if (!shipment) {
      return NextResponse.json(
        { error: `Shipment '${id}' not found` },
        { status: 404 }
      );
    }

    return NextResponse.json(shipment);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: "Failed to fetch shipment", message },
      { status: 500 }
    );
  }
}
