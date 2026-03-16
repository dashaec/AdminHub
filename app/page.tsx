import { Hero } from "@/components/landing/hero";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { TradeEngineDemo } from "@/components/landing/trade-engine-demo";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturesGrid />
      <TradeEngineDemo />
      <CTASection />
      <Footer />
    </div>
  );
}
