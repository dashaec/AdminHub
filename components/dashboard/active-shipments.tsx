"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Package, ExternalLink } from "lucide-react";
import Link from "next/link";
import { DEMO_SHIPMENTS } from "@/lib/data/demo-shipments";

/** Derive dashboard-friendly active shipments from the centralized demo data */
const activeShipments = DEMO_SHIPMENTS.filter(
  (s) => s.status !== "DELIVERED"
).map((s) => ({
  id: s.id,
  tracking: s.trackingNumber,
  product: s.productDescription,
  origin: s.originPort.split(",")[0], // "Miami, FL" -> "Miami"
  destination: s.destinationPort.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), // "MARSH_HARBOUR" -> "Marsh Harbour"
  status: s.status,
  eta: s.arrivalDate
    ? new Date(s.arrivalDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : s.departureDate
      ? "En route"
      : "Pending",
}));

const statusConfig: Record<string, { label: string; color: string; dot: string }> = {
  BOOKED: { label: "Booked", color: "bg-caygo-blue-light text-caygo-blue", dot: "bg-caygo-blue" },
  PICKED_UP: { label: "Picked Up", color: "bg-caygo-blue-light text-caygo-blue", dot: "bg-caygo-blue" },
  IN_TRANSIT: { label: "In Transit", color: "bg-ocean-foam text-ocean-mid", dot: "bg-ocean-surface" },
  AT_PORT: { label: "At Port", color: "bg-caygo-yellow-light text-caygo-yellow", dot: "bg-caygo-yellow" },
  IN_CUSTOMS: { label: "In Customs", color: "bg-caygo-orange-light text-caygo-orange", dot: "bg-caygo-orange" },
  CUSTOMS_CLEARED: { label: "Cleared", color: "bg-success-light text-emerald-700", dot: "bg-success" },
  INTER_ISLAND_TRANSIT: { label: "Inter-Island", color: "bg-ocean-foam text-ocean-mid", dot: "bg-ocean-surface" },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", color: "bg-caygo-blue-light text-caygo-blue", dot: "bg-caygo-blue" },
  DELIVERED: { label: "Delivered", color: "bg-success-light text-emerald-700", dot: "bg-success" },
  EXCEPTION: { label: "Exception", color: "bg-danger-light text-caygo-red", dot: "bg-caygo-red" },
};

export function ActiveShipments() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
        <h3 className="font-semibold text-[var(--foreground)] font-[family-name:var(--font-poppins)] flex items-center gap-2">
          <Package className="w-4 h-4 text-caygo-blue" />
          Active Shipments
        </h3>
        <Link
          href="/shipments"
          className="text-xs text-caygo-blue hover:underline flex items-center gap-1"
        >
          View all
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Tracking", "Product", "Route", "Status", "ETA"].map((h) => (
                <th
                  key={h}
                  className="text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider px-5 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeShipments.map((shipment, i) => {
              const status = statusConfig[shipment.status] ?? statusConfig.BOOKED;
              return (
                <motion.tr
                  key={shipment.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.05 }}
                  className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--secondary)]/50 transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3">
                    <span className="text-sm font-mono font-medium text-caygo-blue">
                      {shipment.tracking}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm text-[var(--foreground)]">
                      {shipment.product}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm text-[var(--muted-foreground)]">
                      {shipment.origin} → {shipment.destination}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full",
                        status.color
                      )}
                    >
                      <span className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
                      {status.label}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm text-[var(--muted-foreground)]">
                      {shipment.eta}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
