"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const typingWords = [
  "On-Page SEO",
  "Technical SEO",
  "Link Building",
  "Content Marketing",
  "Local SEO",
];

const wordColors = ["#FF6B35", "#FFC800", "#059669", "#7C3AED", "#2563EB"];

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = typingWords[currentWordIndex];
    const timeout = isDeleting ? 50 : 100;

    if (!isDeleting && currentText === word) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && currentText === "") {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % typingWords.length);
      }, 100);
      return () => clearTimeout(nextTimer);
    }

    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? word.substring(0, currentText.length - 1)
          : word.substring(0, currentText.length + 1),
      );
    }, timeout);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <section className="relative min-h-screen flex items-center bg-linear-to-br from-[#F8FAFC] via-white to-[#E8F0FE] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#0F52BA]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#7C3AED]/5 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #0F52BA 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Content (banner-inner-content) */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F52BA]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#0F52BA] rounded-full animate-pulse" />
              <span className="text-[#0F52BA] font-semibold text-sm">
                #1 Rated SEO Agency
              </span>
            </div>

            {/* Heading with typing animation */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold leading-[1.1] text-[#0F172A] mb-6">
              Dominate Search Rankings with Expert
              <span className="sr-only">
                On-Page SEO Technical SEO Link Building Content Marketing Local SEO
              </span>
              <span className="block mt-3">
                <span
                  className="transition-colors duration-300"
                  style={{ color: wordColors[currentWordIndex] }}
                >
                  {currentText}
                </span>
                <span
                  className="cursor-blink inline-block w-[3px] h-[0.85em] ml-1 align-middle rounded-sm"
                  style={{ backgroundColor: wordColors[currentWordIndex] }}
                >
                  &nbsp;
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-[#475569] max-w-xl mb-8 leading-relaxed">
              SEO Masala delivers data-driven SEO strategies that boost your
              organic traffic, improve search visibility, and generate
              high-quality leads. Get a free SEO audit today and see the
              difference.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="#pricing"
                className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-[#0F52BA] to-[#2563EB] text-white font-bold rounded-full text-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
              >
                <span>GET FREE SEO AUDIT</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0F52BA] text-[#0F52BA] font-bold rounded-full text-lg hover:bg-[#0F52BA] hover:text-white transition-all duration-300"
              >
                Our Services
              </Link>
            </div>

            {/* Trust points — matches Gurully's ul > li with arrow icons */}
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                "AI-Powered SEO",
                "Proven Results",
                "No Long-Term Contracts",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <svg
                    width="12"
                    height="21"
                    viewBox="0 0 12 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.793 0.12L1.984 1.15L8.33 6.64L11.448 9.336C11.655 9.515 11.802 9.729 11.893 9.957C12.126 10.544 11.979 11.231 11.448 11.69L9.813 13.096L7.147 15.388L1.734 20.041C1.37 20.354 0.796 19.999 0.976 19.571L1.393 18.584L2.46 16.054L3.688 13.143L4.474 11.279C4.674 10.866 4.676 10.394 4.479 9.979L4.067 9.109L0.561 1.702L0.042 0.606C-0.161 0.176 0.422 -0.201 0.793 0.12Z"
                      fill="#0F52BA"
                    />
                  </svg>
                  <span className="text-[#475569] font-medium text-sm">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Dashboard Visual (banner-inner-img) */}
          <div className="relative animate-slide-right hidden lg:block">
            <div className="relative">
              {/* Floating card — top right */}
              <div className="absolute -top-6 -right-6 z-20 bg-white rounded-2xl shadow-lg p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D1FAE5] rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Organic Traffic</p>
                    <p className="font-bold text-[#059669]">↑ 147%</p>
                  </div>
                </div>
              </div>

              {/* Main dashboard card */}
              <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-gray-100 relative z-10">
                {/* Macbook dots */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                  <div className="ml-4 flex-1 h-7 bg-gray-50 rounded-lg border border-gray-100" />
                </div>

                {/* Dashboard header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-[#0F172A] text-lg">
                    SEO Performance Dashboard
                  </h3>
                  <span className="text-xs font-semibold text-[#059669] bg-[#D1FAE5] px-3 py-1 rounded-full">
                    +147% Growth
                  </span>
                </div>

                {/* Bar chart */}
                <div className="bg-[#F8FAFC] rounded-2xl p-5 mb-6 border border-gray-50">
                  <div className="flex items-end gap-[6px] h-36">
                    {[30, 40, 35, 50, 45, 60, 55, 72, 68, 85, 80, 100].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-md"
                          style={{
                            height: `${h}%`,
                            background:
                              i >= 9
                                ? `linear-gradient(to top, #0F52BA, #FF6B35)`
                                : `linear-gradient(to top, #0F52BA, #2563EB)`,
                            opacity: 0.75 + i * 0.02,
                          }}
                        />
                      ),
                    )}
                  </div>
                  <div className="flex justify-between mt-3 text-[11px] text-[#94A3B8] font-medium">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>Jun</span>
                    <span>Sep</span>
                    <span>Dec</span>
                  </div>
                </div>

                {/* Stats row — matches Gurully's 10K+, 350%, 98% row */}
                <div className="grid grid-cols-4 gap-3">
                  <div className="flex items-center gap-2 p-3 bg-[#FFFBEB] rounded-xl">
                    <div className="w-8 h-8 bg-[#FEF3C7] rounded-full flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#94A3B8] leading-tight">Google Rating</p>
                      <p className="text-sm font-bold text-[#D97706]">4.9 / 5.0</p>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-[#F0F9FF] rounded-xl">
                    <p className="text-xl font-extrabold text-[#0F52BA]">10K+</p>
                    <p className="text-[11px] text-[#64748B]">Keywords Ranked</p>
                  </div>
                  <div className="text-center p-3 bg-[#FFF7ED] rounded-xl">
                    <p className="text-xl font-extrabold text-[#FF6B35]">350%</p>
                    <p className="text-[11px] text-[#64748B]">Traffic Growth</p>
                  </div>
                  <div className="text-center p-3 bg-[#F0FDF4] rounded-xl">
                    <p className="text-xl font-extrabold text-[#059669]">98%</p>
                    <p className="text-[11px] text-[#64748B]">Client Retention</p>
                  </div>
                </div>
              </div>

              {/* Floating card — bottom left */}
              <div
                className="absolute -bottom-4 -left-6 z-20 bg-white rounded-2xl shadow-lg p-4 animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FEF3C7] rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Google Rating</p>
                    <p className="font-bold text-[#D97706]">4.9 / 5.0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="mt-12" />
      </div>
    </section>
  );
}
