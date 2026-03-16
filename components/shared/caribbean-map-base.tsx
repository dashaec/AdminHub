"use client";

import { useEffect, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Polyline,
} from "react-leaflet";
import { PORTS, getPort } from "@/lib/map/ports";
import type { PortInfo } from "@/types/map";

// Fix Leaflet default icon paths for Next.js
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Tile layer URLs
const TILES = {
  light:
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
};

const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>';

export interface CaribbeanMapBaseProps {
  ports?: string[];
  routes?: [number, number][][];
  highlightedIsland?: string;
  className?: string;
  isDark?: boolean;
}

export default function CaribbeanMapBase({
  ports = [],
  routes = [],
  highlightedIsland,
  className,
  isDark = false,
}: CaribbeanMapBaseProps) {
  const tileUrl = isDark ? TILES.dark : TILES.light;

  // Resolve port objects from IDs
  const portObjects = useMemo(() => {
    if (ports.length === 0) {
      return Object.values(PORTS);
    }
    return ports
      .map((id) => getPort(id))
      .filter((p): p is PortInfo => p !== undefined);
  }, [ports]);

  // Compute map bounds to fit all ports and routes
  const bounds = useMemo(() => {
    const allPoints: [number, number][] = [];

    for (const port of portObjects) {
      allPoints.push([port.lat, port.lng]);
    }

    for (const route of routes) {
      for (const point of route) {
        allPoints.push(point);
      }
    }

    if (allPoints.length >= 2) {
      return L.latLngBounds(
        allPoints.map(([lat, lng]) => L.latLng(lat, lng))
      ).pad(0.15);
    }

    return undefined;
  }, [portObjects, routes]);

  return (
    <MapContainer
      center={[24.5, -77.5]}
      zoom={7}
      bounds={bounds}
      scrollWheelZoom={true}
      className={className ?? "h-[400px] w-full rounded-2xl"}
      style={{ zIndex: 0 }}
    >
      <TileLayer url={tileUrl} attribution={ATTRIBUTION} />

      {/* Port markers */}
      {portObjects.map((port) => {
        const isOrigin = port.type === "origin";
        const isHighlighted =
          highlightedIsland !== undefined && port.island !== undefined
            ? port.island.toLowerCase().replace(/\s+/g, "-") ===
              highlightedIsland
            : false;

        return (
          <CircleMarker
            key={port.id}
            center={[port.lat, port.lng]}
            radius={isHighlighted ? 10 : 7}
            pathOptions={{
              color: isOrigin ? "#3C91E6" : "#FD7238",
              fillColor: isOrigin ? "#3C91E6" : "#FD7238",
              fillOpacity: isHighlighted ? 0.9 : 0.7,
              weight: isHighlighted ? 3 : 2,
              className: isHighlighted ? "map-pulse-marker" : undefined,
            }}
          >
            <Popup>
              <div className="text-sm font-sans">
                <p className="font-semibold text-[#342E37]">{port.name}</p>
                <p className="text-xs text-gray-500">
                  {port.island ? `${port.island}, ` : ""}
                  {port.country === "BS"
                    ? "The Bahamas"
                    : port.country === "US"
                      ? "United States"
                      : port.country === "CN"
                        ? "China"
                        : port.country === "GB"
                          ? "United Kingdom"
                          : port.country}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}

      {/* Pulsing highlight ring for highlighted island */}
      {highlightedIsland &&
        portObjects
          .filter(
            (port) =>
              port.island !== undefined &&
              port.island.toLowerCase().replace(/\s+/g, "-") ===
                highlightedIsland
          )
          .map((port) => (
            <CircleMarker
              key={`${port.id}-pulse`}
              center={[port.lat, port.lng]}
              radius={18}
              pathOptions={{
                color: "#FD7238",
                fillColor: "transparent",
                fillOpacity: 0,
                weight: 2,
                opacity: 0.5,
                dashArray: "4 4",
                className: "map-pulse-marker",
              }}
            />
          ))}

      {/* Route polylines */}
      {routes.map((waypoints, i) => (
        <Polyline
          key={`route-${i}`}
          positions={waypoints.map(([lat, lng]) => [lat, lng])}
          pathOptions={{
            color: "#3C91E6",
            weight: 2.5,
            opacity: 0.8,
            dashArray: "8 6",
            lineCap: "round",
          }}
        />
      ))}

      {/* Inline style for pulsing animation */}
      <PulseStyle />
    </MapContainer>
  );
}

/** Injects a CSS keyframe for the pulsing circle effect */
function PulseStyle() {
  useEffect(() => {
    const id = "caribbean-map-pulse-style";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      .map-pulse-marker {
        animation: map-marker-pulse 2s ease-in-out infinite;
      }
      @keyframes map-marker-pulse {
        0%, 100% { opacity: 0.7; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.15); }
      }
    `;
    document.head.appendChild(style);
    return () => {
      const el = document.getElementById(id);
      if (el) el.remove();
    };
  }, []);
  return null;
}
