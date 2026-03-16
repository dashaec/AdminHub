"use client";

import { motion } from "framer-motion";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { ActiveShipments } from "@/components/dashboard/active-shipments";
import { WeatherAlertCard } from "@/components/dashboard/weather-alert-card";
import { SavingsChart } from "@/components/dashboard/savings-chart";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]"
          >
            Dashboard
          </motion.h1>
          <Breadcrumbs />
        </div>
      </div>

      <StatsGrid />
      <QuickActions />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActiveShipments />
        </div>
        <div>
          <WeatherAlertCard />
        </div>
      </div>

      <SavingsChart />
    </div>
  );
}
