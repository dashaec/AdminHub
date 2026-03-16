"use client";

import { motion } from "framer-motion";
import { Ship } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ShipmentTable } from "@/components/shipments/shipment-table";

export default function ShipmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)] flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-ocean-mid/10 flex items-center justify-center">
            <Ship className="w-5 h-5 text-ocean-mid" />
          </div>
          Shipments
        </motion.h1>
        <Breadcrumbs />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-sm text-[var(--muted-foreground)] mt-2"
        >
          Track and manage all your import shipments across The Bahamas.
        </motion.p>
      </div>

      <ShipmentTable />
    </div>
  );
}
