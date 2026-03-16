"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Settings, LogOut, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function ProfileDropdown() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const userName = session?.user?.name ?? "Demo User";
  const userEmail = session?.user?.email ?? "demo@caygo.bs";

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl hover:bg-[var(--secondary)] transition-all p-1.5 pr-3"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-caygo-blue to-ocean-mid flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <span className="text-sm font-medium text-[var(--foreground)] hidden sm:block">
          {userName}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-12 w-56 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-[var(--shadow-caygo-lg)] overflow-hidden z-50"
          >
            {/* User info */}
            <div className="px-4 py-3 border-b border-[var(--border)]">
              <p className="text-sm font-medium text-[var(--foreground)]">
                {userName}
              </p>
              <p className="text-xs text-[var(--muted-foreground)]">
                {userEmail}
              </p>
            </div>

            {/* Menu items */}
            <div className="py-1">
              {[
                {
                  icon: Building2,
                  label: "Business Profile",
                  href: "/settings",
                },
                {
                  icon: Settings,
                  label: "Settings",
                  href: "/settings",
                },
              ].map((menuItem) => (
                <Link
                  key={menuItem.label}
                  href={menuItem.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors"
                >
                  <menuItem.icon className="w-4 h-4 text-[var(--muted-foreground)]" />
                  {menuItem.label}
                </Link>
              ))}
            </div>

            {/* Sign out */}
            <div className="border-t border-[var(--border)] py-1">
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-caygo-red hover:bg-caygo-red/10 transition-colors w-full"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
