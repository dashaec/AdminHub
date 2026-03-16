"use client";

import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ImportQuoteForm } from "@/components/trade-engine/import-quote-form";

export default function TradeEnginePage() {
  return (
    <div className="space-y-6">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)] flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-caygo-orange/10 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-caygo-orange" />
          </div>
          Trade Engine
        </motion.h1>
        <Breadcrumbs />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-sm text-[var(--muted-foreground)] mt-2 max-w-xl"
        >
          Enter what you want to import and instantly see the full landed cost,
          consolidation savings, and delivery timeline for The Bahamas.
        </motion.p>
      </div>

      <ImportQuoteForm />
    </div>
  );
}
