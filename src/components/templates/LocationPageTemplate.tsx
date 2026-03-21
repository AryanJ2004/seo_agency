"use client";

import Link from "next/link";
import type { LocationPage } from "@/data/locationData";
import { industries } from "@/data/industryData";
import { services } from "@/data/serviceData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LocationPageTemplate({ data }: { data: LocationPage }) {
  const topIndustries = industries.slice(0, 4);
  const topServices = services.slice(0, 4);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F0FE] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#0F52BA]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-[#FF6B35]/5 rounded-full blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F52BA]/10 rounded-full mb-6">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F52BA" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              <span className="text-[#0F52BA] font-semibold text-sm">{data.country}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-tight mb-6">
              SEO Services in <span className="text-[#0F52BA]">{data.name}</span>
            </h1>
            <p className="text-lg text-[#475569] max-w-2xl mx-auto mb-10 leading-relaxed">{data.description}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0F52BA] to-[#2563EB] text-white font-bold rounded-full text-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
                GET FREE SEO AUDIT
              </Link>
              <Link href="#services" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0F52BA] text-[#0F52BA] font-bold rounded-full text-lg hover:bg-[#0F52BA] hover:text-white transition-all duration-300">
                Our Services
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-gradient-to-r from-[#0F52BA] via-[#1A3A8F] to-[#0A2D6E] relative overflow-hidden">
          <div className="absolute inset-0"><div className="absolute -top-20 right-0 w-60 h-60 bg-white/5 rounded-full blur-2xl" /></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: "500+", label: "Clients Served", icon: "👥" },
                { value: "10K+", label: "Keywords Ranked", icon: "🎯" },
                { value: "350%", label: "Avg. Traffic Growth", icon: "📈" },
                { value: "98%", label: "Client Retention", icon: "⭐" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-4xl mb-2">{stat.icon}</p>
                  <p className="text-4xl sm:text-5xl font-extrabold text-white mb-2">{stat.value}</p>
                  <p className="text-blue-200 font-medium text-sm">{stat.label} in {data.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why SEO in Location */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-8">Why Your {data.name} Business Needs SEO</h2>
            <p className="text-[#475569] text-[17px] leading-relaxed mb-6">
              {data.name} is a competitive market with businesses fighting for online visibility. Whether you&apos;re a local business or an enterprise operating in {data.name}, SEO is the most cost-effective way to consistently attract qualified customers.
            </p>
            <p className="text-[#475569] text-[17px] leading-relaxed mb-6">
              Our {data.name} SEO team combines deep local market knowledge with proven global SEO strategies. We understand the search behavior of {data.name} consumers and optimize your presence to capture high-intent local traffic.
            </p>
            <p className="text-[#475569] text-[17px] leading-relaxed">
              From Google Business optimization to {data.name}-specific content creation, our comprehensive approach ensures your business dominates local search results and attracts customers actively looking for your services.
            </p>
          </div>
        </section>

        {/* Services in Location */}
        <section id="services" className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-4 text-center">Our SEO Services in {data.name}</h2>
            <p className="text-[#64748B] text-lg text-center mb-12 max-w-2xl mx-auto">Comprehensive SEO solutions tailored for {data.name} businesses.</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {topServices.map((svc) => (
                <Link key={svc.slug} href={`/services/${svc.slug}`} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group block">
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#0F52BA] transition-colors">{svc.name}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-4">{svc.description.substring(0, 120)}...</p>
                  <span className="text-[#0F52BA] text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-4 text-center">Industries We Serve in {data.name}</h2>
            <p className="text-[#64748B] text-lg text-center mb-12 max-w-2xl mx-auto">Industry-specific SEO for {data.name} businesses.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topIndustries.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 text-center group block">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform" style={{ backgroundColor: ind.color + "15", color: ind.color }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0F172A] mb-1">{ind.name}</h3>
                  <p className="text-xs text-[#94A3B8]">SEO Solutions</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F52BA] via-[#1A3A8F] to-[#0A2D6E]" />
              <div className="absolute inset-0 overflow-hidden"><div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-xl" /></div>
              <div className="relative z-10 py-16 px-8 sm:px-16 text-center">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Ready to Dominate {data.name} Search?</h2>
                <p className="text-lg text-blue-200 max-w-2xl mx-auto mb-10">Get your free SEO audit and discover how we can grow your {data.name} business.</p>
                <a href="#" className="inline-flex items-center px-10 py-4 bg-white text-[#0F52BA] font-bold text-lg rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105">GET FREE AUDIT</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
