import { Zap } from "lucide-react";

/**
 * Footer - Shift Zero
 * 4-column layout with branding and links
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#7F00FF]/20 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#7F00FF] shadow-[0_0_10px_rgba(127,0,255,0.6)]"></div>
              <span className="text-lg font-black tracking-tight text-[#FFFACD]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Shift Zero
              </span>
            </div>
            <p className="text-sm text-[#FFF176] leading-relaxed">
              AI-powered predictive analytics that turns data into dollar-specific warnings before failures occur.
            </p>
          </div>

          {/* Modules Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#FFFACD] uppercase tracking-wider">Modules</h4>
            <ul className="space-y-2 text-sm text-[#FFF176]">
              <li><a href="#modules" className="hover:text-[#7F00FF] transition-colors">Inventory Intelligence</a></li>
              <li><a href="#modules" className="hover:text-[#7F00FF] transition-colors">Machine Health Monitor</a></li>
              <li><a href="#modules" className="hover:text-[#7F00FF] transition-colors">Credit Risk Radar</a></li>
              <li><a href="#modules" className="hover:text-[#7F00FF] transition-colors">Revenue Signal</a></li>
              <li><a href="#modules" className="hover:text-[#7F00FF] transition-colors">Harvest Intelligence</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#FFFACD] uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-[#FFF176]">
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#FFFACD] uppercase tracking-wider">Legal & Security</h4>
            <ul className="space-y-2 text-sm text-[#FFF176]">
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-[#7F00FF] transition-colors">GDPR</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#7F00FF]/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-[#8888a8]">
            © 2025 Shift Zero · Confidential v1.0
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0 text-xs text-[#8888a8]">
            <span>AES-256</span>
            <span>·</span>
            <span>TLS 1.3</span>
            <span>·</span>
            <span>GDPR Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
