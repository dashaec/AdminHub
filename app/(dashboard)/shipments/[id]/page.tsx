"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Ship,
  Package,
  MapPin,
  Calendar,
  DollarSign,
  Anchor,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ShipmentStatusBadge } from "@/components/shipments/shipment-status-badge";
import { ShipmentTimeline } from "@/components/shipments/shipment-timeline";
import { useState, useEffect } from "react";
import type { Shipment } from "@/types/shipment";

export default function ShipmentDetailPage() {
  const params = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchShipment() {
      try {
        const res = await fetch(`/api/shipments/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setShipment(data);
        } else if (res.status === 404) {
          setNotFound(true);
        }
      } catch {
        // Silently fail — shipment will remain null
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    fetchShipment();
  }, [params.id]);

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Back link */}
        <div className="h-5 w-36 rounded bg-[var(--secondary)] animate-pulse" />

        {/* Header skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="h-7 w-72 rounded bg-[var(--secondary)] animate-pulse" />
            <div className="flex items-center gap-3">
              <div className="h-5 w-28 rounded bg-[var(--secondary)] animate-pulse" />
              <div className="h-6 w-20 rounded-full bg-[var(--secondary)] animate-pulse" />
            </div>
          </div>
          <div className="text-right space-y-1">
            <div className="h-3 w-24 rounded bg-[var(--secondary)] animate-pulse ml-auto" />
            <div className="h-8 w-32 rounded bg-[var(--secondary)] animate-pulse ml-auto" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Info cards skeleton */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4 space-y-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--secondary)] animate-pulse" />
                  <div className="h-3 w-12 rounded bg-[var(--secondary)] animate-pulse" />
                  <div className="h-4 w-20 rounded bg-[var(--secondary)] animate-pulse" />
                </div>
              ))}
            </div>

            {/* Timeline skeleton */}
            <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-4">
              <div className="h-5 w-36 rounded bg-[var(--secondary)] animate-pulse" />
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-[var(--secondary)] animate-pulse mt-1" />
                  <div className="flex-1 space-y-1">
                    <div className="h-3 w-2/3 rounded bg-[var(--secondary)] animate-pulse" />
                    <div className="h-2.5 w-1/2 rounded bg-[var(--secondary)] animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column skeleton */}
          <div className="space-y-4">
            <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-4">
              <div className="h-5 w-36 rounded bg-[var(--secondary)] animate-pulse" />
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0"
                >
                  <div className="h-3 w-20 rounded bg-[var(--secondary)] animate-pulse" />
                  <div className="h-3 w-24 rounded bg-[var(--secondary)] animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 py-4">
          <Loader2 className="w-4 h-4 text-caygo-blue animate-spin" />
          <p className="text-sm text-[var(--muted-foreground)]">
            Loading shipment details...
          </p>
        </div>
      </div>
    );
  }

  if (notFound || !shipment) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Package className="w-12 h-12 text-[var(--muted-foreground)] mb-4" />
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Shipment Not Found
        </h2>
        <p className="text-sm text-[var(--muted-foreground)] mt-1 mb-4">
          The shipment you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/shipments"
          className="text-sm text-caygo-blue hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shipments
        </Link>
      </div>
    );
  }

  function copyTracking() {
    navigator.clipboard.writeText(shipment!.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/shipments"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Shipments
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
            {shipment.productDescription}
          </h1>
          <div className="flex items-center gap-3 mt-1.5">
            <button
              onClick={copyTracking}
              className="flex items-center gap-1.5 text-sm text-caygo-blue font-mono hover:underline"
            >
              {shipment.trackingNumber}
              {copied ? (
                <Check className="w-3.5 h-3.5 text-caygo-green" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
            <ShipmentStatusBadge status={shipment.status} />
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-[var(--muted-foreground)]">
            Total Landed Cost
          </p>
          <p className="text-2xl font-bold text-[var(--foreground)] tabular-nums">
            ${shipment.totalLandedCost.toLocaleString()}
          </p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Info cards + Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {[
              {
                icon: Anchor,
                label: "Origin",
                value: shipment.originPort,
                color: "text-caygo-blue",
                bg: "bg-caygo-blue/10",
              },
              {
                icon: MapPin,
                label: "Destination",
                value: shipment.destinationPort,
                color: "text-caygo-orange",
                bg: "bg-caygo-orange/10",
              },
              {
                icon: Ship,
                label: "Carrier",
                value: shipment.carrier ?? "---",
                color: "text-ocean-mid",
                bg: "bg-ocean-mid/10",
              },
              {
                icon: Calendar,
                label: "Departure",
                value: shipment.departureDate
                  ? new Date(shipment.departureDate).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric" }
                    )
                  : "Pending",
                color: "text-purple-500",
                bg: "bg-purple-500/10",
              },
            ].map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="rounded-xl bg-[var(--card)] border border-[var(--border)] p-4"
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center mb-2",
                    card.bg
                  )}
                >
                  <card.icon className={cn("w-4 h-4", card.color)} />
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {card.label}
                </p>
                <p className="text-sm font-semibold text-[var(--foreground)] mt-0.5 truncate">
                  {card.value}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Vessel */}
          {shipment.vesselName && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-xl bg-ocean-mid/5 border border-ocean-mid/20 px-5 py-3 flex items-center gap-3"
            >
              <Ship className="w-5 h-5 text-ocean-mid" />
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">Vessel</p>
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  {shipment.vesselName}
                </p>
              </div>
            </motion.div>
          )}

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6"
          >
            <h3 className="text-base font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)] mb-5">
              Tracking History
            </h3>
            <ShipmentTimeline events={shipment.events} />
          </motion.div>
        </div>

        {/* Right: Summary */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-4">
            <h3 className="text-base font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
              Shipment Summary
            </h3>

            <div className="space-y-3">
              {[
                { label: "Status", value: shipment.status.replace(/_/g, " ") },
                {
                  label: "Departure",
                  value: shipment.departureDate
                    ? new Date(shipment.departureDate).toLocaleDateString()
                    : "Pending",
                },
                {
                  label: "Arrival",
                  value: shipment.arrivalDate
                    ? new Date(shipment.arrivalDate).toLocaleDateString()
                    : "Pending",
                },
                {
                  label: "Customs Cleared",
                  value: shipment.customsClearedAt
                    ? new Date(shipment.customsClearedAt).toLocaleDateString()
                    : "Pending",
                },
                {
                  label: "Delivered",
                  value: shipment.deliveredAt
                    ? new Date(shipment.deliveredAt).toLocaleDateString()
                    : "Pending",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0"
                >
                  <span className="text-sm text-[var(--muted-foreground)]">
                    {row.label}
                  </span>
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cost card */}
          <div className="rounded-2xl bg-gradient-to-br from-caygo-blue/5 to-ocean-mid/5 border border-caygo-blue/20 p-6">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-4 h-4 text-caygo-blue" />
              <span className="text-sm font-semibold text-[var(--foreground)]">
                Financial Summary
              </span>
            </div>
            <p className="text-3xl font-bold text-caygo-blue tabular-nums">
              ${shipment.totalLandedCost.toLocaleString()}
            </p>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">
              Total landed cost including duties, VAT, and freight
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
