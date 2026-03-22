import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import PlatformModules from "@/components/PlatformModules";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import LiveTracking from "@/components/LiveTracking";
import Pricing from "@/components/Pricing";
import DesignPartner from "@/components/DesignPartner";
import Footer from "@/components/Footer";

/**
 * Home Page - Shift Zero
 * Complete landing page with all 10 sections
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-[#060608]">
      <Navigation />
      <Hero />
      <StatsBar />
      <PlatformModules />
      <Features />
      <HowItWorks />
      <LiveTracking />
      <Pricing />
      <DesignPartner />
      <Footer />
    </div>
  );
}
