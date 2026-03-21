"use client";

import { useScrollReveal } from "@/hooks/useAnimations";

const steps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description: "We deep-dive into your website, competitors, and market to identify every SEO opportunity and technical issue holding you back.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
    ),
    color: "#0F52BA",
    accent: "#E8F0FE",
  },
  {
    number: "02",
    title: "Custom Strategy",
    description: "No cookie-cutter plans. We build a tailored roadmap based on your industry, goals, and competitive landscape with clear milestones.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    color: "#7C3AED",
    accent: "#F3E8FF",
  },
  {
    number: "03",
    title: "Execute & Optimize",
    description: "Our specialists implement technical fixes, create content, build authoritative links — and continuously A/B test to maximize every ranking signal.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    color: "#FF6B35",
    accent: "#FFF7ED",
  },
  {
    number: "04",
    title: "Report & Scale",
    description: "Transparent monthly reports with real metrics — rankings, traffic, conversions, revenue. Then we scale what works and refine what doesn't.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    color: "#059669",
    accent: "#ECFDF5",
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0F52BA]/8 rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-[#0F52BA] rounded-full" />
            <span className="text-[#0F52BA] font-semibold text-xs uppercase tracking-[0.15em]">Our Process</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-5 leading-[1.15]">
            How We <span className="gradient-text">Spice Up</span> Your Rankings
          </h2>
          <p className="text-lg text-[#64748B] leading-relaxed">
            A proven 4-step methodology that has helped 500+ businesses achieve sustainable organic growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative group transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-2 w-8 border-t-2 border-dashed border-gray-200 z-0" />
              )}

              <div className="relative bg-white rounded-2xl p-7 border border-gray-100 hover:border-transparent hover:shadow-2xl hover:shadow-blue-500/8 transition-all duration-500 h-full">
                {/* Step number */}
                <span className="absolute top-5 right-5 text-5xl font-black text-gray-50 select-none group-hover:text-gray-100 transition-colors">{step.number}</span>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{ backgroundColor: step.accent, color: step.color }}
                >
                  {step.icon}
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] mb-2">{step.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
