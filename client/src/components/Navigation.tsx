import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

/**
 * Navigation Component - Shift Zero
 * Fixed header with logo, nav links, and CTA button
 * Cyberpunk design: dark background, UV accents, lemon text
 */
export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Modules", href: "#modules" },
    { label: "Platform", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#060608]/75 backdrop-blur-[20px] border-b border-[rgba(127,0,255,0.18)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#7F00FF] shadow-[0_0_10px_rgba(127,0,255,0.6)]"></div>
            <span className="text-lg font-black tracking-tight text-[#FFFACD]" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Shift Zero
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#FFF176] hover:text-[#FFFACD] text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className="bg-[#7F00FF] hover:bg-[#9B30FF] text-[#FFFACD] font-bold px-6 py-2 rounded-md transition-all hover:shadow-[0_0_20px_rgba(127,0,255,0.4)]"
              onClick={() => document.getElementById("partner-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Apply as Partner
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#FFFACD] hover:text-[#7F00FF]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-[#FFF176] hover:text-[#FFFACD] text-sm font-medium py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              className="w-full bg-[#7F00FF] hover:bg-[#9B30FF] text-[#FFFACD] font-bold py-2 rounded-md"
              onClick={() => {
                setMobileOpen(false);
                document.getElementById("partner-form")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Apply as Partner
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
