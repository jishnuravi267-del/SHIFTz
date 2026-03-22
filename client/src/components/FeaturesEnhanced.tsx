import { BarChart3, Zap, Shield, AlertCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

/**
 * Enhanced Features Section - Shift Zero
 * With scroll animations and background image
 */
export default function FeaturesEnhanced() {
  const sectionRef = useScrollAnimation();

  return (
    <section id="features" className="py-20 relative" ref={sectionRef}>
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            'url("https://d2xsxph8kpxj0f.cloudfront.net/310519663464845836/PKtnUKaPgSoqhBCqXwd8px/shift-zero-features-dashboard-d4nAYFxujG8U3aDKWQGrFF.webp")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16 animate-in" style={{ animation: "reveal 0.6s ease-out" }}>
          <h2
            className="text-4xl md:text-5xl font-black text-[#FFFACD] mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Powerful Features
          </h2>
          <p className="text-lg text-[#FFF176] max-w-2xl">
            Everything you need to predict failures before they happen
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card A: Machine Health Monitor (2-col span) */}
          <div
            className="md:col-span-2 glass-card p-8 hover:uv-glow transition-all duration-300 animate-in"
            style={{ animation: "reveal 0.6s ease-out 0.1s both" }}
          >
            <div className="grid grid-cols-2 gap-8">
              {/* Left: Content */}
              <div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#22c55e] to-[#16a34a] p-2.5 mb-4 flex items-center justify-center">
                  <Zap className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-[#FFFACD] mb-3">Machine Health Monitor</h3>
                <p className="text-sm text-[#FFF176] mb-4">
                  LSTM + Isolation Forest models, RUL forecasting, automatic CMMS work order creation
                </p>
                <div className="inline-block px-3 py-1 bg-[#22c55e]/20 border border-[#22c55e]/50 rounded text-xs font-bold text-[#22c55e]">
                  MVP Available Now
                </div>
              </div>

              {/* Right: Dashboard Mockup */}
              <div className="bg-[#0b0b0f] rounded-lg p-4 border border-[#7F00FF]/20">
                <p className="text-xs font-bold text-[#8888a8] mb-3">Live Equipment Risk</p>
                <div className="space-y-2">
                  {[
                    { name: "Motor #4", risk: 90, color: "bg-[#ef4444]" },
                    { name: "Pump #11", risk: 62, color: "bg-[#f97316]" },
                    { name: "Press #2", risk: 28, color: "bg-[#22c55e]" },
                    { name: "Bearing A", risk: 14, color: "bg-[#22c55e]" },
                  ].map((item, i) => (
                    <div key={i} className="text-xs">
                      <div className="flex justify-between mb-1">
                        <span className="text-[#FFF176]">{item.name}</span>
                        <span className="text-[#7F00FF]">{item.risk}%</span>
                      </div>
                      <div className="w-full bg-[#1A1A1A] rounded-full h-1.5">
                        <div
                          className={`${item.color} h-full rounded-full`}
                          style={{ width: `${item.risk}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#8888a8] mt-3">updated: 4s ago · live</p>
              </div>
            </div>
          </div>

          {/* Card B: ROI Measurement */}
          <div
            className="glass-card p-6 hover:uv-glow transition-all duration-300 animate-in"
            style={{ animation: "reveal 0.6s ease-out 0.2s both" }}
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#7F00FF] to-[#9B30FF] p-2.5 mb-4 flex items-center justify-center">
              <BarChart3 className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#FFFACD] mb-2">ROI Measurement</h3>
            <p className="text-sm text-[#FFF176] mb-4">
              Track cumulative cost avoided and precision/recall metrics
            </p>
            <div className="text-3xl font-black text-[#22c55e] mb-2">$420K</div>
            <p className="text-xs text-[#FFF176]">in 90 days</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["Cost Avoided", "Precision/Recall", "Alert-to-Action"].map((tag, i) => (
                <span key={i} className="text-xs px-2 py-1 bg-[#7F00FF]/20 text-[#C084FC] rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card C: SHAP Explainability */}
          <div
            className="glass-card p-6 hover:uv-glow transition-all duration-300 animate-in"
            style={{ animation: "reveal 0.6s ease-out 0.3s both" }}
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#0891b2] p-2.5 mb-4 flex items-center justify-center">
              <Shield className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#FFFACD] mb-2">SHAP Explainability</h3>
            <p className="text-sm text-[#FFF176] mb-4">
              Every alert shows top 3 plain-English driving factors
            </p>
            <div className="text-xs text-[#8888a8] mb-3">65% Confidence Gate</div>
            <div className="flex flex-wrap gap-2">
              {["SHAP Values", "Factor Labels", "Confidence"].map((tag, i) => (
                <span key={i} className="text-xs px-2 py-1 bg-[#06b6d4]/20 text-[#7dd3c0] rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card D: Multi-Channel Alerts */}
          <div
            className="glass-card p-6 hover:uv-glow transition-all duration-300 animate-in"
            style={{ animation: "reveal 0.6s ease-out 0.4s both" }}
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#f97316] to-[#ea580c] p-2.5 mb-4 flex items-center justify-center">
              <AlertCircle className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#FFFACD] mb-2">Multi-Channel Alerts</h3>
            <p className="text-sm text-[#FFF176] mb-4">
              CRITICAL alerts via in-app, email, Slack, SMS immediately
            </p>
            <div className="text-xs text-[#f97316] font-bold mb-3">Alert within 15 min of anomaly</div>
            <div className="flex flex-wrap gap-2">
              {["Email", "Slack", "SMS", "Webhook"].map((tag, i) => (
                <span key={i} className="text-xs px-2 py-1 bg-[#f97316]/20 text-[#fbbf24] rounded">
                  {tag}
                </span>
              ))}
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
        .animate-in {
          animation: reveal 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
