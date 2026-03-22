import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useParallax } from "@/hooks/useScrollAnimation";
import Three3DSphere from "./Three3DSphere";

/**
 * Enhanced Hero Section - Shift Zero
 * With Three.js 3D sphere, parallax effects, and real background image
 */
export default function HeroEnhanced() {
  const parallaxRef = useParallax(0.3);

  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden">
      {/* Background image with parallax */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url("https://d2xsxph8kpxj0f.cloudfront.net/310519663464845836/PKtnUKaPgSoqhBCqXwd8px/shift-zero-hero-bg-FxUuUETwaVjkcoJeyEEytH.webp")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#060608]/70"></div>
      </div>

      {/* Radial UV glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7F00FF]/10 blur-[80px] pointer-events-none z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-fade-in" style={{ animation: "reveal 0.8s ease-out 0s" }}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#0b0b0f]/80 border border-[#22c55e]/50 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse"></div>
              <span className="text-xs font-bold text-[#22c55e] uppercase tracking-wider">
                MVP · Machine Health Monitor — Now Recruiting Design Partners
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1
                className="text-5xl lg:text-6xl font-black text-[#FFFACD]"
                style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.04em" }}
              >
                Don't Just See Data.
              </h1>
              <h1
                className="text-5xl lg:text-6xl font-black"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  letterSpacing: "-0.04em",
                  backgroundImage: "linear-gradient(135deg, #7F00FF, #FFFACD)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                See the Future Cost.
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-lg text-[#FFF176] max-w-md leading-relaxed">
              Shift Zero turns historical data into dollar-specific, time-specific warnings before problems occur.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                className="bg-[#7F00FF] hover:bg-[#9B30FF] text-[#FFFACD] font-bold px-8 py-3 rounded-lg transition-all hover:shadow-[0_0_20px_rgba(127,0,255,0.4)]"
                onClick={() => document.getElementById("partner-form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Apply as Design Partner
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button
                variant="outline"
                className="border-[#7F00FF] text-[#FFFACD] hover:bg-[#7F00FF]/10 font-bold px-8 py-3 rounded-lg"
                onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Modules
              </Button>
            </div>

            {/* Trust Row */}
            <div className="flex items-center space-x-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7F00FF] to-[#9B30FF] border-2 border-[#060608] flex items-center justify-center text-xs font-bold text-[#FFFACD]"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <div className="text-sm text-[#FFF176]">
                <p className="font-bold">5 spots available</p>
                <p>Free 6 months</p>
              </div>
            </div>
          </div>

          {/* Right: 3D Sphere */}
          <div className="relative h-96 lg:h-[500px] hidden lg:block">
            <Three3DSphere />

            {/* Floating Card 1 - CRITICAL */}
            <div
              className="absolute top-12 -right-8 w-64 glass-card p-4 border-[#ef4444]/50 pulse-critical"
              style={{ animation: "float-a 6s ease-in-out infinite" }}
            >
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#ef4444] mt-1 animate-pulse"></div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#ef4444] uppercase">CRITICAL</p>
                  <p className="text-sm font-bold text-[#FFFACD] mt-1">Motor #4 — Press Line B</p>
                  <p className="text-xs text-[#FFF176] mt-2">90% Failure · $180,000 risk</p>
                  <div className="w-full bg-[#1A1A1A] rounded-full h-2 mt-2">
                    <div className="bg-[#ef4444] h-full rounded-full" style={{ width: "90%" }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Card 2 - ROI */}
            <div
              className="absolute bottom-12 -left-8 w-64 glass-card p-4 border-[#22c55e]/50"
              style={{ animation: "float-b 7s ease-in-out infinite" }}
            >
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-[#22c55e] mt-1" size={20} />
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#22c55e] uppercase">Cumulative ROI</p>
                  <p className="text-2xl font-black text-[#FFFACD] mt-1">$420K</p>
                  <p className="text-xs text-[#FFF176] mt-1">90 Days · 3.2× downtime reduction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
