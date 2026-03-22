import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * Hero Section - Shift Zero
 * Cyberpunk design: asymmetric layout with animated data sphere
 * Left: text + CTAs, Right: animated SVG sphere with floating cards
 */
export default function Hero() {
  const sphereRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Animate SVG nodes with pulsing effect
    const nodes = sphereRef.current?.querySelectorAll("circle[data-node]");
    if (nodes) {
      nodes.forEach((node, index) => {
        const duration = 1.6 + (index % 3) * 0.8;
        (node as SVGCircleElement).style.animation = `pulse ${duration}s ease-in-out infinite`;
      });
    }
  }, []);

  return (
    <section className="min-h-screen pt-24 pb-12 relative overflow-hidden">
      {/* Radial UV glow behind sphere */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7F00FF]/10 blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-fade-in" style={{ animation: "reveal 0.8s ease-out 0s" }}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#0b0b0f] border border-[#22c55e]/50">
              <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse"></div>
              <span className="text-xs font-bold text-[#22c55e] uppercase tracking-wider">
                MVP · Machine Health Monitor — Now Recruiting Design Partners
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-black text-[#FFFACD]" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.04em" }}>
                Don't Just See Data.
              </h1>
              <h1 className="text-5xl lg:text-6xl font-black" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.04em", backgroundImage: "linear-gradient(135deg, #7F00FF, #FFFACD)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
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

          {/* Right: Animated Sphere + Floating Cards */}
          <div className="relative h-96 lg:h-[500px] hidden lg:block">
            {/* Animated Data Sphere */}
            <svg
              ref={sphereRef}
              viewBox="0 0 300 300"
              className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <defs>
                <radialGradient id="sphereGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#BF7FFF" />
                  <stop offset="50%" stopColor="#7F00FF" />
                  <stop offset="100%" stopColor="#1A003A" />
                </radialGradient>
              </defs>

              {/* Orbit Ring 1 */}
              <circle
                cx="150"
                cy="150"
                r="80"
                fill="none"
                stroke="rgba(127, 0, 255, 0.2)"
                strokeWidth="1"
                className="spin-slow"
              />

              {/* Orbit Ring 2 */}
              <ellipse
                cx="150"
                cy="150"
                rx="100"
                ry="60"
                fill="none"
                stroke="rgba(127, 0, 255, 0.15)"
                strokeWidth="1"
                className="spin-reverse"
              />

              {/* Center Sphere */}
              <circle cx="150" cy="150" r="30" fill="url(#sphereGradient)" opacity="0.8" />

              {/* Animated Nodes */}
              {[
                { cx: 150, cy: 80, delay: 0 },
                { cx: 210, cy: 120, delay: 0.5 },
                { cx: 220, cy: 180, delay: 1 },
                { cx: 150, cy: 230, delay: 1.5 },
                { cx: 80, cy: 180, delay: 2 },
                { cx: 70, cy: 120, delay: 2.5 },
                { cx: 150, cy: 150, delay: 3 },
              ].map((node, i) => (
                <circle
                  key={i}
                  cx={node.cx}
                  cy={node.cy}
                  r="4"
                  fill="#7F00FF"
                  opacity="0.8"
                  data-node
                  style={{
                    animation: `pulse ${1.6 + (i % 3) * 0.8}s ease-in-out infinite`,
                    animationDelay: `${node.delay}s`,
                  }}
                />
              ))}

              {/* Connection Lines */}
              <line x1="150" y1="80" x2="210" y2="120" stroke="rgba(127, 0, 255, 0.22)" strokeWidth="1" />
              <line x1="210" y1="120" x2="220" y2="180" stroke="rgba(127, 0, 255, 0.22)" strokeWidth="1" />
              <line x1="220" y1="180" x2="150" y2="230" stroke="rgba(127, 0, 255, 0.22)" strokeWidth="1" />
              <line x1="150" y1="230" x2="80" y2="180" stroke="rgba(127, 0, 255, 0.22)" strokeWidth="1" />
              <line x1="80" y1="180" x2="70" y2="120" stroke="rgba(127, 0, 255, 0.22)" strokeWidth="1" />
              <line x1="70" y1="120" x2="150" y2="80" stroke="rgba(127, 0, 255, 0.22)" strokeWidth="1" />

              {/* Center Label */}
              <text
                x="150"
                y="160"
                textAnchor="middle"
                fontSize="10"
                fontWeight="bold"
                fill="#FFFACD"
                fontFamily="'JetBrains Mono', monospace"
              >
                SHIFT ZERO
              </text>
            </svg>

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
        @keyframes pulse {
          0%, 100% { r: 4; }
          50% { r: 7; }
        }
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
