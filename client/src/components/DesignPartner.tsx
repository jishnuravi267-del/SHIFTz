import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";

/**
 * Design Partner CTA - Shift Zero
 * 2-column layout with application form
 */
export default function DesignPartner() {
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    role: "",
    assetCount: "",
    painPoint: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ company: "", name: "", email: "", role: "", assetCount: "", painPoint: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="partner-form" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: CTA Content */}
          <div className="space-y-8">
            {/* Pill */}
            <div className="inline-block px-4 py-2 bg-[#F9E03B]/20 border border-[#F9E03B]/50 rounded-full text-xs font-bold text-[#F9E03B] uppercase tracking-wider">
              5 DESIGN PARTNER SPOTS — 0 COST
            </div>

            {/* Headline */}
            <h2
              className="text-4xl md:text-5xl font-black text-[#FFFACD]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Build the Future With Us.
            </h2>

            {/* Description */}
            <p className="text-lg text-[#FFF176] leading-relaxed">
              Get full Growth access free for 6 months, direct input on our roadmap, and a published ROI case study at general availability.
            </p>

            {/* Perks */}
            <div className="space-y-4">
              {[
                "Full Growth tier access for 6 months",
                "Direct roadmap input & priority support",
                "Published ROI case study at GA",
                "No credit card required",
              ].map((perk, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <Check className="text-[#22c55e] mt-1 flex-shrink-0" size={20} />
                  <span className="text-base text-[#FFF176]">{perk}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              className="bg-[#F9E03B] hover:bg-[#FFFACD] text-[#060608] font-bold px-8 py-3 rounded-lg transition-all hover:shadow-[0_0_20px_rgba(249,224,59,0.3)]"
              onClick={() => document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" })}
            >
              Apply Now — 5 Spots Available
            </Button>

            {/* Note */}
            <p className="text-xs text-[#8888a8]">
              No credit card · AES-256 · GDPR · Cancel anytime
            </p>
          </div>

          {/* Right: Application Form */}
          <div id="form-section" className="glass-card p-8">
            <h3 className="text-2xl font-bold text-[#FFFACD] mb-6">Apply as Design Partner</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#22c55e]/20 flex items-center justify-center">
                  <Check className="text-[#22c55e]" size={32} />
                </div>
                <p className="text-lg font-bold text-[#22c55e]">Application Submitted!</p>
                <p className="text-sm text-[#FFF176] text-center">
                  We'll review your application and get back to you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Company */}
                <div>
                  <label className="block text-xs font-bold text-[#8888a8] uppercase mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0b0b0f] border border-[#7F00FF]/30 rounded-lg px-4 py-2 text-[#FFFACD] placeholder-[#8888a8] focus:outline-none focus:border-[#7F00FF]"
                    placeholder="Your company name"
                  />
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-[#8888a8] uppercase mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0b0b0f] border border-[#7F00FF]/30 rounded-lg px-4 py-2 text-[#FFFACD] placeholder-[#8888a8] focus:outline-none focus:border-[#7F00FF]"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-[#8888a8] uppercase mb-2">Work Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0b0b0f] border border-[#7F00FF]/30 rounded-lg px-4 py-2 text-[#FFFACD] placeholder-[#8888a8] focus:outline-none focus:border-[#7F00FF]"
                    placeholder="your@company.com"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="block text-xs font-bold text-[#8888a8] uppercase mb-2">Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0b0b0f] border border-[#7F00FF]/30 rounded-lg px-4 py-2 text-[#FFFACD] focus:outline-none focus:border-[#7F00FF]"
                  >
                    <option value="">Select your role</option>
                    <option value="Plant Manager">Plant Manager</option>
                    <option value="VP Operations">VP Operations</option>
                    <option value="CFO">CFO</option>
                    <option value="CTO">CTO</option>
                  </select>
                </div>

                {/* Asset Count */}
                <div>
                  <label className="block text-xs font-bold text-[#8888a8] uppercase mb-2">Asset Count</label>
                  <select
                    name="assetCount"
                    value={formData.assetCount}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0b0b0f] border border-[#7F00FF]/30 rounded-lg px-4 py-2 text-[#FFFACD] focus:outline-none focus:border-[#7F00FF]"
                  >
                    <option value="">Select range</option>
                    <option value="1-20">1–20</option>
                    <option value="21-100">21–100</option>
                    <option value="100-500">100–500</option>
                    <option value="500+">500+</option>
                  </select>
                </div>

                {/* Pain Point */}
                <div>
                  <label className="block text-xs font-bold text-[#8888a8] uppercase mb-2">Biggest Pain Point</label>
                  <textarea
                    name="painPoint"
                    value={formData.painPoint}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full bg-[#0b0b0f] border border-[#7F00FF]/30 rounded-lg px-4 py-2 text-[#FFFACD] placeholder-[#8888a8] focus:outline-none focus:border-[#7F00FF] resize-none"
                    placeholder="What's your biggest operational challenge?"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#7F00FF] to-[#9B30FF] hover:from-[#9B30FF] hover:to-[#C084FC] text-[#FFFACD] font-bold py-3 rounded-lg transition-all"
                >
                  Submit Application
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
