"use client";

import { cn } from "@/lib/utils";
import type { ShipmentStatus } from "@/types/shipment";

const STATUS_STYLES: Record<ShipmentStatus, { label: string; classes: string }> = {
  BOOKED: { label: "Booked", classes: "bg-caygo-blue/10 text-caygo-blue" },
  PICKED_UP: { label: "Picked Up", classes: "bg-caygo-blue/10 text-caygo-blue" },
  IN_TRANSIT: { label: "In Transit", classes: "bg-ocean-mid/10 text-ocean-mid" },
  AT_PORT: { label: "At Port", classes: "bg-caygo-yellow/10 text-caygo-yellow" },
  IN_CUSTOMS: { label: "In Customs", classes: "bg-caygo-orange/10 text-caygo-orange" },
  CUSTOMS_CLEARED: { label: "Cleared", classes: "bg-caygo-green/10 text-caygo-green" },
  INTER_ISLAND_TRANSIT: { label: "Inter-Island", classes: "bg-cyan-500/10 text-cyan-500" },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", classes: "bg-purple-500/10 text-purple-500" },
  DELIVERED: { label: "Delivered", classes: "bg-caygo-green/10 text-caygo-green" },
  EXCEPTION: { label: "Exception", classes: "bg-caygo-red/10 text-caygo-red" },
};

interface ShipmentStatusBadgeProps {
  status: ShipmentStatus;
  className?: string;
}

export function ShipmentStatusBadge({ status, className }: ShipmentStatusBadgeProps) {
  const config = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        config.classes,
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          status === "IN_TRANSIT" || status === "INTER_ISLAND_TRANSIT"
            ? "animate-pulse bg-current"
            : "bg-current"
        )}
      />
      {config.label}
    </span>
  );
}
