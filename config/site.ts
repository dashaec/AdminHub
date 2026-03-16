export const siteConfig = {
  name: "Caygo",
  tagline: "Trade Smarter Across The Bahamas",
  description:
    "The first unified commerce and logistics platform for The Bahamas. Calculate landed costs, consolidate shipments, and track cargo across every island.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/images/og-image.png",
  links: {
    github: "https://github.com/caygo",
  },
} as const;
