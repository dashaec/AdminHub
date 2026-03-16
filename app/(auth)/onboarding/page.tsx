"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  MapPin,
  Package,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BAHAMAS_ISLANDS } from "@/config/islands";

const STEPS = [
  { id: 1, label: "Business", icon: Building2 },
  { id: 2, label: "Location", icon: MapPin },
  { id: 3, label: "Imports", icon: Package },
];

const BUSINESS_TYPES = [
  { value: "RETAILER", label: "Retailer", emoji: "🏪" },
  { value: "WHOLESALER", label: "Wholesaler", emoji: "📦" },
  { value: "RESTAURANT", label: "Restaurant / Bar", emoji: "🍽️" },
  { value: "HOTEL", label: "Hotel / Resort", emoji: "🏨" },
  { value: "CONSTRUCTION", label: "Construction", emoji: "🏗️" },
  { value: "MANUFACTURER", label: "Manufacturer", emoji: "🏭" },
  { value: "SERVICE_PROVIDER", label: "Service Provider", emoji: "💼" },
  { value: "OTHER", label: "Other", emoji: "📋" },
];

const IMPORT_CATEGORIES = [
  "Electronics & Appliances",
  "Food & Beverages",
  "Building Materials",
  "Clothing & Textiles",
  "Furniture",
  "Restaurant Supplies",
  "Hotel Supplies",
  "Auto Parts & Vehicles",
  "Pharmaceuticals",
  "Office Equipment",
  "Cleaning Products",
  "Beauty & Personal Care",
];

const FREQUENCIES = [
  { value: "WEEKLY", label: "Weekly" },
  { value: "BIWEEKLY", label: "Every 2 weeks" },
  { value: "MONTHLY", label: "Monthly" },
  { value: "QUARTERLY", label: "Quarterly" },
  { value: "OCCASIONALLY", label: "Occasionally" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form state
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [selectedIsland, setSelectedIsland] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [frequency, setFrequency] = useState("MONTHLY");

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  const [error, setError] = useState("");

  async function handleComplete() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/user/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          businessType,
          island: selectedIsland,
          importFrequency: frequency,
          primaryGoods: selectedCategories,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        // Show error but don't block — user can still proceed
        setError(data.error || "Failed to save onboarding data.");
      }
    } catch {
      // Network error — don't block the user
      console.warn("Onboarding save failed, continuing to dashboard.");
    }

    router.push("/dashboard");
    router.refresh();
  }

  const canProceed =
    (step === 1 && businessName && businessType) ||
    (step === 2 && selectedIsland) ||
    (step === 3 && selectedCategories.length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-lg mx-auto"
    >
      {/* Progress steps */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <div
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold transition-all",
                step > s.id
                  ? "bg-caygo-blue text-white"
                  : step === s.id
                    ? "bg-caygo-blue/10 text-caygo-blue border-2 border-caygo-blue"
                    : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
              )}
            >
              {step > s.id ? (
                <Check className="w-4 h-4" />
              ) : (
                <s.icon className="w-4 h-4" />
              )}
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "w-8 h-0.5 rounded-full transition-colors",
                  step > s.id ? "bg-caygo-blue" : "bg-[var(--border)]"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Business Info */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-6">
              <h1 className="text-xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                Tell us about your business
              </h1>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                This helps us personalize your trade calculations
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[var(--foreground)]">
                  Business Name
                </label>
                <input
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Island Goods Ltd."
                  className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[var(--foreground)]">
                  Business Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BUSINESS_TYPES.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setBusinessType(type.value)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all text-left",
                        businessType === type.value
                          ? "bg-caygo-blue/10 text-caygo-blue border-2 border-caygo-blue ring-2 ring-caygo-blue/20"
                          : "bg-[var(--secondary)] text-[var(--foreground)] border-2 border-transparent hover:border-[var(--border)]"
                      )}
                    >
                      <span>{type.emoji}</span>
                      <span>{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Location (Island Picker) */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-6">
              <h1 className="text-xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                Where are you located?
              </h1>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Select your primary island
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {BAHAMAS_ISLANDS.map((island) => (
                <button
                  key={island.id}
                  type="button"
                  onClick={() => setSelectedIsland(island.id)}
                  className={cn(
                    "relative rounded-2xl p-4 text-left transition-all overflow-hidden group",
                    selectedIsland === island.id
                      ? "bg-caygo-blue/10 border-2 border-caygo-blue ring-2 ring-caygo-blue/20"
                      : "bg-[var(--secondary)] border-2 border-transparent hover:border-caygo-blue/30"
                  )}
                >
                  {/* Selection check */}
                  {selectedIsland === island.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-caygo-blue flex items-center justify-center"
                    >
                      <Check className="w-3.5 h-3.5 text-white" />
                    </motion.div>
                  )}

                  {/* Island gradient placeholder */}
                  <div
                    className={cn(
                      "w-full h-16 rounded-xl mb-3 flex items-center justify-center transition-all",
                      "bg-gradient-to-br from-ocean-surface/20 to-ocean-sky/20",
                      selectedIsland === island.id && "from-caygo-blue/20 to-ocean-sky/30",
                      "group-hover:scale-[1.02]"
                    )}
                  >
                    <MapPin
                      className={cn(
                        "w-6 h-6 transition-colors",
                        selectedIsland === island.id
                          ? "text-caygo-blue"
                          : "text-ocean-surface/50"
                      )}
                    />
                  </div>

                  <p
                    className={cn(
                      "text-sm font-semibold transition-colors",
                      selectedIsland === island.id
                        ? "text-caygo-blue"
                        : "text-[var(--foreground)]"
                    )}
                  >
                    {island.name}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5 line-clamp-1">
                    Pop. {island.population.toLocaleString()}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Import Preferences */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-6">
              <h1 className="text-xl font-bold text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                What do you import?
              </h1>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Select all categories that apply
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {IMPORT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-all",
                      selectedCategories.includes(cat)
                        ? "bg-caygo-blue text-white shadow-sm"
                        : "bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--border)]"
                    )}
                  >
                    {selectedCategories.includes(cat) && (
                      <Check className="w-3 h-3 inline mr-1.5" />
                    )}
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[var(--foreground)]">
                  How often do you import?
                </label>
                <div className="flex flex-wrap gap-2">
                  {FREQUENCIES.map((f) => (
                    <button
                      key={f.value}
                      type="button"
                      onClick={() => setFrequency(f.value)}
                      className={cn(
                        "rounded-xl px-4 py-2 text-sm font-medium transition-all",
                        frequency === f.value
                          ? "bg-caygo-blue/10 text-caygo-blue border-2 border-caygo-blue"
                          : "bg-[var(--secondary)] text-[var(--foreground)] border-2 border-transparent hover:border-[var(--border)]"
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 rounded-xl bg-caygo-red/10 border border-caygo-red/20 px-4 py-3 text-sm text-caygo-red"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </motion.div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--border)]">
        {step > 1 ? (
          <button
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        ) : (
          <button
            onClick={() => router.push("/dashboard")}
            className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            Skip for now
          </button>
        )}

        <button
          onClick={() => {
            if (step < 3) setStep(step + 1);
            else handleComplete();
          }}
          disabled={!canProceed || loading}
          className={cn(
            "flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all",
            "bg-caygo-blue text-white hover:bg-caygo-blue/90 active:scale-[0.98]",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : step < 3 ? (
            <>
              Continue
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              Complete Setup
              <Check className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
