"use client";

import { motion } from "framer-motion";
import { CloudLightning, Wind, Droplets, Eye } from "lucide-react";

export function WeatherAlertCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-[var(--border)]">
        <h3 className="font-semibold text-[var(--foreground)] font-[family-name:var(--font-poppins)] flex items-center gap-2">
          <CloudLightning className="w-4 h-4 text-caygo-yellow" />
          Weather Watch
        </h3>
      </div>

      <div className="p-5 space-y-4">
        {/* Alert */}
        <div className="rounded-xl bg-caygo-yellow/10 border border-caygo-yellow/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-caygo-yellow animate-pulse" />
            <span className="text-sm font-semibold text-caygo-yellow">
              Advisory Active
            </span>
          </div>
          <p className="text-sm text-[var(--foreground)]">
            Tropical depression forming 400nm east of The Bahamas. Monitoring for potential impact on eastern routes.
          </p>
          <p className="text-xs text-[var(--muted-foreground)] mt-2">
            Updated 2 hours ago
          </p>
        </div>

        {/* Current conditions */}
        <div>
          <p className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider mb-3">
            Nassau Current
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Wind, label: "Wind", value: "12 mph" },
              { icon: Droplets, label: "Rain", value: "20%" },
              { icon: Eye, label: "Visibility", value: "Good" },
            ].map((item) => (
              <div
                key={item.label}
                className="text-center rounded-xl bg-[var(--secondary)] p-3"
              >
                <item.icon className="w-4 h-4 mx-auto text-[var(--muted-foreground)] mb-1" />
                <p className="text-xs font-medium text-[var(--foreground)]">
                  {item.value}
                </p>
                <p className="text-[10px] text-[var(--muted-foreground)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Route status */}
        <div>
          <p className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider mb-3">
            Route Status
          </p>
          <div className="space-y-2">
            {[
              { route: "Miami → Nassau", status: "Clear", color: "bg-success" },
              { route: "Nassau → Exuma", status: "Clear", color: "bg-success" },
              { route: "Nassau → Abaco", status: "Advisory", color: "bg-caygo-yellow" },
            ].map((r) => (
              <div
                key={r.route}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-[var(--muted-foreground)]">
                  {r.route}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium">
                  <span className={`w-2 h-2 rounded-full ${r.color}`} />
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
