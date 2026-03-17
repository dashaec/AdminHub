import type { Metadata } from "next";
import { Poppins, Lato } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import { Toaster } from "sonner";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato-loaded",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Caygo - Trade Smarter Across The Bahamas",
    template: "%s | Caygo",
  },
  description:
    "The first unified commerce and logistics platform for The Bahamas. Calculate landed costs, consolidate shipments, and track cargo across every island.",
  keywords: [
    "Bahamas",
    "shipping",
    "import",
    "customs duty",
    "landed cost",
    "logistics",
    "Caribbean",
    "consolidation",
    "trade",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${lato.variable} antialiased`}
        suppressHydrationWarning
      >
        <SessionProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                borderRadius: "var(--radius-caygo-sm)",
                fontFamily: "var(--font-lato)",
              },
            }}
          />
        </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
