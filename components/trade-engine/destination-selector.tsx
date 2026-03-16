"use client";

import { motion } from "framer-motion";
import { MapPin, Check, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { BAHAMAS_ISLANDS } from "@/config/islands";

interface DestinationSelectorProps {
  selected: string;
  onSelect: (islandId: string) => void;
}

export function DestinationSelector({
  selected,
  onSelect,
}: DestinationSelectorProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-[var(--foreground)]">
        Destination Island
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {BAHAMAS_ISLANDS.map((island, i) => {
          const isSelected = selected === island.id;
          return (
            <motion.button
              key={island.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => onSelect(island.id)}
              className={cn(
                "relative rounded-xl p-3 text-left transition-all group",
                isSelected
                  ? "bg-caygo-blue/10 border-2 border-caygo-blue ring-2 ring-caygo-blue/20"
                  : "bg-[var(--secondary)] border-2 border-transparent hover:border-caygo-blue/30"
              )}
            >
              {/* Selection indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-caygo-blue flex items-center justify-center"
                >
                  <Check className="w-3 h-3 text-white" />
                </motion.div>
              )}

              {/* Island visual */}
              <div
                className={cn(
                  "w-full h-10 rounded-lg mb-2 flex items-center justify-center transition-all",
                  "bg-gradient-to-br",
                  isSelected
                    ? "from-caygo-blue/20 to-ocean-mid/20"
                    : "from-ocean-surface/10 to-ocean-sky/10 group-hover:from-caygo-blue/10 group-hover:to-ocean-mid/10"
                )}
              >
                <MapPin
                  className={cn(
                    "w-4 h-4 transition-colors",
                    isSelected
                      ? "text-caygo-blue"
                      : "text-[var(--muted-foreground)] group-hover:text-caygo-blue/60"
                  )}
                />
              </div>

              <p
                className={cn(
                  "text-xs font-semibold transition-colors truncate",
                  isSelected ? "text-caygo-blue" : "text-[var(--foreground)]"
                )}
              >
                {island.name.split("(")[0].trim()}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <Users className="w-2.5 h-2.5 text-[var(--muted-foreground)]" />
                <p className="text-[10px] text-[var(--muted-foreground)]">
                  {island.population.toLocaleString()}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
