import { useEffect, useState } from "react";

/**
 * Live Machine Tracking - Shift Zero
 * Fleet risk table with live data simulation
 */
export default function LiveTracking() {
  const [assets, setAssets] = useState([
    { id: 1, name: "Motor #4", location: "Press Line B", risk: 90, rul: "2.1d", cost: "$180K", temp: "87°C", status: "CRITICAL" },
    { id: 2, name: "Pump #11", location: "Cooling Station", risk: 62, rul: "4.3d", cost: "$95K", temp: "72°C", status: "WARNING" },
    { id: 3, name: "Compressor 3", location: "Bay A", risk: 41, rul: "7.2d", cost: "$52K", temp: "65°C", status: "WARNING" },
    { id: 4, name: "Press #2", location: "Line C", risk: 28, rul: "12.5d", cost: "$38K", temp: "58°C", status: "NORMAL" },
    { id: 5, name: "Conveyor B", location: "Assembly", risk: 18, rul: "18.7d", cost: "$24K", temp: "52°C", status: "NORMAL" },
    { id: 6, name: "Motor #7", location: "Press Line A", risk: 11, rul: "25.3d", cost: "$18K", temp: "48°C", status: "NORMAL" },
    { id: 7, name: "Bearing C9", location: "Shaft Assembly", risk: 7, rul: "31.1d", cost: "$12K", temp: "45°C", status: "NORMAL" },
    { id: 8, name: "Fan Unit 2", location: "HVAC Bay", risk: 3, rul: "45.8d", cost: "$8K", temp: "42°C", status: "IDLE" },
  ]);

  const [lastScan, setLastScan] = useState(0);

  useEffect(() => {
    // Update risk scores and re-sort every 15 seconds
    const interval = setInterval(() => {
      setAssets((prev) => {
        const updated = prev.map((asset) => ({
          ...asset,
          risk: Math.max(0, Math.min(100, asset.risk + (Math.random() - 0.5) * 8)),
        }));
        return updated.sort((a, b) => b.risk - a.risk);
      });
      setLastScan(0);
    }, 15000);

    // Update last scan timer every second
    const scanInterval = setInterval(() => {
      setLastScan((prev) => (prev >= 14 ? 0 : prev + 1));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(scanInterval);
    };
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CRITICAL":
        return "bg-[#ef4444]/20 text-[#ef4444]";
      case "WARNING":
        return "bg-[#f97316]/20 text-[#f97316]";
      case "NORMAL":
        return "bg-[#22c55e]/20 text-[#22c55e]";
      default:
        return "bg-[#8888a8]/20 text-[#8888a8]";
    }
  };

  const getRiskBarColor = (risk: number) => {
    if (risk >= 70) return "bg-[#ef4444]";
    if (risk >= 40) return "bg-[#f97316]";
    return "bg-[#22c55e]";
  };

  const totalAssets = assets.length;
  const activeAlerts = assets.filter((a) => a.status !== "NORMAL" && a.status !== "IDLE").length;
  const costAtRisk = assets.reduce((sum, a) => sum + parseInt(a.cost.replace(/[^0-9]/g, "")), 0);

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-4xl md:text-5xl font-black text-[#FFFACD]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Live Machine Tracking
            </h2>
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#0b0b0f] border border-[#22c55e]/50">
              <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse"></div>
              <span className="text-xs font-bold text-[#22c55e] uppercase tracking-wider">
                LIVE · Updating every 15 seconds
              </span>
            </div>
          </div>

          {/* Meta Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Assets", value: totalAssets },
              { label: "Last Scan", value: `${lastScan}s ago` },
              { label: "Active Alerts", value: activeAlerts },
              { label: "Cost at Risk", value: `$${(costAtRisk / 1000).toFixed(0)}K` },
            ].map((item, i) => (
              <div key={i} className="glass-card p-4">
                <p className="text-xs text-[#8888a8] font-bold uppercase">{item.label}</p>
                <p className="text-2xl font-black text-[#FFFACD] mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fleet Risk Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#7F00FF]/20">
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#8888a8] uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#8888a8] uppercase">Asset</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#8888a8] uppercase">Risk</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#8888a8] uppercase">RUL</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#8888a8] uppercase">Est. Cost</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-[#8888a8] uppercase">Temperature</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <tr key={asset.id} className="border-b border-[#7F00FF]/10 hover:bg-[#7F00FF]/5 transition-colors">
                    {/* Status Dot */}
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            asset.status === "CRITICAL"
                              ? "bg-[#ef4444] animate-pulse"
                              : asset.status === "WARNING"
                              ? "bg-[#f97316]"
                              : "bg-[#22c55e]"
                          }`}
                        ></div>
                      </div>
                    </td>

                    {/* Asset Name */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-bold text-[#FFFACD]">{asset.name}</p>
                        <p className="text-xs text-[#8888a8]">{asset.location}</p>
                      </div>
                    </td>

                    {/* Risk Bar */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-[#1A1A1A] rounded-full h-2">
                          <div
                            className={`${getRiskBarColor(asset.risk)} h-full rounded-full transition-all`}
                            style={{ width: `${asset.risk}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold text-[#7F00FF] w-8 text-right">{Math.round(asset.risk)}%</span>
                      </div>
                    </td>

                    {/* RUL */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-mono text-[#FFF176]">{asset.rul}</p>
                    </td>

                    {/* Cost */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-[#ef4444]">{asset.cost}</p>
                    </td>

                    {/* Temperature */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-mono text-[#FFF176]">{asset.temp}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          {[
            { label: "Cost Avoided", value: "$420K", unit: "in 90 days" },
            { label: "Model Accuracy", value: "88%", unit: "precision target" },
            { label: "Avg Time to Alert", value: "4.2d", unit: "from anomaly" },
            { label: "Alert-to-Action", value: "67%", unit: "conversion rate" },
          ].map((kpi, i) => (
            <div key={i} className="glass-card p-6 text-center">
              <p className="text-xs text-[#8888a8] font-bold uppercase mb-2">{kpi.label}</p>
              <p className="text-3xl font-black text-[#22c55e] mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {kpi.value}
              </p>
              <p className="text-xs text-[#FFF176]">{kpi.unit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
