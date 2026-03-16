"use client";

import { motion } from "framer-motion";
import {
  Package,
  Truck,
  Ship,
  Anchor,
  ClipboardCheck,
  MapPin,
  AlertTriangle,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ShipmentEvent, ShipmentStatus } from "@/types/shipment";
import { format } from "date-fns";

const STATUS_ICONS: Record<ShipmentStatus, typeof Package> = {
  BOOKED: Package,
  PICKED_UP: Truck,
  IN_TRANSIT: Ship,
  AT_PORT: Anchor,
  IN_CUSTOMS: ClipboardCheck,
  CUSTOMS_CLEARED: Check,
  INTER_ISLAND_TRANSIT: Ship,
  OUT_FOR_DELIVERY: Truck,
  DELIVERED: MapPin,
  EXCEPTION: AlertTriangle,
};

const STATUS_COLORS: Record<ShipmentStatus, string> = {
  BOOKED: "bg-caygo-blue",
  PICKED_UP: "bg-caygo-blue",
  IN_TRANSIT: "bg-ocean-mid",
  AT_PORT: "bg-caygo-yellow",
  IN_CUSTOMS: "bg-caygo-orange",
  CUSTOMS_CLEARED: "bg-caygo-green",
  INTER_ISLAND_TRANSIT: "bg-cyan-500",
  OUT_FOR_DELIVERY: "bg-purple-500",
  DELIVERED: "bg-caygo-green",
  EXCEPTION: "bg-caygo-red",
};

interface ShipmentTimelineProps {
  events: ShipmentEvent[];
}

export function ShipmentTimeline({ events }: ShipmentTimelineProps) {
  // Reverse so most recent is on top
  const sorted = [...events].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="relative pl-8">
      {/* Vertical line */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "100%" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute left-[15px] top-0 w-0.5 bg-[var(--border)]"
      />

      <div className="space-y-0">
        {sorted.map((event, i) => {
          const Icon = STATUS_ICONS[event.status] ?? Package;
          const bgColor = STATUS_COLORS[event.status] ?? "bg-[var(--muted-foreground)]";
          const isFirst = i === 0;

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
              className="relative pb-6 last:pb-0"
            >
              {/* Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.08 + 0.1, type: "spring", stiffness: 300 }}
                className={cn(
                  "absolute -left-8 w-8 h-8 rounded-full flex items-center justify-center z-10",
                  bgColor,
                  isFirst && "ring-4 ring-[var(--card)]"
                )}
              >
                <Icon className="w-3.5 h-3.5 text-white" />
              </motion.div>

              {/* Content */}
              <div
                className={cn(
                  "ml-4 rounded-xl p-4 transition-colors",
                  isFirst
                    ? "bg-[var(--secondary)] border border-[var(--border)]"
                    : "hover:bg-[var(--secondary)]/50"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        isFirst
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted-foreground)]"
                      )}
                    >
                      {event.description}
                    </p>
                    {event.location && (
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-[var(--foreground)]">
                      {format(new Date(event.timestamp), "MMM dd")}
                    </p>
                    <p className="text-[10px] text-[var(--muted-foreground)]">
                      {format(new Date(event.timestamp), "h:mm a")}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
