"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronDown, Anchor, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface OriginCountry {
  code: string;
  name: string;
  flag: string;
  ports: { id: string; name: string }[];
}

const ORIGIN_COUNTRIES: OriginCountry[] = [
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    ports: [
      { id: "MIAMI", name: "PortMiami" },
      { id: "FT_LAUDERDALE", name: "Port Everglades" },
      { id: "JACKSONVILLE", name: "JAXPORT" },
      { id: "HOUSTON", name: "Port Houston" },
    ],
  },
  {
    code: "CN",
    name: "China",
    flag: "🇨🇳",
    ports: [
      { id: "SHANGHAI", name: "Port of Shanghai" },
      { id: "SHENZHEN", name: "Port of Shenzhen" },
    ],
  },
  {
    code: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    ports: [{ id: "FELIXSTOWE", name: "Port of Felixstowe" }],
  },
  {
    code: "CA",
    name: "Canada",
    flag: "🇨🇦",
    ports: [{ id: "MONTREAL", name: "Port of Montreal" }],
  },
  {
    code: "JM",
    name: "Jamaica",
    flag: "🇯🇲",
    ports: [{ id: "KINGSTON", name: "Port of Kingston" }],
  },
  {
    code: "TT",
    name: "Trinidad & Tobago",
    flag: "🇹🇹",
    ports: [{ id: "PORT_OF_SPAIN", name: "Port of Spain" }],
  },
];

interface OriginSelectorProps {
  selectedCountry: string;
  selectedPort: string;
  onCountryChange: (code: string) => void;
  onPortChange: (portId: string) => void;
}

export function OriginSelector({
  selectedCountry,
  selectedPort,
  onCountryChange,
  onPortChange,
}: OriginSelectorProps) {
  const [countryOpen, setCountryOpen] = useState(false);
  const country = ORIGIN_COUNTRIES.find((c) => c.code === selectedCountry);

  return (
    <div className="space-y-3">
      {/* Country selector */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-[var(--foreground)]">
          Origin Country
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setCountryOpen(!countryOpen)}
            className={cn(
              "w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] px-4 text-sm text-left flex items-center gap-3 transition-all",
              "hover:border-caygo-blue/30 focus:ring-2 focus:ring-caygo-blue/30 outline-none",
              countryOpen && "ring-2 ring-caygo-blue/30"
            )}
          >
            {country ? (
              <>
                <span className="text-lg">{country.flag}</span>
                <span className="text-[var(--foreground)] font-medium">
                  {country.name}
                </span>
              </>
            ) : (
              <>
                <Globe className="w-4 h-4 text-[var(--muted-foreground)]" />
                <span className="text-[var(--muted-foreground)]">
                  Select origin country
                </span>
              </>
            )}
            <ChevronDown
              className={cn(
                "w-4 h-4 text-[var(--muted-foreground)] ml-auto transition-transform",
                countryOpen && "rotate-180"
              )}
            />
          </button>

          <AnimatePresence>
            {countryOpen && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 right-0 top-13 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-[var(--shadow-caygo-lg)] overflow-hidden z-40"
              >
                {ORIGIN_COUNTRIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      onCountryChange(c.code);
                      // Auto-select first port
                      if (c.ports.length === 1) {
                        onPortChange(c.ports[0].id);
                      } else {
                        onPortChange("");
                      }
                      setCountryOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors",
                      selectedCountry === c.code
                        ? "bg-caygo-blue/10 text-caygo-blue"
                        : "hover:bg-[var(--secondary)] text-[var(--foreground)]"
                    )}
                  >
                    <span className="text-lg">{c.flag}</span>
                    <span className="font-medium">{c.name}</span>
                    <span className="text-xs text-[var(--muted-foreground)] ml-auto">
                      {c.ports.length} port{c.ports.length > 1 ? "s" : ""}
                    </span>
                    {selectedCountry === c.code && (
                      <Check className="w-4 h-4 text-caygo-blue" />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Port selector — only show if country has multiple ports */}
      <AnimatePresence>
        {country && country.ports.length > 1 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-1.5 overflow-hidden"
          >
            <label className="text-sm font-medium text-[var(--foreground)]">
              Port of Origin
            </label>
            <div className="grid grid-cols-2 gap-2">
              {country.ports.map((port) => (
                <button
                  key={port.id}
                  type="button"
                  onClick={() => onPortChange(port.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all text-left",
                    selectedPort === port.id
                      ? "bg-caygo-blue/10 text-caygo-blue border-2 border-caygo-blue ring-1 ring-caygo-blue/20"
                      : "bg-[var(--secondary)] text-[var(--foreground)] border-2 border-transparent hover:border-[var(--border)]"
                  )}
                >
                  <Anchor className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{port.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
