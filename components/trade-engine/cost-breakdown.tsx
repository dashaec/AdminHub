"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Package,
  Ship,
  Shield,
  Landmark,
  Receipt,
  Leaf,
  FileText,
  Truck,
  DollarSign,
  TrendingUp,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CostBreakdown as CostBreakdownType } from "@/types/trade";

function AnimatedNumber({
  value,
  prefix = "$",
  suffix = "",
  duration = 1.2,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const end = start + duration * 1000;

    function tick() {
      const now = Date.now();
      const progress = Math.min((now - start) / (duration * 1000), 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [value, duration]);

  return (
    <span className="tabular-nums">
      {prefix}
      {display.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
      {suffix}
    </span>
  );
}

interface CostBreakdownProps {
  costs: CostBreakdownType;
  consolidatedCost?: number;
  consolidationSavings?: number;
}

export function CostBreakdown({
  costs,
  consolidatedCost,
  consolidationSavings,
}: CostBreakdownProps) {
  const lineItems = [
    {
      icon: Package,
      label: "Product Cost (FOB)",
      value: costs.productCost,
      color: "text-[var(--foreground)]",
      bg: "bg-[var(--secondary)]",
      tooltip: "Free On Board — the price of goods at the origin port",
    },
    {
      icon: Ship,
      label: "International Freight",
      value: costs.internationalFreight,
      color: "text-ocean-mid",
      bg: "bg-ocean-mid/10",
      tooltip: "Shipping cost from origin port to Nassau",
    },
    {
      icon: Shield,
      label: "Marine Insurance",
      value: costs.insurance,
      color: "text-caygo-blue",
      bg: "bg-caygo-blue/10",
      tooltip: "1.5% of FOB + freight — protects against loss/damage",
    },
    {
      icon: Landmark,
      label: `Customs Duty (${costs.dutyRate.toFixed(0)}%)`,
      value: costs.customsDuty,
      color: "text-caygo-orange",
      bg: "bg-caygo-orange/10",
      tooltip: `${costs.dutyRate}% of CIF value — set by Bahamas Customs Tariff`,
      highlight: costs.customsDuty > 0,
    },
    {
      icon: Receipt,
      label: "VAT (10%)",
      value: costs.vatAmount,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      tooltip: "10% of (CIF + duty + excise)",
    },
    ...(costs.exciseTax > 0
      ? [
          {
            icon: DollarSign,
            label: "Excise Tax",
            value: costs.exciseTax,
            color: "text-caygo-red",
            bg: "bg-caygo-red/10",
            tooltip: "Additional tax on specific goods (alcohol, tobacco, etc.)",
            highlight: true,
          },
        ]
      : []),
    {
      icon: Leaf,
      label: "Environmental Levy (1%)",
      value: costs.environmentalLevy,
      color: "text-caygo-green",
      bg: "bg-caygo-green/10",
      tooltip: "1% of CIF — environmental protection fee",
    },
    {
      icon: FileText,
      label: "Processing Fee",
      value: costs.processingFee,
      color: "text-[var(--muted-foreground)]",
      bg: "bg-[var(--secondary)]",
      tooltip: "Customs processing fee based on shipment value tier",
    },
    ...(costs.interIslandFreight > 0
      ? [
          {
            icon: Truck,
            label: "Inter-Island Freight",
            value: costs.interIslandFreight,
            color: "text-cyan-500",
            bg: "bg-cyan-500/10",
            tooltip: "Freight from Nassau to your destination island",
          },
        ]
      : []),
  ];

  // Calculate the visual "bar" widths relative to the largest item
  const maxValue = Math.max(...lineItems.map((l) => l.value));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
          Cost Breakdown
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
          <Info className="w-3.5 h-3.5" />
          CIF-based assessment
        </div>
      </div>

      {/* CIF badge */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-3 rounded-xl bg-caygo-blue/5 border border-caygo-blue/20 px-4 py-3"
      >
        <div className="w-9 h-9 rounded-lg bg-caygo-blue/10 flex items-center justify-center">
          <Landmark className="w-4 h-4 text-caygo-blue" />
        </div>
        <div>
          <p className="text-xs text-[var(--muted-foreground)]">CIF Value</p>
          <p className="text-lg font-bold text-caygo-blue tabular-nums">
            <AnimatedNumber value={costs.cifValue} duration={0.8} />
          </p>
        </div>
        <p className="ml-auto text-xs text-[var(--muted-foreground)] max-w-[140px] text-right">
          Cost + Insurance + Freight — the basis for all duties
        </p>
      </motion.div>

      {/* Waterfall line items */}
      <div className="space-y-2">
        {lineItems.map((item, i) => {
          const barWidth =
            maxValue > 0 ? Math.max((item.value / maxValue) * 100, 4) : 4;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
              className="group relative"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    item.bg
                  )}
                >
                  <item.icon className={cn("w-4 h-4", item.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[var(--foreground)]">
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-semibold tabular-nums",
                        (item as { highlight?: boolean }).highlight ? item.color : "text-[var(--foreground)]"
                      )}
                    >
                      <AnimatedNumber
                        value={item.value}
                        duration={0.8 + i * 0.1}
                      />
                    </span>
                  </div>
                  {/* Animated bar */}
                  <div className="h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${barWidth}%` }}
                      transition={{
                        delay: 0.5 + i * 0.08,
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                      className={cn("h-full rounded-full", item.bg, "!bg-opacity-60")}
                      style={{
                        background: `var(--${item.color
                          .replace("text-", "")
                          .replace("[", "")
                          .replace("]", "")})`,
                        opacity: 0.4,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Tooltip on hover */}
              {item.tooltip && (
                <div className="absolute left-12 -top-8 px-3 py-1.5 rounded-lg bg-[var(--foreground)] text-[var(--background)] text-xs whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-30 shadow-lg">
                  {item.tooltip}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="border-t border-[var(--border)]" />

      {/* Total */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
        className="flex items-center justify-between"
      >
        <div>
          <p className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
            Total Landed Cost
          </p>
          <p className="text-xs text-[var(--muted-foreground)]">
            Per unit:{" "}
            <span className="font-semibold text-[var(--foreground)]">
              <AnimatedNumber value={costs.perUnitLandedCost} duration={1.4} />
            </span>
          </p>
        </div>
        <motion.p
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
          className="text-2xl font-bold text-caygo-blue tabular-nums"
        >
          <AnimatedNumber value={costs.totalLandedCost} duration={1.5} />
        </motion.p>
      </motion.div>

      {/* Effective duty rate */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="flex items-center gap-2 text-xs"
      >
        <TrendingUp className="w-3.5 h-3.5 text-caygo-orange" />
        <span className="text-[var(--muted-foreground)]">
          Effective markup:{" "}
          <span className="font-semibold text-caygo-orange">
            +{costs.effectiveDutyRate.toFixed(1)}%
          </span>{" "}
          over product cost
        </span>
      </motion.div>

      {/* Consolidation savings */}
      {consolidationSavings && consolidationSavings > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="rounded-xl bg-caygo-green/5 border border-caygo-green/20 p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-caygo-green">
                With Consolidation
              </p>
              <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                Share container space and save on freight
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-caygo-green tabular-nums">
                <AnimatedNumber value={consolidatedCost ?? 0} duration={1.8} />
              </p>
              <p className="text-xs font-medium text-caygo-green">
                Save{" "}
                <AnimatedNumber
                  value={consolidationSavings}
                  duration={1.8}
                />
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
