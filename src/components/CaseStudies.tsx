"use client";

import { useScrollReveal } from "@/hooks/useAnimations";
import Link from "next/link";

const results = [
  {
    company: "TechVista SaaS",
    industry: "SaaS",
    logo: "TV",
    logoColor: "#7C3AED",
    metric1: { label: "Organic Traffic", before: "2,400/mo", after: "28,000/mo", growth: "+1,067%" },
    metric2: { label: "Domain Rating", before: "23", after: "58", growth: "+152%" },
    metric3: { label: "Leads/Month", before: "12", after: "340", growth: "+2,733%" },
    timeline: "8 months",
    quote: "SEO Masala transformed our organic channel from an afterthought into our #1 lead source.",
    author: "Priya Sharma, VP Marketing",
  },
  {
    company: "LuxStay Hotels",
    industry: "Hotels",
    logo: "LS",
    logoColor: "#D97706",
    metric1: { label: "Direct Bookings", before: "180/mo", after: "1,200/mo", growth: "+567%" },
    metric2: { label: "Revenue from SEO", before: "$18K", after: "$142K", growth: "+689%" },
    metric3: { label: "Keywords in Top 10", before: "34", after: "420", growth: "+1,135%" },
    timeline: "12 months",
    quote: "We cut our OTA commission bills by 40% while growing total bookings. The ROI has been incredible.",
    author: "Marcus Chen, GM",
  },
  {
    company: "MedCare Clinics",
    industry: "Healthcare",
    logo: "MC",
    logoColor: "#059669",
    metric1: { label: "New Patients/mo", before: "25", after: "210", growth: "+740%" },
    metric2: { label: "Local Pack Rankings", before: "0", after: "12 cities", growth: "New" },
    metric3: { label: "Organic Revenue", before: "$8K", after: "$95K", growth: "+1,088%" },
    timeline: "6 months",
    quote: "The team understood HIPAA compliance from day one. Our patient pipeline has never been stronger.",
    author: "Dr. Ananya Patel",
  },
];

export default function CaseStudies() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-[#FAFBFC] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/3 w-96 h-96 bg-[#0F52BA]/3 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-[#FF6B35]/3 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#059669]/10 rounded-full mb-4">
              <span className="w-1.5 h-1.5 bg-[#059669] rounded-full" />
              <span className="text-[#059669] font-semibold text-xs uppercase tracking-[0.15em]">Proven Results</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.15]">
              Real Results,<br />Real <span className="gradient-text">Revenue</span>
            </h2>
          </div>
          <Link href="#contact" className="text-[#0F52BA] font-semibold text-sm hover:gap-3 inline-flex items-center gap-2 transition-all">
            View all case studies
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {results.map((item, i) => (
            <div
              key={item.company}
              className={`bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/8 transition-all duration-700 group ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Header */}
              <div className="p-7 pb-5">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: item.logoColor }}>
                      {item.logo}
                    </div>
                    <div>
                      <p className="font-bold text-[#0F172A] text-[15px]">{item.company}</p>
                      <p className="text-xs text-[#94A3B8]">{item.industry} • {item.timeline}</p>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="space-y-3">
                  {[item.metric1, item.metric2, item.metric3].map((m, j) => (
                    <div key={j} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-[#94A3B8] mb-0.5">{m.label}</p>
                        <p className="text-sm text-[#475569]">
                          <span className="line-through text-[#CBD5E1] mr-2">{m.before}</span>
                          <span className="font-bold text-[#0F172A]">{m.after}</span>
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#059669] bg-[#ECFDF5] px-2.5 py-1 rounded-full">{m.growth}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="px-7 py-5 bg-[#F8FAFC] border-t border-gray-50">
                <p className="text-sm text-[#475569] italic leading-relaxed mb-2">&ldquo;{item.quote}&rdquo;</p>
                <p className="text-xs font-semibold text-[#94A3B8]">— {item.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
