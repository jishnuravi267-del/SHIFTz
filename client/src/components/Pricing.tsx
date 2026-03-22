import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Pricing Section - Shift Zero
 * 3-column pricing with Growth highlighted
 */
export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$799",
      period: "/mo",
      description: "Perfect for SMBs",
      features: [
        "1–2 sites",
        "20 assets",
        "Email alerts",
        "3 integrations",
        "90-day history",
      ],
      cta: "Get Started",
      featured: false,
    },
    {
      name: "Growth",
      price: "$2,499",
      period: "/mo",
      description: "For mid-market teams",
      features: [
        "Unlimited sites",
        "200 assets",
        "Slack + SMS + Email",
        "All integrations",
        "ROI Dashboard",
        "SHAP Explainability",
        "Model accuracy scorecard",
      ],
      cta: "Start Free Trial",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large organizations",
      features: [
        "Unlimited assets",
        "Dedicated tuning",
        "SOC 2 BAA",
        "SLA guarantee",
        "Custom integrations",
        "GDPR compliance",
        "Dedicated CSM",
      ],
      cta: "Contact Sales",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-black text-[#FFFACD] mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-[#FFF176] max-w-2xl mx-auto">
            Choose the plan that fits your scale
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-card p-8 transition-all duration-300 ${
                plan.featured
                  ? "md:scale-105 border-[#7F00FF] shadow-[0_0_30px_rgba(127,0,255,0.3)]"
                  : "border-[#7F00FF]/20"
              }`}
            >
              {/* Featured Badge */}
              {plan.featured && (
                <div className="mb-4 inline-block px-3 py-1 bg-[#7F00FF]/20 border border-[#7F00FF]/50 rounded-full text-xs font-bold text-[#C084FC]">
                  FEATURED
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-bold text-[#FFFACD] mb-2">{plan.name}</h3>
              <p className="text-sm text-[#FFF176] mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-black text-[#FFFACD]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {plan.price}
                </span>
                <span className="text-sm text-[#8888a8] ml-2">{plan.period}</span>
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full mb-8 font-bold py-3 rounded-lg transition-all ${
                  plan.featured
                    ? "bg-[#7F00FF] hover:bg-[#9B30FF] text-[#FFFACD] hover:shadow-[0_0_20px_rgba(127,0,255,0.4)]"
                    : "border border-[#7F00FF] text-[#FFFACD] hover:bg-[#7F00FF]/10"
                }`}
              >
                {plan.cta}
              </Button>

              {/* Features List */}
              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <Check className="text-[#22c55e] mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm text-[#FFF176]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
