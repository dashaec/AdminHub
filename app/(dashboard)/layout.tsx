"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topnav } from "@/components/layout/topnav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarCollapsed(true);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div
        className={cn(
          "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          "min-h-screen",
          isMobile
            ? "ml-0"
            : sidebarCollapsed
              ? "ml-[72px]"
              : "ml-[260px]"
        )}
      >
        <Topnav
          onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <main className="p-4 sm:p-6 pb-24 md:pb-6 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
