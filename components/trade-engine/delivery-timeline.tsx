"use client";

import { motion } from "framer-motion";
import {
  Package,
  Ship,
  Anchor,
  ClipboardCheck,
  Truck,
  MapPin,
  Clock,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, addBusinessDays } from "date-fns";

interface DeliveryTimelineProps {
  timing: {
    estimatedTransitDays: number;
    estimatedClearanceDays: number;
    totalEstimatedDays: number;
    estimatedDeliveryDate: string;
  };
  originPort: string;
  destinationIsland: string;
  hasInterIsland: boolean;
}

export function DeliveryTimeline({
  timing,
  originPort,
  destinationIsland,
  hasInterIsland,
}: DeliveryTimelineProps) {
  const today = new Date();
  const stages = [
    {
      icon: Package,
      label: "Cargo Ready",
      sublabel: "Pickup at origin",
      date: format(today, "MMM dd"),
      day: "Day 0",
      color: "text-caygo-blue",
      bg: "bg-caygo-blue",
    },
    {
      icon: Ship,
      label: "In Transit",
      sublabel: `${originPort} to Nassau`,
      date: format(
        addBusinessDays(today, Math.ceil(timing.estimatedTransitDays / 2)),
        "MMM dd"
      ),
      day: `Day ${Math.ceil(timing.estimatedTransitDays / 2)}`,
      color: "text-ocean-mid",
      bg: "bg-ocean-mid",
    },
    {
      icon: Anchor,
      label: "Arrives Nassau",
      sublabel: "Prince George Wharf",
      date: format(
        addBusinessDays(today, timing.estimatedTransitDays),
        "MMM dd"
      ),
      day: `Day ${timing.estimatedTransitDays}`,
      color: "text-caygo-orange",
      bg: "bg-caygo-orange",
    },
    {
      icon: ClipboardCheck,
      label: "Customs Clearance",
      sublabel: "Inspection & duty payment",
      date: format(
        addBusinessDays(
          today,
          timing.estimatedTransitDays + timing.estimatedClearanceDays
        ),
        "MMM dd"
      ),
      day: `Day ${timing.estimatedTransitDays + timing.estimatedClearanceDays}`,
      color: "text-purple-500",
      bg: "bg-purple-500",
    },
    ...(hasInterIsland
      ? [
          {
            icon: Truck,
            label: "Inter-Island Freight",
            sublabel: `Nassau to ${destinationIsland}`,
            date: format(
              addBusinessDays(
                today,
                timing.estimatedTransitDays +
                  timing.estimatedClearanceDays +
                  2
              ),
              "MMM dd"
            ),
            day: `Day ${timing.estimatedTransitDays + timing.estimatedClearanceDays + 2}`,
            color: "text-cyan-500",
            bg: "bg-cyan-500",
          },
        ]
      : []),
    {
      icon: MapPin,
      label: "Delivered",
      sublabel: destinationIsland,
      date: format(
        addBusinessDays(today, timing.totalEstimatedDays),
        "MMM dd"
      ),
      day: `Day ${timing.totalEstimatedDays}`,
      color: "text-caygo-green",
      bg: "bg-caygo-green",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
          Delivery Timeline
        </h3>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-caygo-blue/10">
          <Clock className="w-3.5 h-3.5 text-caygo-blue" />
          <span className="text-xs font-semibold text-caygo-blue">
            ~{timing.totalEstimatedDays} business days
          </span>
        </div>
      </div>

      {/* Estimated delivery */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-3 rounded-xl bg-caygo-green/5 border border-caygo-green/20 px-4 py-3"
      >
        <Calendar className="w-5 h-5 text-caygo-green" />
        <div>
          <p className="text-xs text-[var(--muted-foreground)]">
            Estimated Delivery
          </p>
          <p className="text-sm font-bold text-caygo-green">
            {format(new Date(timing.estimatedDeliveryDate), "EEEE, MMMM d, yyyy")}
          </p>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative pl-6">
        {/* Vertical line */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="absolute left-[11px] top-0 w-0.5 bg-[var(--border)]"
        />

        <div className="space-y-0">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.label}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
              className="relative flex items-start gap-4 pb-6 last:pb-0"
            >
              {/* Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.5 + i * 0.12,
                  type: "spring",
                  stiffness: 300,
                }}
                className={cn(
                  "absolute -left-6 w-6 h-6 rounded-full flex items-center justify-center z-10",
                  stage.bg
                )}
              >
                <stage.icon className="w-3 h-3 text-white" />
              </motion.div>

              {/* Content */}
              <div className="flex-1 min-w-0 ml-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    {stage.label}
                  </p>
                  <span className="text-xs font-mono text-[var(--muted-foreground)]">
                    {stage.day}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {stage.sublabel}
                  </p>
                  <span className={cn("text-xs font-medium", stage.color)}>
                    {stage.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
