"use client";

import { motion } from "framer-motion";
import { Package, TrendingDown, Truck, CloudLightning } from "lucide-react";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Active Shipments",
    value: 12,
    prefix: "",
    icon: Package,
    color: "text-caygo-blue",
    bg: "bg-caygo-blue/10",
    trend: "+3 this week",
    trendUp: true,
  },
  {
    label: "Total Savings",
    value: 8420,
    prefix: "$",
    icon: TrendingDown,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    trend: "vs. solo shipping",
    trendUp: true,
  },
  {
    label: "Deliveries This Week",
    value: 5,
    prefix: "",
    icon: Truck,
    color: "text-caygo-orange",
    bg: "bg-caygo-orange/10",
    trend: "2 arriving tomorrow",
    trendUp: false,
  },
  {
    label: "Weather Alerts",
    value: 1,
    prefix: "",
    icon: CloudLightning,
    color: "text-caygo-yellow",
    bg: "bg-caygo-yellow/10",
    trend: "Tropical depression forming",
    trendUp: false,
  },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] p-5 hover:shadow-[var(--shadow-caygo-md)] transition-shadow group"
        >
          <div className="flex items-center justify-between mb-3">
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
                stat.bg
              )}
            >
              <stat.icon className={cn("w-5 h-5", stat.color)} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
              {stat.prefix}
              <AnimatedCounter value={stat.value} />
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">
              {stat.label}
            </p>
            <p className="text-xs text-[var(--muted-foreground)]/70">
              {stat.trend}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
