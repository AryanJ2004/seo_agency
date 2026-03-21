"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useAnimations";

const faqs = [
  {
    q: "How long does it take to see results from SEO?",
    a: "Most clients see meaningful ranking improvements within 3-4 months, with significant traffic and revenue gains by months 6-8. SEO is a compounding investment — the longer you invest, the stronger your results become. We set clear monthly milestones so you can track progress from day one.",
  },
  {
    q: "What makes SEO Masala different from other SEO agencies?",
    a: "Three things set us apart: First, we specialize in AI-era SEO — AEO, GEO, and LLM optimization that most agencies haven't adopted yet. Second, we use proprietary AI tools for research and execution, giving us speed advantages. Third, we don't do long-term contracts — we earn your business every month.",
  },
  {
    q: "Do you offer custom SEO packages or only fixed plans?",
    a: "Both. Our pricing page shows starting packages, but every client gets a custom strategy built around their specific industry, competition level, and goals. We'll never sell you services you don't need.",
  },
  {
    q: "Can you work with my existing marketing team?",
    a: "Absolutely. We integrate seamlessly with in-house teams, sharing dashboards, joining strategy calls, and coordinating content calendars. Many of our clients use us as an extension of their marketing department.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We have deep expertise in Healthcare, SaaS, Hotels, Legal, Real Estate, Dentistry, and Ecommerce. Each industry has a dedicated team that understands the unique SEO challenges, compliance requirements, and competitive dynamics.",
  },
  {
    q: "How do you measure and report on SEO performance?",
    a: "Monthly reports cover rankings, organic traffic, conversions, and revenue attribution. You get a live dashboard for real-time tracking. We focus on business outcomes, not vanity metrics — if it doesn't contribute to revenue, we don't report on it.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-white relative">
      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FF6B35]/10 rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-full" />
            <span className="text-[#FF6B35] font-semibold text-xs uppercase tracking-[0.15em]">FAQ</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-4 leading-[1.15]">
            Got Questions?
          </h2>
          <p className="text-lg text-[#64748B]">Everything you need to know about working with us.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-500 ${isOpen ? "border-[#0F52BA]/20 bg-[#F8FAFC] shadow-lg shadow-blue-500/5" : "border-gray-100 bg-white hover:border-gray-200"} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={`font-semibold text-[15px] pr-4 transition-colors ${isOpen ? "text-[#0F52BA]" : "text-[#0F172A]"}`}>
                    {faq.q}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#0F52BA] rotate-180" : "bg-gray-100"}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isOpen ? "#fff" : "#64748B"} strokeWidth="2.5">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </button>
                <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: isOpen ? "300px" : "0px" }}>
                  <p className="px-6 pb-6 text-[#64748B] text-[15px] leading-relaxed">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
