"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl rounded-[2rem] bg-gradient-to-br from-ocean-deep via-ocean-mid to-caygo-blue p-12 sm:p-16 text-center relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-white/5" />
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-[family-name:var(--font-poppins)]">
            Start Saving on Every Import
          </h2>
          <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
            Join Bahamian businesses already cutting their import costs.
            Free to try, no credit card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-semibold text-ocean-deep shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
            >
              Create Free Account
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/50">
            Trusted by retailers, restaurants, and builders across The Bahamas
          </p>
        </div>
      </motion.div>
    </section>
  );
}
