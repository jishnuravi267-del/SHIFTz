import { BarChart3, Zap, TrendingUp, Leaf, ShoppingCart } from "lucide-react";

/**
 * Platform Modules - Shift Zero
 * 5-column grid with hover effects
 */
const modules = [
  {
    icon: ShoppingCart,
    name: "Inventory Intelligence",
    vertical: "Retail & E-commerce",
    acv: "$18K–$36K",
    color: "from-[#7F00FF] to-[#9B30FF]",
  },
  {
    icon: Zap,
    name: "Machine Health Monitor",
    vertical: "Manufacturing",
    acv: "$30K–$120K",
    color: "from-[#22c55e] to-[#16a34a]",
    isMvp: true,
  },
  {
    icon: TrendingUp,
    name: "Credit Risk Radar",
    vertical: "Financial Services",
    acv: "$24K–$60K",
    color: "from-[#f97316] to-[#ea580c]",
  },
  {
    icon: BarChart3,
    name: "Revenue Signal",
    vertical: "B2B Sales & Marketing",
    acv: "$12K–$30K",
    color: "from-[#06b6d4] to-[#0891b2]",
  },
  {
    icon: Leaf,
    name: "Harvest Intelligence",
    vertical: "AgTech",
    acv: "$15K–$40K",
    color: "from-[#84cc16] to-[#65a30d]",
  },
];

export default function PlatformModules() {
  return (
    <section id="modules" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-black text-[#FFFACD] mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Platform Modules
          </h2>
          <p className="text-lg text-[#FFF176] max-w-2xl mx-auto">
            Predictive intelligence tailored to your industry
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {modules.map((module, index) => {
            const Icon = module.icon;
            return (
              <div
                key={index}
                className="group glass-card p-6 hover:uv-glow transition-all duration-300 hover:-translate-y-1.5 cursor-pointer relative overflow-hidden"
              >
                {/* Top border reveal on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#7F00FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${module.color} p-2.5 mb-4 flex items-center justify-center`}
                >
                  <Icon className="text-white" size={24} />
                </div>

                {/* MVP Tag */}
                {module.isMvp && (
                  <div className="inline-block mb-3 px-2 py-1 bg-[#22c55e]/20 border border-[#22c55e]/50 rounded text-xs font-bold text-[#22c55e]">
                    MVP
                  </div>
                )}

                {/* Content */}
                <h3 className="text-lg font-bold text-[#FFFACD] mb-2">{module.name}</h3>
                <p className="text-xs text-[#FFF176] mb-3">{module.vertical}</p>
                <p className="text-sm font-bold text-[#7F00FF]">{module.acv} ACV</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
