"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { Map } from "lucide-react";
import { getPort } from "@/lib/map/ports";
import { getIslandById } from "@/config/islands";
import { getRoute } from "@/lib/map/route-geometry";

const CaribbeanMapBase = dynamic(
  () => import("@/components/shared/caribbean-map-base"),
  {
    ssr: false,
    loading: () => <MapSkeleton />,
  }
);

interface CaribbeanMapProps {
  originPort: string;
  destinationIsland: string;
  waypoints?: [number, number][];
  className?: string;
}

export function CaribbeanMap({
  originPort,
  destinationIsland,
  waypoints,
  className,
}: CaribbeanMapProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Resolve destination island to its port ID
  const island = getIslandById(destinationIsland);
  const destinationPortId = island?.port;

  // Build the list of port IDs to display
  const portIds = useMemo(() => {
    const ids: string[] = [];
    if (originPort) ids.push(originPort);
    if (destinationPortId) ids.push(destinationPortId);

    // For multi-leg routes (e.g. Miami -> Nassau -> Outer Island),
    // show the transship port (Nassau) if it differs from destination
    if (
      destinationPortId &&
      destinationPortId !== "NASSAU" &&
      destinationPortId !== "FREEPORT"
    ) {
      // Most outer islands route through Nassau
      if (!ids.includes("NASSAU")) {
        ids.push("NASSAU");
      }
    }

    return ids;
  }, [originPort, destinationPortId]);

  // Build route waypoints from the shipping lane data
  const routes = useMemo(() => {
    if (waypoints && waypoints.length > 0) {
      return [waypoints];
    }

    if (!originPort || !destinationPortId) return [];

    const allRoutes: [number, number][][] = [];

    // Try direct route first
    const directRoute = getRoute(originPort, destinationPortId);
    if (directRoute) {
      allRoutes.push(directRoute.waypoints);
      return allRoutes;
    }

    // Multi-leg: origin -> Nassau, then Nassau -> destination
    const legOne = getRoute(originPort, "NASSAU");
    const legTwo = getRoute("NASSAU", destinationPortId);

    if (legOne) allRoutes.push(legOne.waypoints);
    if (legTwo) allRoutes.push(legTwo.waypoints);

    // Fallback: draw a straight line between origin and destination
    if (allRoutes.length === 0) {
      const originInfo = getPort(originPort);
      const destInfo = getPort(destinationPortId);
      if (originInfo && destInfo) {
        allRoutes.push([
          [originInfo.lat, originInfo.lng],
          [destInfo.lat, destInfo.lng],
        ]);
      }
    }

    return allRoutes;
  }, [originPort, destinationPortId, waypoints]);

  return (
    <CaribbeanMapBase
      ports={portIds}
      routes={routes}
      highlightedIsland={destinationIsland}
      isDark={isDark}
      className={className ?? "h-[400px] w-full rounded-2xl"}
    />
  );
}

function MapSkeleton() {
  return (
    <div className="h-[400px] w-full rounded-2xl bg-[var(--secondary)] border border-[var(--border)] flex flex-col items-center justify-center gap-3 animate-pulse">
      <div className="w-12 h-12 rounded-xl bg-[var(--muted)] flex items-center justify-center">
        <Map className="w-6 h-6 text-[var(--muted-foreground)]" />
      </div>
      <p className="text-sm text-[var(--muted-foreground)] font-medium">
        Map loading...
      </p>
      <div className="flex gap-2">
        <div className="w-16 h-1.5 rounded-full bg-[var(--muted)]" />
        <div className="w-10 h-1.5 rounded-full bg-[var(--muted)]" />
        <div className="w-14 h-1.5 rounded-full bg-[var(--muted)]" />
      </div>
    </div>
  );
}
