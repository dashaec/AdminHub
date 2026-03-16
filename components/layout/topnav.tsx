"use client";

import { Search, Menu } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { NotificationDropdown } from "./notification-dropdown";
import { ProfileDropdown } from "./profile-dropdown";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { motion } from "framer-motion";

interface TopnavProps {
  onMenuClick: () => void;
  pageTitle?: string;
}

export function Topnav({ onMenuClick, pageTitle }: TopnavProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 bg-[var(--card)]/80 backdrop-blur-xl border-b border-[var(--border)]">
      <div className="flex items-center justify-between h-full px-4 sm:px-6 gap-4">
        {/* Left: Menu button + Page title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-[var(--secondary)] transition-all text-[var(--muted-foreground)] hover:text-[var(--foreground)] md:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          {pageTitle && (
            <motion.h1
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg font-semibold text-[var(--foreground)] font-[family-name:var(--font-poppins)] hidden sm:block"
            >
              {pageTitle}
            </motion.h1>
          )}
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-md mx-auto">
          <div
            className={cn(
              "flex items-center h-10 rounded-xl transition-all duration-200",
              "bg-[var(--secondary)]",
              searchFocused && "ring-2 ring-caygo-blue/30 bg-[var(--card)] shadow-sm"
            )}
          >
            <Search className="w-4 h-4 text-[var(--muted-foreground)] ml-3 shrink-0" />
            <input
              type="text"
              placeholder="Search shipments, HS codes..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="flex-1 h-full bg-transparent border-none outline-none text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] px-3"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NotificationDropdown />
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
}
