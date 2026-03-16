"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  ArrowUpDown,
  ChevronRight,
  Package,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ShipmentStatusBadge } from "./shipment-status-badge";
import type { Shipment, ShipmentStatus } from "@/types/shipment";

const STATUS_FILTERS: { value: ShipmentStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "BOOKED", label: "Booked" },
  { value: "IN_TRANSIT", label: "In Transit" },
  { value: "AT_PORT", label: "At Port" },
  { value: "IN_CUSTOMS", label: "In Customs" },
  { value: "CUSTOMS_CLEARED", label: "Cleared" },
  { value: "DELIVERED", label: "Delivered" },
];

export function ShipmentTable() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "ALL">(
    "ALL"
  );
  const [sortField, setSortField] = useState<"date" | "cost">("date");
  const [sortAsc, setSortAsc] = useState(false);

  useEffect(() => {
    async function fetchShipments() {
      try {
        const res = await fetch("/api/shipments");
        if (res.ok) {
          const data = await res.json();
          setShipments(data);
        }
      } catch {
        // Silently fail — shipments will remain empty
      } finally {
        setLoading(false);
      }
    }
    fetchShipments();
  }, []);

  const filtered = shipments
    .filter((s) => {
      const matchesSearch =
        search === "" ||
        s.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
        s.productDescription.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "ALL" || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortField === "date") {
        const da = new Date(a.createdAt).getTime();
        const db = new Date(b.createdAt).getTime();
        return sortAsc ? da - db : db - da;
      }
      return sortAsc
        ? a.totalLandedCost - b.totalLandedCost
        : b.totalLandedCost - a.totalLandedCost;
    });

  function toggleSort(field: "date" | "cost") {
    if (sortField === field) setSortAsc(!sortAsc);
    else {
      setSortField(field);
      setSortAsc(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {/* Search and filters skeleton */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="w-full h-10 rounded-xl bg-[var(--secondary)] border border-[var(--border)] animate-pulse" />
          </div>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="w-16 h-8 rounded-lg bg-[var(--secondary)] animate-pulse"
              />
            ))}
          </div>
        </div>

        {/* Table skeleton */}
        <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
          <div className="hidden sm:grid grid-cols-[1fr_120px_120px_100px_40px] gap-4 px-5 py-3 border-b border-[var(--border)] bg-[var(--secondary)]/50">
            <div className="h-3 w-20 rounded bg-[var(--border)] animate-pulse" />
            <div className="h-3 w-12 rounded bg-[var(--border)] animate-pulse" />
            <div className="h-3 w-12 rounded bg-[var(--border)] animate-pulse" />
            <div className="h-3 w-14 rounded bg-[var(--border)] animate-pulse" />
            <span />
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_120px_120px_100px_40px] gap-4 px-5 py-4 border-b border-[var(--border)] last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[var(--secondary)] animate-pulse" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-3/4 rounded bg-[var(--secondary)] animate-pulse" />
                  <div className="h-2.5 w-1/3 rounded bg-[var(--secondary)] animate-pulse" />
                </div>
              </div>
              <div className="h-3 w-16 rounded bg-[var(--secondary)] animate-pulse self-center" />
              <div className="h-3 w-16 rounded bg-[var(--secondary)] animate-pulse self-center" />
              <div className="h-6 w-16 rounded-full bg-[var(--secondary)] animate-pulse self-center" />
              <span />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 py-2">
          <Loader2 className="w-4 h-4 text-caygo-blue animate-spin" />
          <p className="text-xs text-[var(--muted-foreground)]">
            Loading shipments...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tracking number or product..."
            className="w-full h-10 rounded-xl bg-[var(--secondary)] border border-[var(--border)] pl-10 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <Filter className="w-4 h-4 text-[var(--muted-foreground)] shrink-0" />
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all",
                statusFilter === f.value
                  ? "bg-caygo-blue text-white"
                  : "bg-[var(--secondary)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:grid grid-cols-[1fr_120px_120px_100px_40px] gap-4 px-5 py-3 border-b border-[var(--border)] bg-[var(--secondary)]/50">
          <span className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
            Shipment
          </span>
          <button
            onClick={() => toggleSort("date")}
            className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider flex items-center gap-1"
          >
            Date <ArrowUpDown className="w-3 h-3" />
          </button>
          <button
            onClick={() => toggleSort("cost")}
            className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider flex items-center gap-1"
          >
            Cost <ArrowUpDown className="w-3 h-3" />
          </button>
          <span className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
            Status
          </span>
          <span />
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <Package className="w-10 h-10 text-[var(--muted-foreground)] mx-auto mb-3" />
            <p className="text-sm text-[var(--muted-foreground)]">
              No shipments found
            </p>
          </div>
        ) : (
          filtered.map((shipment, i) => (
            <motion.div
              key={shipment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/shipments/${shipment.id}`}
                className="grid grid-cols-1 sm:grid-cols-[1fr_120px_120px_100px_40px] gap-2 sm:gap-4 px-5 py-4 border-b border-[var(--border)] last:border-0 hover:bg-[var(--secondary)]/50 transition-colors group"
              >
                {/* Shipment info */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--secondary)] flex items-center justify-center shrink-0">
                    <Package className="w-4 h-4 text-[var(--muted-foreground)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--foreground)] truncate">
                      {shipment.productDescription}
                    </p>
                    <p className="text-xs text-caygo-blue font-mono">
                      {shipment.trackingNumber}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div className="text-sm text-[var(--muted-foreground)] flex items-center">
                  {new Date(shipment.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </div>

                {/* Cost */}
                <div className="text-sm font-semibold text-[var(--foreground)] flex items-center tabular-nums">
                  ${shipment.totalLandedCost.toLocaleString()}
                </div>

                {/* Status */}
                <div className="flex items-center">
                  <ShipmentStatusBadge status={shipment.status} />
                </div>

                {/* Arrow */}
                <div className="hidden sm:flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-[var(--muted-foreground)] group-hover:text-caygo-blue transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))
        )}
      </div>

      <p className="text-xs text-[var(--muted-foreground)] text-center">
        {filtered.length} of {shipments.length} shipments
      </p>
    </div>
  );
}
