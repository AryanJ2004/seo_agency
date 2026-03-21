"use client";

import Link from "next/link";
import type { ServicePage } from "@/data/serviceData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServicePageTemplate({ data }: { data: ServicePage }) {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F0FE] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl" style={{ background: data.color + "0d" }} />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-[#FF6B35]/5 rounded-full blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-5" style={{ color: data.color }}>
              {data.tagline}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-tight mb-6">
              {data.headline}
            </h1>
            <p className="text-lg text-[#475569] max-w-2xl mx-auto mb-10 leading-relaxed">
              {data.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-full text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                style={{ background: `linear-gradient(135deg, ${data.color}, ${data.color}cc)` }}
              >
                {data.ctaPrimary}
              </Link>
              <Link
                href="#process"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 font-bold rounded-full text-lg hover:text-white transition-all duration-300"
                style={{ borderColor: data.color, color: data.color }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = data.color; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = data.color; }}
              >
                {data.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-14 border-b border-gray-100 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {data.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl sm:text-4xl font-extrabold mb-1" style={{ color: data.color }}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-[#64748B] leading-snug">{stat.label}</p>
                  <p className="text-[10px] text-[#94A3B8] italic mt-1">{stat.source}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Is Section */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-8 leading-tight">
              {data.whatIs.title}
            </h2>
            {data.whatIs.paragraphs.map((p, i) => (
              <p key={i} className="text-[#475569] text-[17px] leading-relaxed mb-6">{p}</p>
            ))}
          </div>
        </section>

        {/* Business Case */}
        <section className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-5">
                {data.businessCase.title}
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed">{data.businessCase.description}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {data.businessCase.cards.map((card, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group">
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:translate-x-1 transition-transform">{card.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section id="process" className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-4">{data.process.title}</h2>
              <p className="text-[#64748B] text-lg">{data.process.subtitle}</p>
            </div>
            <div className="space-y-10">
              {data.process.steps.map((step, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: data.color }}>
                    {i + 1}
                  </div>
                  <div className="pt-1">
                    <h4 className="text-lg font-bold text-[#0F172A] mb-2">{step.title}</h4>
                    <p className="text-[#64748B] text-[15px] leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${data.color}, ${data.color}dd)` }} />
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-xl" />
                <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-xl" />
              </div>
              <div className="relative z-10 py-16 px-8 sm:px-16 text-center">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
                  Get your free SEO audit today and discover how our {data.name} services can transform your online presence.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="#" className="inline-flex items-center gap-2 px-10 py-4 bg-white font-bold text-lg rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ color: data.color }}>
                    GET FREE AUDIT
                  </a>
                  <a href="#" className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white/40 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all duration-300">
                    Schedule a Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
