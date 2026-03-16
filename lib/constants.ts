export const SITE_NAME = "Caygo";
export const SITE_DESCRIPTION =
  "Trade Smarter Across The Bahamas. Calculate landed costs, consolidate shipments, and track cargo across every island.";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

/** Bahamas VAT rate (effective January 2024) */
export const BAHAMAS_VAT_RATE = 0.10;

/** Environmental levy rate */
export const ENVIRONMENTAL_LEVY_RATE = 0.01;

/** Marine insurance rate */
export const INSURANCE_RATE = 0.015;

/** Customs processing fee tiers */
export const PROCESSING_FEE_TIERS = [
  { maxValue: 250, fee: 10 },
  { maxValue: 5000, fee: 25 },
  { maxValue: Infinity, fee: 50 },
] as const;

/** Sidebar navigation items */
export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard" as const,
  },
  {
    label: "Trade Engine",
    href: "/trade-engine",
    icon: "Calculator" as const,
    badge: "Star",
  },
  {
    label: "Shipments",
    href: "/shipments",
    icon: "Ship" as const,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "Settings" as const,
  },
] as const;
