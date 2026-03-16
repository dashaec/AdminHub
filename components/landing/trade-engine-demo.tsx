"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Zap, Package, Ship, CheckCircle } from "lucide-react";

function AnimatedNumber({
  value,
  duration = 1.5,
  prefix = "$",
  isActive,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  isActive: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    let start = 0;
    const startTime = performance.now();

    function animate(currentTime: number) {
      const elapsed = (currentTime - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (value - start) * eased;
      setDisplay(current);
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [isActive, value, duration]);

  return (
    <span className="font-mono tabular-nums">
      {prefix}
      {display.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </span>
  );
}

const costItems = [
  { label: "Product Cost (FOB)", value: 12500.0, delay: 0 },
  { label: "International Shipping", value: 1075.0, delay: 0.2 },
  { label: "Insurance (1.5%)", value: 203.63, delay: 0.4 },
  { label: "Customs Duty (25%)", value: 3444.66, delay: 0.6 },
  { label: "VAT (10%)", value: 1722.33, delay: 0.8 },
  { label: "Environmental Levy", value: 137.79, delay: 1.0 },
  { label: "Processing Fee", value: 50.0, delay: 1.1 },
  { label: "Inter-Island Freight", value: 285.0, delay: 1.2 },
];

const totalCost = costItems.reduce((sum, item) => sum + item.value, 0);

export function TradeEngineDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showTotal, setShowTotal] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowTotal(true), 2500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section
      id="demo"
      className="py-24 px-6 bg-gradient-to-b from-[var(--background)] to-ocean-deep/5"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-caygo-orange/10 px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-caygo-orange" />
            <span className="text-sm font-medium text-caygo-orange">
              Intelligent Trade Engine
            </span>
          </div>
          <h2 className="text-4xl font-bold font-[family-name:var(--font-poppins)] text-[var(--foreground)]">
            See Your True Import Cost{" "}
            <span className="text-caygo-orange">Instantly</span>
          </h2>
          <p className="mt-4 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Watch how Caygo calculates your complete landed cost in seconds.
            Every duty, tax, and fee — accounted for.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Input preview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] p-8 shadow-[var(--shadow-caygo)]"
          >
            <h3 className="font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2 font-[family-name:var(--font-poppins)]">
              <Package className="w-5 h-5 text-caygo-blue" />
              Import Quote
            </h3>
            <div className="space-y-4">
              {[
                { label: "Product", value: "Samsung 65\" Smart TV (x50)" },
                { label: "HS Code", value: "8528.72 — Television sets, LCD/LED" },
                { label: "Unit Value", value: "$250.00 USD" },
                { label: "Shipping From", value: "PortMiami, Florida" },
                { label: "Delivering To", value: "Exuma, The Bahamas" },
              ].map((field, i) => (
                <motion.div
                  key={field.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
                >
                  <span className="text-sm text-[var(--muted-foreground)] sm:w-28 shrink-0">
                    {field.label}
                  </span>
                  <span className="text-[var(--foreground)] font-medium bg-[var(--secondary)] rounded-xl px-4 py-2.5 flex-1">
                    {field.value}
                  </span>
                </motion.div>
              ))}
              <div className="pt-4">
                <div className="w-full rounded-full bg-caygo-blue py-3 text-center text-white font-semibold flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  Calculate Landed Cost
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Cost breakdown animation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] p-8 shadow-[var(--shadow-caygo)]"
          >
            <h3 className="font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2 font-[family-name:var(--font-poppins)]">
              <Ship className="w-5 h-5 text-caygo-orange" />
              Cost Breakdown
            </h3>
            <div className="space-y-0">
              {costItems.map((cost, i) => (
                <motion.div
                  key={cost.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: cost.delay + 0.5,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className="flex justify-between items-center py-3 border-b border-[var(--border)]"
                >
                  <span className="text-sm text-[var(--muted-foreground)]">
                    {cost.label}
                  </span>
                  <span className="text-[var(--foreground)] font-semibold">
                    <AnimatedNumber
                      value={cost.value}
                      isActive={isInView}
                      duration={1.5}
                    />
                  </span>
                </motion.div>
              ))}

              {/* Total */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={showTotal ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex justify-between items-center pt-5 mt-2"
              >
                <span className="font-semibold text-[var(--foreground)] text-lg font-[family-name:var(--font-poppins)]">
                  Total Landed Cost
                </span>
                <motion.span
                  animate={showTotal ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-2xl font-bold text-caygo-orange"
                >
                  <AnimatedNumber
                    value={totalCost}
                    isActive={showTotal}
                    duration={1.5}
                  />
                </motion.span>
              </motion.div>

              {/* Per unit */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={showTotal ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
                className="text-right text-sm text-[var(--muted-foreground)] mt-1"
              >
                Per unit: ${(totalCost / 50).toFixed(2)} | Effective rate:{" "}
                {(((totalCost - 12500) / 12500) * 100).toFixed(1)}% above FOB
              </motion.div>

              {/* Savings hint */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={showTotal ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
                className="mt-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 flex items-center gap-3"
              >
                <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                    Save $1,247 with consolidation
                  </div>
                  <div className="text-emerald-600/70 dark:text-emerald-400/70 text-xs">
                    3 other businesses are shipping from Miami this week
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
