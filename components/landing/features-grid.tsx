"use client";

import { motion } from "framer-motion";
import {
  Calculator,
  Users,
  Map,
  CloudSun,
  FileCheck,
  Banknote,
} from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "Instant Landed Cost",
    description:
      "Know your exact import cost — duty, VAT, freight, everything — before you place your order. No surprises at customs.",
    color: "bg-caygo-blue/10 text-caygo-blue",
  },
  {
    icon: Users,
    title: "Consolidation Savings",
    description:
      "Pool shipments with nearby businesses. Share container space and cut shipping costs by up to 52%.",
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    icon: Map,
    title: "Smart Route Planning",
    description:
      "Interactive Caribbean map with optimal shipping routes between Miami, Nassau, and every Family Island.",
    color: "bg-ocean-surface/10 text-ocean-surface",
  },
  {
    icon: CloudSun,
    title: "Climate-Resilient Routing",
    description:
      "Real-time hurricane tracking with automatic route alternatives. Keep your supply chain moving during storm season.",
    color: "bg-caygo-orange/10 text-caygo-orange",
  },
  {
    icon: FileCheck,
    title: "Customs Intelligence",
    description:
      "Auto-classify goods with HS codes, predict clearance times, and pre-calculate every tax and levy.",
    color: "bg-caygo-yellow/10 text-caygo-yellow",
  },
  {
    icon: Banknote,
    title: "Trade Financing",
    description:
      "Bridge the cash flow gap between paying suppliers and receiving goods. Flexible terms for qualified businesses.",
    color: "bg-purple-500/10 text-purple-500",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function FeaturesGrid() {
  return (
    <section className="py-24 px-6 bg-[var(--background)]">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold font-[family-name:var(--font-poppins)] text-[var(--foreground)]">
            Everything You Need to Import{" "}
            <span className="text-caygo-blue">Smarter</span>
          </h2>
          <p className="mt-4 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            One platform replaces spreadsheets, phone calls, and guesswork.
            Built specifically for the Bahamian trade landscape.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group relative rounded-[var(--radius-caygo)] bg-[var(--card)] border border-[var(--border)] p-8 hover:shadow-[var(--shadow-caygo-md)] transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold font-[family-name:var(--font-poppins)] text-[var(--foreground)] mb-3">
                {feature.title}
              </h3>
              <p className="text-[var(--muted-foreground)] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
