"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const routeNames: Record<string, string> = {
  dashboard: "Dashboard",
  "trade-engine": "Trade Engine",
  shipments: "Shipments",
  settings: "Settings",
  results: "Results",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) return null;

  return (
    <nav className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)]">
      <Link
        href="/dashboard"
        className="hover:text-[var(--foreground)] transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
      </Link>
      {segments.map((segment, i) => {
        const href = "/" + segments.slice(0, i + 1).join("/");
        const isLast = i === segments.length - 1;
        const name = routeNames[segment] ?? segment;

        return (
          <div key={segment} className="flex items-center gap-1.5">
            <ChevronRight className="w-3 h-3" />
            {isLast ? (
              <span className={cn("text-[var(--foreground)] font-medium")}>
                {name}
              </span>
            ) : (
              <Link
                href={href}
                className="hover:text-[var(--foreground)] transition-colors"
              >
                {name}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
