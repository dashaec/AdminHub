"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Building2,
  MapPin,
  Bell,
  Palette,
  Shield,
  Save,
  Check,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { useSession } from "next-auth/react";
import { BAHAMAS_ISLANDS } from "@/config/islands";

const TABS = [
  { id: "business", label: "Business", icon: Building2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "account", label: "Account", icon: Shield },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function SettingsPage() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState<TabId>("business");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)] flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--secondary)] flex items-center justify-center">
              <Settings className="w-5 h-5 text-[var(--muted-foreground)]" />
            </div>
            Settings
          </motion.h1>
          <Breadcrumbs />
        </div>
        <button
          onClick={handleSave}
          className={cn(
            "flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all",
            saved
              ? "bg-caygo-green text-white"
              : "bg-caygo-blue text-white hover:bg-caygo-blue/90"
          )}
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" />
              Saved
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Changes
            </>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        {/* Sidebar tabs */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all",
                activeTab === tab.id
                  ? "bg-caygo-blue/10 text-caygo-blue"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-6"
        >
          {activeTab === "business" && (
            <>
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                  Business Profile
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  Manage your business information
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Business Name
                  </label>
                  <input
                    defaultValue="Island Goods Ltd."
                    className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Business Type
                  </label>
                  <select className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all">
                    <option>Retailer</option>
                    <option>Wholesaler</option>
                    <option>Restaurant / Bar</option>
                    <option>Hotel / Resort</option>
                    <option>Construction</option>
                    <option>Manufacturer</option>
                    <option>Service Provider</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    TIN (Tax Identification Number)
                  </label>
                  <input
                    defaultValue="100-123-456"
                    className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Primary Island
                  </label>
                  <select className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all">
                    {BAHAMAS_ISLANDS.map((island) => (
                      <option key={island.id} value={island.id}>
                        {island.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[var(--foreground)]">
                  Business Address
                </label>
                <textarea
                  defaultValue="Bay Street, Nassau, New Providence, Bahamas"
                  rows={3}
                  className="w-full rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 py-3 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all resize-none"
                />
              </div>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                  Notification Preferences
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  Control which notifications you receive
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: "Shipment Updates",
                    desc: "Status changes, customs clearance, delivery confirmations",
                    defaultOn: true,
                  },
                  {
                    label: "Consolidation Opportunities",
                    desc: "New pools matching your routes, almost-full alerts",
                    defaultOn: true,
                  },
                  {
                    label: "Weather Advisories",
                    desc: "Tropical storms, port closures, route disruptions",
                    defaultOn: true,
                  },
                  {
                    label: "Price Alerts",
                    desc: "Duty rate changes, shipping rate updates",
                    defaultOn: false,
                  },
                  {
                    label: "Weekly Digest",
                    desc: "Summary of your shipments and savings",
                    defaultOn: true,
                  },
                ].map((pref) => (
                  <label
                    key={pref.label}
                    className="flex items-start justify-between gap-4 p-4 rounded-xl hover:bg-[var(--secondary)] transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)]">
                        {pref.label}
                      </p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                        {pref.desc}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={pref.defaultOn}
                      className="mt-0.5 w-5 h-5 rounded border-[var(--border)] text-caygo-blue focus:ring-caygo-blue/30"
                    />
                  </label>
                ))}
              </div>
            </>
          )}

          {activeTab === "appearance" && (
            <>
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                  Appearance
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  Customize how Caygo looks
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Theme
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Light", "Dark", "System"].map((theme) => (
                      <button
                        key={theme}
                        className={cn(
                          "rounded-xl p-4 text-center text-sm font-medium transition-all border-2",
                          theme === "Light"
                            ? "border-caygo-blue bg-caygo-blue/5 text-caygo-blue"
                            : "border-transparent bg-[var(--secondary)] text-[var(--foreground)] hover:border-[var(--border)]"
                        )}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Currency Display
                  </label>
                  <select className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all">
                    <option>BSD (Bahamian Dollar)</option>
                    <option>USD (US Dollar)</option>
                  </select>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    BSD is pegged 1:1 to USD
                  </p>
                </div>
              </div>
            </>
          )}

          {activeTab === "account" && (
            <>
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                  Account
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  Manage your account details
                </p>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-[var(--secondary)]">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-caygo-blue to-ocean-mid flex items-center justify-center">
                  <User className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-base font-semibold text-[var(--foreground)]">
                    {session?.user?.name ?? "Demo User"}
                  </p>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    {session?.user?.email ?? "demo@caygo.bs"}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Full Name
                  </label>
                  <input
                    defaultValue={session?.user?.name ?? "Demo User"}
                    className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[var(--foreground)]">
                    Email
                  </label>
                  <input
                    defaultValue={session?.user?.email ?? "demo@caygo.bs"}
                    className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)]">
                <button className="text-sm text-caygo-red hover:underline">
                  Delete Account
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
