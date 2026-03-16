import { Ship } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-caygo-blue/10 flex items-center justify-center">
              <Ship className="w-4 h-4 text-caygo-blue" />
            </div>
            <span className="text-lg font-bold font-[family-name:var(--font-poppins)] text-[var(--foreground)]">
              Caygo
            </span>
          </div>
          <p className="text-sm text-[var(--muted-foreground)]">
            Made with purpose in The Bahamas.
            &copy; {new Date().getFullYear()} Caygo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
