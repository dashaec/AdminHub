"use client";

import { motion } from "framer-motion";
import { ArrowRight, Ship, Calculator, TrendingDown } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-ocean-deep via-ocean-mid to-ocean-surface">
      {/* Animated wave background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <motion.path
            initial={{ d: "M0,256L48,250.7C96,245,192,235,288,213.3C384,192,480,160,576,170.7C672,181,768,235,864,234.7C960,235,1056,181,1152,154.7C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" }}
            animate={{
              d: [
                "M0,256L48,250.7C96,245,192,235,288,213.3C384,192,480,160,576,170.7C672,181,768,235,864,234.7C960,235,1056,181,1152,154.7C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,218.7C672,213,768,171,864,160C960,149,1056,171,1152,186.7C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,256L48,250.7C96,245,192,235,288,213.3C384,192,480,160,576,170.7C672,181,768,235,864,234.7C960,235,1056,181,1152,154.7C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            fill="var(--background)"
            fillOpacity="0.1"
          />
        </svg>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/10"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-32 sm:pt-32 lg:px-8">
        {/* Nav */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Ship className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white font-[family-name:var(--font-poppins)]">
              Caygo
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-white/80 hover:text-white transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-white/10 backdrop-blur-sm px-5 py-2 text-white font-medium hover:bg-white/20 transition-all border border-white/20"
            >
              Get Started
            </Link>
          </div>
        </motion.nav>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 mb-8 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-white/80">
                  Built for Bahamian businesses
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight font-[family-name:var(--font-poppins)] tracking-tight"
            >
              Trade Smarter
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-sky to-caygo-orange">
                Across The Bahamas
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed"
            >
              Know your exact landed cost before you order. Find businesses to
              share container space and cut shipping costs by up to 52%.
              Track every shipment from Miami to your island.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-caygo-blue px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-caygo-blue/25 hover:shadow-xl hover:shadow-caygo-blue/30 transition-all hover:scale-[1.02]"
              >
                Start Saving Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 transition-all"
              >
                See How It Works
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-16 grid grid-cols-3 gap-8"
            >
              {[
                { value: "52%", label: "Avg. Savings" },
                { value: "700+", label: "Islands Served" },
                { value: "3 sec", label: "Cost Calculation" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white font-[family-name:var(--font-poppins)]">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating cards */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
              {/* Main card */}
              <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-caygo-blue/20 flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-caygo-blue" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">
                      Landed Cost Calculator
                    </h3>
                    <p className="text-white/50 text-sm">
                      Miami to Exuma
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Product Cost (FOB)", value: "$25,000.00" },
                    { label: "Shipping + Insurance", value: "$2,557.25" },
                    { label: "Customs Duty (20%)", value: "$5,511.45" },
                    { label: "VAT (10%)", value: "$3,306.87" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                      className="flex justify-between items-center py-2 border-b border-white/10"
                    >
                      <span className="text-white/60 text-sm">
                        {item.label}
                      </span>
                      <span className="text-white font-mono font-semibold">
                        {item.value}
                      </span>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.6, duration: 0.5 }}
                    className="flex justify-between items-center pt-3"
                  >
                    <span className="text-white font-semibold">
                      Total Landed Cost
                    </span>
                    <span className="text-2xl font-bold text-caygo-orange font-mono">
                      $36,701.14
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Floating consolidation card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.6 }}
                className="absolute -bottom-8 -left-8 rounded-2xl bg-emerald-500/90 backdrop-blur-xl border border-emerald-400/30 p-5 shadow-xl"
                style={{ animation: "float 6s ease-in-out infinite" }}
              >
                <div className="flex items-center gap-3">
                  <TrendingDown className="w-8 h-8 text-white" />
                  <div>
                    <div className="text-white font-bold text-lg">
                      Save $1,247
                    </div>
                    <div className="text-white/80 text-sm">
                      3 businesses pooling from Miami
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
