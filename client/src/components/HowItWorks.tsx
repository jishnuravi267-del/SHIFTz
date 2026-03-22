import { Upload, Zap, Send } from "lucide-react";

/**
 * How It Works - Shift Zero
 * 3 steps with connecting gradient line
 */
export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect",
      description: "CSV upload · MQTT · Modbus TCP · OPC-UA · REST API",
      details: "Shift Zero scores data quality. Predictions gate at 70%",
      pill: "< 15 min setup",
      tags: ["MQTT", "Modbus TCP", "OPC-UA", "CSV", "REST API"],
      icon: Upload,
    },
    {
      number: "02",
      title: "Predict",
      description: "AutoML pipeline · LSTM + Isolation Forest per asset",
      details: "Risk score 0–100% · RUL forecast · confidence interval",
      pill: ">85% accuracy target",
      tags: ["AutoML", "LSTM", "Isolation Forest", "RUL Model", "SHAP"],
      icon: Zap,
    },
    {
      number: "03",
      title: "Act",
      description: "Motor #4: 90% failure probability within 72 hours",
      details: "Estimated downtime cost: $180,000. Inspect thermal overload sensor by Thursday.",
      pill: "Dollar-quantified alerts",
      tags: ["Slack", "Email", "SMS", "In-App", "Webhook"],
      icon: Send,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-black text-[#FFFACD] mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            How It Works
          </h2>
          <p className="text-lg text-[#FFF176] max-w-2xl mx-auto">
            Three simple steps to predictive intelligence
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connecting Line */}
          <div
            className="absolute top-16 left-0 right-0 h-1 hidden lg:block"
            style={{
              backgroundImage: "linear-gradient(90deg, transparent, #7F00FF, #F9E03B, transparent)",
              opacity: 0.3,
            }}
          ></div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="glass-card p-8 hover:uv-glow transition-all duration-300 h-full">
                    {/* Step Number */}
                    <div
                      className="text-6xl font-black text-[#7F00FF]/20 mb-4"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#7F00FF] to-[#9B30FF] p-2.5 mb-4 flex items-center justify-center">
                      <Icon className="text-white" size={24} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-[#FFFACD] mb-3">{step.title}</h3>

                    {/* Description */}
                    <p className="text-sm text-[#FFF176] mb-3">{step.description}</p>

                    {/* Details */}
                    <p className="text-xs text-[#8888a8] mb-4">{step.details}</p>

                    {/* Pill */}
                    <div className="inline-block px-3 py-1 bg-[#7F00FF]/20 border border-[#7F00FF]/50 rounded-full text-xs font-bold text-[#C084FC] mb-4">
                      {step.pill}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {step.tags.map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-[#7F00FF]/10 text-[#C084FC] rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
