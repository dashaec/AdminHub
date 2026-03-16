"use client";

import { motion } from "framer-motion";
import {
  Users,
  Container,
  TrendingDown,
  ArrowRight,
  Zap,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ConsolidationOpportunity } from "@/types/trade";

interface ConsolidationListProps {
  opportunities: ConsolidationOpportunity[];
}

export function ConsolidationList({
  opportunities,
}: ConsolidationListProps) {
  if (opportunities.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
          Consolidation Opportunities
        </h3>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-caygo-green/10">
          <Users className="w-3.5 h-3.5 text-caygo-green" />
          <span className="text-xs font-semibold text-caygo-green">
            {opportunities.length} available
          </span>
        </div>
      </div>

      <p className="text-sm text-[var(--muted-foreground)]">
        Share container space with other businesses on the same route and save on
        shipping costs.
      </p>

      {/* Cards */}
      <div className="space-y-3">
        {opportunities.map((opp, i) => {
          const fillPercent = Math.round(
            (opp.currentVolumeCBM / opp.maxVolumeCBM) * 100
          );
          const isAlmostFull = fillPercent >= 80;

          return (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className={cn(
                "rounded-xl border p-4 transition-all cursor-pointer group",
                "hover:shadow-md hover:border-caygo-green/40",
                isAlmostFull
                  ? "border-caygo-orange/30 bg-caygo-orange/5"
                  : "border-[var(--border)] bg-[var(--card)]"
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      isAlmostFull
                        ? "bg-caygo-orange/10"
                        : "bg-caygo-green/10"
                    )}
                  >
                    <Container
                      className={cn(
                        "w-4 h-4",
                        isAlmostFull ? "text-caygo-orange" : "text-caygo-green"
                      )}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {opp.containerType} Container
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {opp.originPort} → {opp.destinationPort}
                    </p>
                  </div>
                </div>

                {/* Status badge */}
                <span
                  className={cn(
                    "text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1",
                    opp.status === "ALMOST_FULL"
                      ? "bg-caygo-orange/10 text-caygo-orange"
                      : opp.status === "FILLING"
                        ? "bg-caygo-blue/10 text-caygo-blue"
                        : "bg-caygo-green/10 text-caygo-green"
                  )}
                >
                  {isAlmostFull && <Zap className="w-3 h-3" />}
                  {opp.status === "ALMOST_FULL"
                    ? "Almost Full!"
                    : opp.status === "FILLING"
                      ? "Filling"
                      : "Open"}
                </span>
              </div>

              {/* Fill progress bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[var(--muted-foreground)]">
                    Container fill
                  </span>
                  <span className="font-medium text-[var(--foreground)]">
                    {opp.currentVolumeCBM.toFixed(1)} /{" "}
                    {opp.maxVolumeCBM.toFixed(0)} CBM ({fillPercent}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[var(--secondary)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${fillPercent}%` }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                    className={cn(
                      "h-full rounded-full transition-colors",
                      fillPercent >= 80
                        ? "bg-caygo-orange"
                        : fillPercent >= 50
                          ? "bg-caygo-blue"
                          : "bg-caygo-green"
                    )}
                  />
                </div>
              </div>

              {/* Stats row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {opp.memberCount} businesses
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {opp.departureWindow}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5 text-caygo-green" />
                    <span className="text-sm font-bold text-caygo-green">
                      Save {opp.estimatedSavingsPercent}%
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--muted-foreground)] group-hover:text-caygo-green transition-colors" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
