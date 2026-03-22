import Navigation from "@/components/Navigation";
import HeroEnhanced from "@/components/HeroEnhanced";
import StatsBar from "@/components/StatsBar";
import PlatformModules from "@/components/PlatformModules";
import FeaturesEnhanced from "@/components/FeaturesEnhanced";
import HowItWorks from "@/components/HowItWorks";
import LiveTracking from "@/components/LiveTracking";
import Pricing from "@/components/Pricing";
import DesignPartner from "@/components/DesignPartner";
import Footer from "@/components/Footer";
import ThreeDataViz from "@/components/ThreeDataViz";
import ThreeParticles from "@/components/ThreeParticles";

/**
 * Home Page - Shift Zero
 * Complete landing page with enhanced components, 3D visualizations, and animations
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-[#060608]">
      <Navigation />
      <HeroEnhanced />
      <StatsBar />
      <PlatformModules />
      <FeaturesEnhanced />
      
      {/* 3D Data Visualization Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-4xl md:text-5xl font-black text-[#FFFACD] mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Real-Time Data Visualization
            </h2>
            <p className="text-lg text-[#FFF176] max-w-2xl mx-auto">
              Interactive 3D visualizations of your predictive analytics
            </p>
          </div>
          <div className="glass-card p-8 h-96">
            <ThreeDataViz />
          </div>
        </div>
      </section>

      <HowItWorks />
      <LiveTracking />
      
      {/* 3D Particle System Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-4xl md:text-5xl font-black text-[#FFFACD] mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Data Flow in Motion
            </h2>
            <p className="text-lg text-[#FFF176] max-w-2xl mx-auto">
              Watch your data streams flow through our predictive engine
            </p>
          </div>
          <div className="glass-card p-8 h-96">
            <ThreeParticles />
          </div>
        </div>
      </section>

      <Pricing />
      <DesignPartner />
      <Footer />
    </div>
  );
}
