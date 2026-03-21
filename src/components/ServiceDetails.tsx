"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const serviceDetails = [
  {
    id: "onpage",
    label: "On-Page SEO",
    color: "#0F52BA",
    bgTint: "#E8F0FE",
    title: "Maximize Your On-Page SEO Potential",
    description:
      "Our On-Page SEO service optimizes every element of your website — from title tags and meta descriptions to content structure and internal linking. We ensure each page is perfectly aligned with search intent to drive targeted organic traffic.",
    ctaText: "Explore On-Page SEO",
    ctaLink: "#contact",
    targetScore: "95",
    targetLabel: "SEO Score",
    feature1: "Keyword Mapping",
    feature2: "Smart Optimization",
    metrics: [
      { label: "Keywords Ranked", value: "2,450+", color: "#0F52BA" },
      { label: "Page Speed", value: "98/100", color: "#059669" },
      { label: "CTR Increase", value: "+180%", color: "#FF6B35" },
    ],
  },
  {
    id: "technical",
    label: "Technical SEO",
    color: "#E31837",
    bgTint: "#FDE8EC",
    title: "Build a Technically Flawless Website",
    description:
      "Technical SEO is the backbone of search performance. We audit and fix site speed, crawlability, mobile-friendliness, Core Web Vitals, and structured data so search engines can index your site efficiently.",
    ctaText: "Explore Technical SEO",
    ctaLink: "#contact",
    targetScore: "08",
    targetLabel: "Core Vitals",
    feature1: "Speed Audit",
    feature2: "Crawl Optimization",
    metrics: [
      { label: "Load Time", value: "1.2s", color: "#E31837" },
      { label: "CWV Score", value: "98/100", color: "#059669" },
      { label: "Crawl Errors", value: "0", color: "#0F52BA" },
    ],
  },
  {
    id: "linkbuilding",
    label: "Link Building",
    color: "#059669",
    bgTint: "#ECFDF5",
    title: "Earn Authority with Strategic Link Building",
    description:
      "Our white-hat link building strategies focus on acquiring high-quality backlinks from authoritative domains. We build your domain authority through guest posting, digital PR, and relationship-driven outreach.",
    ctaText: "Explore Link Building",
    ctaLink: "#contact",
    targetScore: "72",
    targetLabel: "DA Score",
    feature1: "Guest Posting",
    feature2: "Digital PR",
    metrics: [
      { label: "Backlinks", value: "5,200+", color: "#059669" },
      { label: "DA Growth", value: "+35", color: "#0F52BA" },
      { label: "Ref. Domains", value: "480+", color: "#7C3AED" },
    ],
  },
  {
    id: "content",
    label: "Content Marketing",
    color: "#7C3AED",
    bgTint: "#F3E8FF",
    title: "Drive Traffic with Strategic Content",
    description:
      "Our content marketing team creates SEO-optimized blog posts, landing pages, and pillar content that ranks high and resonates with your audience. Every piece of content is designed to attract, engage, and convert.",
    ctaText: "Explore Content",
    ctaLink: "#contact",
    targetScore: "3X",
    targetLabel: "ROI Boost",
    feature1: "Blog Strategy",
    feature2: "Content Audit",
    metrics: [
      { label: "Articles/mo", value: "24+", color: "#7C3AED" },
      { label: "Organic Hits", value: "150K", color: "#0F52BA" },
      { label: "Conv. Rate", value: "+220%", color: "#FF6B35" },
    ],
  },
];

