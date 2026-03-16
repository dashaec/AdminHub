"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, X, Loader2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HSCodeEntry } from "@/types/trade";

interface HSCodeSearchProps {
  value: string;
  selectedCode: HSCodeEntry | null;
  onSelect: (code: HSCodeEntry) => void;
  onClear: () => void;
}

export function HSCodeSearch({
  value,
  selectedCode,
  onSelect,
  onClear,
}: HSCodeSearchProps) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<HSCodeEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/trade/hs-lookup?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data);
      setHighlightIndex(-1);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  function handleInput(val: string) {
    setQuery(val);
    setOpen(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(val), 250);
  }

  function handleSelect(code: HSCodeEntry) {
    onSelect(code);
    setQuery(code.code + " — " + code.description);
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && highlightIndex >= 0) {
      e.preventDefault();
      handleSelect(results[highlightIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  // If selected, show selected state
  if (selectedCode) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 rounded-xl bg-caygo-blue/5 border-2 border-caygo-blue/30 px-4 py-3"
      >
        <div className="w-9 h-9 rounded-lg bg-caygo-blue/10 flex items-center justify-center shrink-0">
          <Package className="w-4 h-4 text-caygo-blue" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-caygo-blue">
            {selectedCode.code}
          </p>
          <p className="text-xs text-[var(--muted-foreground)] truncate">
            {selectedCode.description}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs font-medium text-[var(--foreground)]">
            {selectedCode.isExempt
              ? "Exempt"
              : `${(selectedCode.dutyRate * 100).toFixed(0)}% duty`}
          </p>
          {selectedCode.exciseRate > 0 && (
            <p className="text-xs text-caygo-orange">
              +${selectedCode.exciseRate} excise
            </p>
          )}
        </div>
        <button
          onClick={() => {
            onClear();
            setQuery("");
          }}
          className="w-7 h-7 rounded-lg hover:bg-caygo-red/10 flex items-center justify-center text-[var(--muted-foreground)] hover:text-caygo-red transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => handleInput(e.target.value)}
          onFocus={() => query.length >= 2 && setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search HS codes... (e.g. 'television', '8528', 'chicken')"
          className="w-full h-11 rounded-xl bg-[var(--secondary)] border border-[var(--border)] pl-10 pr-10 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:ring-2 focus:ring-caygo-blue/30 transition-all"
        />
        {loading && (
          <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-caygo-blue animate-spin" />
        )}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-13 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-[var(--shadow-caygo-lg)] overflow-hidden z-50 max-h-72 overflow-y-auto"
          >
            {results.map((code, i) => (
              <button
                key={code.code}
                onClick={() => handleSelect(code)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                  i === highlightIndex
                    ? "bg-caygo-blue/10"
                    : "hover:bg-[var(--secondary)]",
                  i < results.length - 1 &&
                    "border-b border-[var(--border)]"
                )}
              >
                <div className="w-8 h-8 rounded-lg bg-[var(--secondary)] flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4 text-[var(--muted-foreground)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--foreground)]">
                    <span className="text-caygo-blue font-mono">
                      {code.code}
                    </span>{" "}
                    — {code.description}
                  </p>
                </div>
                <div className="text-right shrink-0 flex items-center gap-2">
                  <span
                    className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      code.isExempt
                        ? "bg-caygo-green/10 text-caygo-green"
                        : code.dutyRate >= 0.25
                          ? "bg-caygo-red/10 text-caygo-red"
                          : "bg-caygo-orange/10 text-caygo-orange"
                    )}
                  >
                    {code.isExempt
                      ? "Exempt"
                      : `${(code.dutyRate * 100).toFixed(0)}%`}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
                </div>
              </button>
            ))}
          </motion.div>
        )}

        {open && query.length >= 2 && results.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute left-0 right-0 top-13 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-lg p-6 text-center z-50"
          >
            <Package className="w-8 h-8 text-[var(--muted-foreground)] mx-auto mb-2" />
            <p className="text-sm text-[var(--muted-foreground)]">
              No HS codes found for &ldquo;{query}&rdquo;
            </p>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">
              Try searching by product name or code number
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
