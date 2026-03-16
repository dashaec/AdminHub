import { NextResponse } from "next/server";
import { getPort } from "@/lib/map/ports";
import { getRoute } from "@/lib/map/route-geometry";
import { getIslandById } from "@/config/islands";

interface CarrierOption {
  name: string;
  frequency: string;
  type: "ocean" | "air" | "mailboat";
}

/** Carrier options by route type */
const CARRIERS: Record<string, CarrierOption[]> = {
  international: [
    { name: "Tropical Shipping", frequency: "Weekly - Tuesday", type: "ocean" },
    { name: "Crowley", frequency: "Weekly - Thursday", type: "ocean" },
    { name: "MSC", frequency: "Bi-weekly", type: "ocean" },
  ],
  interIsland: [
    { name: "Bahamas Ferries", frequency: "Daily", type: "ocean" },
    { name: "Captain C Mailboat", frequency: "Weekly - Wednesday", type: "mailboat" },
    { name: "Bahamasair Cargo", frequency: "Daily", type: "air" },
  ],
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const originId = searchParams.get("origin");
    const destinationId = searchParams.get("destination");

    if (!originId || !destinationId) {
      return NextResponse.json(
        { error: "Both 'origin' (port id) and 'destination' (island id) query params are required" },
        { status: 400 }
      );
    }

    const originPort = getPort(originId);
    if (!originPort) {
      return NextResponse.json(
        { error: `Origin port '${originId}' not found` },
        { status: 404 }
      );
    }

    const destinationIsland = getIslandById(destinationId);
    if (!destinationIsland) {
      return NextResponse.json(
        { error: `Destination island '${destinationId}' not found` },
        { status: 404 }
      );
    }

    const destinationPortId = destinationIsland.port;
    const destinationPort = getPort(destinationPortId);

    // Try to find a direct route
    const directRoute = getRoute(originId, destinationPortId);

    if (directRoute) {
      // Direct route exists
      const isInternational = originPort.country !== "BS";
      return NextResponse.json({
        origin: originPort,
        destination: destinationPort,
        segments: [
          {
            from: originId,
            to: destinationPortId,
            waypoints: directRoute.waypoints,
            transitDays: directRoute.transitDays,
            distance: directRoute.distance,
          },
        ],
        totalTransitDays: directRoute.transitDays,
        carrierOptions: isInternational ? CARRIERS.international : CARRIERS.interIsland,
      });
    }

    // No direct route -- construct origin -> Nassau -> destination
    const nassauPort = getPort("NASSAU")!;
    const legOneRoute = getRoute(originId, "NASSAU");
    const legTwoRoute = getRoute("NASSAU", destinationPortId);

    const legOneWaypoints: [number, number][] = legOneRoute
      ? legOneRoute.waypoints
      : [
          [originPort.lat, originPort.lng],
          [nassauPort.lat, nassauPort.lng],
        ];

    const legTwoWaypoints: [number, number][] = legTwoRoute
      ? legTwoRoute.waypoints
      : destinationPort
        ? [
            [nassauPort.lat, nassauPort.lng],
            [destinationPort.lat, destinationPort.lng],
          ]
        : [
            [nassauPort.lat, nassauPort.lng],
            [destinationIsland.lat, destinationIsland.lng],
          ];

    const legOneTransitDays = legOneRoute?.transitDays ?? 5;
    const legTwoTransitDays = legTwoRoute?.transitDays ?? 3;

    // Add 1 day for Nassau transshipment
    const transshipmentDays = 1;
    const totalTransitDays = legOneTransitDays + transshipmentDays + legTwoTransitDays;

    return NextResponse.json({
      origin: originPort,
      destination: destinationPort ?? {
        id: destinationPortId,
        lat: destinationIsland.lat,
        lng: destinationIsland.lng,
        name: destinationIsland.name,
        island: destinationIsland.name,
        country: "BS",
        type: "destination" as const,
      },
      segments: [
        {
          from: originId,
          to: "NASSAU",
          waypoints: legOneWaypoints,
          transitDays: legOneTransitDays,
          distance: legOneRoute?.distance ?? "estimated",
        },
        {
          from: "NASSAU",
          to: destinationPortId,
          waypoints: legTwoWaypoints,
          transitDays: legTwoTransitDays,
          distance: legTwoRoute?.distance ?? "estimated",
        },
      ],
      transshipment: {
        port: nassauPort,
        dwellDays: transshipmentDays,
      },
      totalTransitDays,
      carrierOptions: [
        ...CARRIERS.international,
        ...CARRIERS.interIsland,
      ],
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: "Failed to fetch route information", message },
      { status: 500 }
    );
  }
}
