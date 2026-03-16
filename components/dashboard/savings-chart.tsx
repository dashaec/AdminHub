"use client";

import { motion } from "framer-motion";
import { TrendingDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MONTHLY_DATA = [
  { month: "Oct", solo: 4200, consolidated: 3150, savings: 1050 },
  { month: "Nov", solo: 5800, consolidated: 4060, savings: 1740 },
  { month: "Dec", solo: 7200, consolidated: 4680, savings: 2520 },
  { month: "Jan", solo: 6100, consolidated: 4270, savings: 1830 },
  { month: "Feb", solo: 8500, consolidated: 5525, savings: 2975 },
  { month: "Mar", solo: 9200, consolidated: 5980, savings: 3220 },
];

const totalSavings = MONTHLY_DATA.reduce((sum, d) => sum + d.savings, 0);
const avgSavingsPercent = Math.round(
  (MONTHLY_DATA.reduce(
    (sum, d) => sum + ((d.solo - d.consolidated) / d.solo) * 100,
    0
  ) / MONTHLY_DATA.length)
);

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-lg p-3 text-xs">
      <p className="font-semibold text-[var(--foreground)] mb-1.5">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4">
          <span className="text-[var(--muted-foreground)]">
            {entry.dataKey === "solo" ? "Solo Shipping" : "Consolidated"}
          </span>
          <span className="font-medium text-[var(--foreground)]">
            ${entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SavingsChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center">
            <TrendingDown className="w-4.5 h-4.5 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
              Consolidation Savings
            </h3>
            <p className="text-xs text-[var(--muted-foreground)]">
              Solo vs. consolidated shipping costs
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-emerald-500 tabular-nums">
            ${totalSavings.toLocaleString()}
          </p>
          <div className="flex items-center gap-1 text-xs text-emerald-500">
            <ArrowUpRight className="w-3 h-3" />
            <span>Avg {avgSavingsPercent}% saved</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MONTHLY_DATA} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
            <defs>
              <linearGradient id="soloGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FD7238" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FD7238" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="consolidatedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-[var(--border)]" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12 }}
              className="fill-[var(--muted-foreground)]"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11 }}
              className="fill-[var(--muted-foreground)]"
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="solo"
              stroke="#FD7238"
              strokeWidth={2}
              fill="url(#soloGrad)"
            />
            <Area
              type="monotone"
              dataKey="consolidated"
              stroke="#10B981"
              strokeWidth={2}
              fill="url(#consolidatedGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        {[
          { color: "bg-caygo-orange", label: "Solo Shipping" },
          { color: "bg-emerald-500", label: "Consolidated" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", item.color)} />
            <span className="text-xs text-[var(--muted-foreground)]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
