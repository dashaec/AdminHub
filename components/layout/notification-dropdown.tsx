"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Ship, Users, CloudLightning, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_NOTIFICATIONS } from "@/lib/data/demo-notifications";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "shipment" | "consolidation" | "weather" | "system";
  time: string;
  read: boolean;
}

/** Map demo notification timestamps to human-friendly relative times */
function formatRelativeTime(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  return then.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Convert centralized demo notifications into the shape this component expects */
const notifications: NotificationItem[] = DEMO_NOTIFICATIONS.map((n) => ({
  id: n.id,
  title: n.title,
  message: n.message,
  type: n.type,
  time: formatRelativeTime(n.timestamp),
  read: n.read,
}));

const typeConfig = {
  shipment: { icon: Ship, color: "text-caygo-blue bg-caygo-blue/10" },
  consolidation: { icon: Users, color: "text-emerald-500 bg-emerald-500/10" },
  weather: { icon: CloudLightning, color: "text-caygo-orange bg-caygo-orange/10" },
  system: { icon: Bell, color: "text-[var(--muted-foreground)] bg-[var(--secondary)]" },
};

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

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
        className={cn(
          "relative w-9 h-9 rounded-xl flex items-center justify-center",
          "bg-[var(--secondary)] hover:bg-[var(--border)] transition-all",
          "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
        )}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-caygo-red text-white text-[10px] font-bold flex items-center justify-center border-2 border-[var(--card)]"
          >
            {unreadCount}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-12 w-80 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-[var(--shadow-caygo-lg)] overflow-hidden z-50"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="font-semibold text-sm text-[var(--foreground)] font-[family-name:var(--font-poppins)]">
                Notifications
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-[var(--secondary)] text-[var(--muted-foreground)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.map((notif, i) => {
                const config = typeConfig[notif.type];
                const Icon = config.icon;
                return (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={cn(
                      "flex gap-3 px-4 py-3 hover:bg-[var(--secondary)] transition-colors cursor-pointer",
                      !notif.read && "bg-caygo-blue/5"
                    )}
                  >
                    <div
                      className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                        config.color
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-[var(--foreground)] truncate">
                          {notif.title}
                        </p>
                        {!notif.read && (
                          <span className="w-2 h-2 rounded-full bg-caygo-blue shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[var(--muted-foreground)] truncate mt-0.5">
                        {notif.message}
                      </p>
                      <p className="text-xs text-[var(--muted-foreground)]/60 mt-1">
                        {notif.time}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="px-4 py-3 border-t border-[var(--border)]">
              <button className="text-xs text-caygo-blue font-medium hover:underline w-full text-center">
                View all notifications
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