export default function ServiceDetails() {
  const [activeService, setActiveService] = useState(0);
  const service = serviceDetails[activeService];
  const sectionRef = useRef<HTMLDivElement>(null);
  const cooldownRef = useRef(false);
  const scrollAccumRef = useRef(0);
  const SCROLL_THRESHOLD = 80;

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionCenterVisible =
        rect.top < window.innerHeight * 0.3 &&
        rect.bottom > window.innerHeight * 0.6;

      if (!sectionCenterVisible) {
        scrollAccumRef.current = 0;
        return;
      }

      // Get current state synchronously via DOM data attribute
      const currentIdx = parseInt(
        section.dataset.activeIdx || "0",
        10
      );
      const atFirst = currentIdx === 0;
      const atLast = currentIdx === serviceDetails.length - 1;
      const goingDown = e.deltaY > 0;
      const goingUp = e.deltaY < 0;

      // At boundaries scrolling outward → let page scroll naturally
      if ((goingDown && atLast) || (goingUp && atFirst)) {
        scrollAccumRef.current = 0;
        return;
      }

      // We are mid-cycle: block page scroll
      e.preventDefault();
      e.stopPropagation();

      if (cooldownRef.current) return;

      // Accumulate scroll delta for threshold-based switching
      scrollAccumRef.current += e.deltaY;

      if (Math.abs(scrollAccumRef.current) >= SCROLL_THRESHOLD) {
        const direction = scrollAccumRef.current > 0 ? 1 : -1;
        scrollAccumRef.current = 0;
        cooldownRef.current = true;

        setActiveService((prev) => {
          const next = prev + direction;
          if (next < 0) return 0;
          if (next >= serviceDetails.length) return serviceDetails.length - 1;
          return next;
        });

        setTimeout(() => {
          cooldownRef.current = false;
        }, 600);
      }
    },
    []
  );

  // Sync activeService to DOM data attribute for synchronous reads in wheel handler
  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      el.dataset.activeIdx = String(activeService);
    }
  }, [activeService]);

  useEffect(() => {
    // We must listen on window to intercept scroll before it happens
    const handler = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionCenterVisible =
        rect.top < window.innerHeight * 0.3 &&
        rect.bottom > window.innerHeight * 0.6;

      if (!sectionCenterVisible) return;

      const currentIdx = parseInt(
        section.dataset.activeIdx || "0",
        10
      );
      const atFirst = currentIdx === 0;
      const atLast = currentIdx === serviceDetails.length - 1;
      const goingDown = e.deltaY > 0;
      const goingUp = e.deltaY < 0;

      // Only intercept if NOT at boundary going outward
      if ((goingDown && atLast) || (goingUp && atFirst)) {
        return;
      }

      handleWheel(e);
    };

    window.addEventListener("wheel", handler, { passive: false });
    return () => window.removeEventListener("wheel", handler);
  }, [handleWheel]);

  // Calculate vertical line progress
  const totalTabs = serviceDetails.length;
  const progressPercent = (activeService / (totalTabs - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      id="about"
      data-active-idx="0"
      className="relative py-20 lg:py-28 overflow-hidden transition-colors duration-700 ease-in-out"
      style={{ backgroundColor: service.bgTint }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0F52BA] font-semibold text-sm uppercase tracking-widest mb-3">
            What We Deliver
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-6">
            Choose Your <span style={{ color: service.color }} className="transition-colors duration-500">SEO Service</span>
          </h2>
          <p className="text-lg text-[#64748B]">
            SEO Masala offers specialized SEO services designed to boost your
            rankings, drive organic traffic, and deliver measurable results.
          </p>
        </div>

        {/* Main content — two-column layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left — Vertical tab list */}
          <div className="relative">
            {/* Vertical progress line */}
            <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col items-center pointer-events-none z-10">
              <div
                className="absolute top-[28px] w-[3px] rounded-full bg-gray-200"
                style={{ height: `calc(100% - 56px)` }}
              />
              <div
                className="absolute top-[28px] w-[3px] rounded-full transition-all duration-700 ease-in-out"
                style={{
                  height: `calc((100% - 56px) * ${progressPercent / 100})`,
                  backgroundColor: service.color,
                }}
              />
              <div
                className="absolute left-1/2 -translate-x-1/2 transition-all duration-700 ease-in-out"
                style={{
                  top: `calc(28px + (100% - 56px) * ${progressPercent / 100} - 10px)`,
                }}
              >
                <div
                  className="w-5 h-5 rounded-full shadow-lg flex items-center justify-center transition-all duration-500"
                  style={{ backgroundColor: service.color }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M5 1L5 9M5 9L2 6M5 9L8 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              {serviceDetails.map((s, idx) => {
                const dotTop = totalTabs > 1 ? (idx / (totalTabs - 1)) * 100 : 0;
                return (
                  <div
                    key={s.id}
                    className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 transition-all duration-500"
                    style={{
                      top: `calc(28px + (100% - 56px) * ${dotTop / 100} - 6px)`,
                      backgroundColor: idx <= activeService ? service.color : "#fff",
                      borderColor: idx <= activeService ? service.color : "#CBD5E1",
                    }}
                  />
                );
              })}
            </div>

            {/* Tab buttons */}
            <div className="pl-14">
            {serviceDetails.map((s, idx) => {
              const isActive = activeService === idx;
              return (
                <div key={s.id} className="relative mb-1">
                  <button
                    onClick={() => setActiveService(idx)}
                    className="w-full text-left flex items-center gap-3 py-4 px-2 group transition-all duration-300"
                  >
                    <span
                      className="flex-shrink-0 transition-all duration-500 ease-in-out"
                      style={{
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? "translateX(0)" : "translateX(-12px)",
                      }}
                    >
                      <svg width="16" height="28" viewBox="0 0 12 21" fill="none">
                        <path
                          d="M0.793 0.12L1.984 1.15L8.33 6.64L11.448 9.336C11.655 9.515 11.802 9.729 11.893 9.957C12.126 10.544 11.979 11.231 11.448 11.69L9.813 13.096L7.147 15.388L1.734 20.041C1.37 20.354 0.796 19.999 0.976 19.571L1.393 18.584L2.46 16.054L3.688 13.143L4.474 11.279C4.674 10.866 4.676 10.394 4.479 9.979L4.067 9.109L0.561 1.702L0.042 0.606C-0.161 0.176 0.422 -0.201 0.793 0.12Z"
                          fill={s.color}
                        />
                      </svg>
                    </span>
                    <span
                      className="font-extrabold transition-all duration-500 ease-in-out"
                      style={{
                        fontSize: "2.5rem",
                        lineHeight: "1.1",
                        color: isActive ? s.color : "#CBD5E1",
                        transform: isActive ? "translateX(0)" : "translateX(-28px)",
                      }}
                    >
                      {s.label}
                    </span>
                  </button>

                  <div
                    className="overflow-hidden transition-all duration-600 ease-in-out"
                    style={{
                      maxHeight: isActive ? "500px" : "0px",
                      opacity: isActive ? 1 : 0,
                      transition: "max-height 0.6s ease-in-out, opacity 0.4s ease-in-out",
                    }}
                  >
                    <div className="pl-10 pr-4 pb-6 pt-2">
                      <h4 className="text-xl font-bold text-[#0F172A] mb-3">
                        {s.title}
                      </h4>
                      <p className="text-[#64748B] text-[15px] leading-relaxed mb-6">
                        {s.description}
                      </p>

                      <div className="flex items-center gap-5 flex-wrap">
                        <a
                          href={s.ctaLink}
                          className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-sm border-2 transition-all duration-300 hover:shadow-lg"
                          style={{
                            borderColor: s.color,
                            color: s.color,
                            backgroundColor: "transparent",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = s.color;
                            e.currentTarget.style.color = "#fff";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = s.color;
                          }}
                        >
                          <span>{s.ctaText}</span>
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 font-semibold text-sm transition-all duration-300 group/link"
                          style={{ color: s.color }}
                        >
                          <span>Sign Up Now</span>
                          <svg
                            width="10"
                            height="17"
                            viewBox="0 0 10 17"
                            fill="none"
                            className="transition-transform duration-300 group-hover/link:translate-x-1"
                          >
                            <path
                              d="M1.03 15.21L8.06 8.21L1.03 1.33"
                              stroke={s.color}
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          </div>

          {/* Right — Visual dashboard panel */}
          <div className="relative hidden lg:block">
            <div
              className="rounded-[2rem] p-1 transition-all duration-700 ease-in-out shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${service.color}20, ${service.color}08)`,
              }}
            >
              <div className="bg-white rounded-[1.75rem] overflow-hidden">
                <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                  <div className="ml-4 flex-1 h-7 bg-gray-50 rounded-lg border border-gray-100" />
                </div>

                <div className="px-6 pt-5 pb-3 flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M15 19l-7-7 7-7" stroke={service.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-bold text-lg" style={{ color: service.color }}>
                    SEO Masala
                  </span>
                  <span className="text-[10px] text-[#94A3B8] ml-1 italic">Dashboard</span>
                </div>

                <div className="px-6 pb-4 flex gap-3">
                  {[1, 2, 3, 4].map((_, i) => (
                    <div
                      key={i}
                      className="h-3 rounded-full transition-all duration-500"
                      style={{
                        width: i === 0 ? "80px" : "60px",
                        backgroundColor: i === 0 ? service.color + "40" : "#E2E8F0",
                      }}
                    />
                  ))}
                </div>

                <div className="px-6 pb-8 relative min-h-[360px]">
                  <div className="flex gap-2 mb-6">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="w-2.5 h-2.5 rounded-full transition-all duration-500"
                        style={{
                          backgroundColor: service.color,
                          opacity: 0.15 + i * 0.1,
                        }}
                      />
                    ))}
                  </div>

                  <div className="flex justify-center mb-8">
                    <div className="relative w-52 h-52">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="85" fill="none" stroke="#E2E8F0" strokeWidth="8" />
                        <circle
                          cx="100" cy="100" r="85" fill="none"
                          stroke={service.color} strokeWidth="8"
                          strokeLinecap="round" strokeDasharray="534" strokeDashoffset="134"
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <svg className="absolute inset-3 -rotate-90" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="85" fill="none" stroke="#F1F5F9" strokeWidth="6" />
                        <circle
                          cx="100" cy="100" r="85" fill="none"
                          stroke={service.color + "50"} strokeWidth="6"
                          strokeLinecap="round" strokeDasharray="534" strokeDashoffset="200"
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500"
                          style={{ backgroundColor: service.color + "12" }}
                        >
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="1.5">
                            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </div>
                      </div>

                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-500">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="2">
                          <path d="M12 20V10M18 20V4M6 20v-4" />
                        </svg>
                      </div>
                      <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-500">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="2">
                          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                      </div>
                      <div className="absolute bottom-0 left-1/3 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-500">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="2">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <line x1="3" y1="9" x2="21" y2="9" />
                          <line x1="9" y1="21" x2="9" y2="9" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-4 right-6 bg-white rounded-2xl shadow-xl px-5 py-4 animate-float transition-all duration-500">
                    <p className="text-xs text-[#64748B] font-medium mb-1">Let&apos;s Target</p>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-4xl font-extrabold transition-colors duration-500"
                        style={{ color: service.color }}
                      >
                        {service.targetScore}
                      </span>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500"
                        style={{ backgroundColor: service.color + "15" }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="6" />
                          <circle cx="12" cy="12" r="2" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div
                    className="absolute bottom-16 right-4 bg-white rounded-2xl shadow-xl px-5 py-4 animate-float transition-all duration-500"
                    style={{ animationDelay: "1s" }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-500"
                        style={{ backgroundColor: service.color + "15" }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="2">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <line x1="12" y1="8" x2="12" y2="16" />
                          <line x1="8" y1="12" x2="16" y2="12" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">{service.feature2}</p>
                        <p className="text-[10px] text-[#94A3B8]">Real Time</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-2">
                    {service.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="flex-1 text-center p-3 rounded-xl bg-white border border-gray-100 shadow-sm transition-all duration-500"
                      >
                        <p className="text-lg font-extrabold transition-colors duration-500" style={{ color: m.color }}>
                          {m.value}
                        </p>
                        <p className="text-[10px] text-[#94A3B8] mt-0.5">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-6 pb-5 flex justify-end gap-1.5">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full transition-all duration-500"
                      style={{ backgroundColor: service.color, opacity: 0.2 + i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
