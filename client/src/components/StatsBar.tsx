import { useEffect, useRef, useState } from "react";

/**
 * Stats Bar - Shift Zero
 * Count-up animation on scroll entry with gradient line
 */
export default function StatsBar() {
  const [stats, setStats] = useState([0, 0, 0]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  const statData = [
    { value: 260, label: "$260K/hr", desc: "avg unplanned downtime cost" },
    { value: 1.75, label: "$1.75T", desc: "retail stockout losses annually" },
    { value: 85, label: "85%", desc: "model accuracy target per vertical" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCountUp();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCountUp = () => {
    const duration = 1800;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setStats([
        Math.floor(statData[0].value * progress),
        Math.floor(statData[1].value * progress * 100) / 100,
        Math.floor(statData[2].value * progress),
      ]);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  return (
    <section ref={sectionRef} className="py-12 relative overflow-hidden">
      {/* Gradient line at top */}
      <div
        className="absolute top-0 left-0 right-0 h-1 opacity-30"
        style={{
          backgroundImage: "linear-gradient(90deg, transparent, #7F00FF, #F9E03B, transparent)",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {statData.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-[#FFFACD]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {index === 0 && `$${stats[0]}K/hr`}
                {index === 1 && `$${stats[1]}T`}
                {index === 2 && `${stats[2]}%`}
              </div>
              <p className="text-sm text-[#FFF176] mt-2 font-medium">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Gradient line at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-30"
        style={{
          backgroundImage: "linear-gradient(90deg, transparent, #F9E03B, #7F00FF, transparent)",
        }}
      ></div>
    </section>
  );
}
