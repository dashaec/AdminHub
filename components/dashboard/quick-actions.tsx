"use client";

import { motion } from "framer-motion";
import { Calculator, Package, Users } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const actions = [
  {
    icon: Calculator,
    label: "New Import Quote",
    description: "Calculate your landed cost",
    href: "/trade-engine",
    color: "from-caygo-blue to-ocean-mid",
    iconBg: "bg-white/20",
  },
  {
    icon: Package,
    label: "Track Shipment",
    description: "Check shipment status",
    href: "/shipments",
    color: "from-caygo-orange to-caygo-red",
    iconBg: "bg-white/20",
  },
  {
    icon: Users,
    label: "Consolidation",
    description: "Pool & save on shipping",
    href: "/trade-engine",
    color: "from-emerald-500 to-emerald-700",
    iconBg: "bg-white/20",
  },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {actions.map((action, i) => (
        <motion.div
          key={action.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
        >
          <Link
            href={action.href}
            className={cn(
              "block rounded-[var(--radius-caygo)] bg-gradient-to-br p-5 text-white",
              "hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]",
              action.color
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center mb-3",
                action.iconBg
              )}
            >
              <action.icon className="w-5 h-5" />
            </div>
            <h3 className="font-semibold font-[family-name:var(--font-poppins)]">
              {action.label}
            </h3>
            <p className="text-sm text-white/70 mt-0.5">
              {action.description}
            </p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
