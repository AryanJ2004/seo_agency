"use client";

const benefits = [
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    ),
    title: "Free SEO Audit",
    description:
      "Get a comprehensive website audit to identify SEO gaps, technical issues, and quick-win opportunities — completely free.",
    highlighted: false,
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    title: "AI-Powered Insights",
    description:
      "Our proprietary AI tools analyze search trends, competitor strategies, and ranking factors to deliver data-driven recommendations.",
    highlighted: false,
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    title: "Detailed Reports",
    description:
      "Receive monthly performance reports with actionable insights on rankings, traffic, conversions, and ROI to track your growth.",
    highlighted: false,
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Predictive Strategy",
    description:
      "Stay ahead of algorithm updates with our predictive SEO strategies that anticipate changes before they impact your rankings.",
    highlighted: true,
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
      </svg>
    ),
    title: "Flexible Pricing",
    description:
      "Choose from flexible pricing plans tailored to startups, SMBs, and enterprises. Scale your SEO investment as your business grows.",
    highlighted: false,
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    title: "Dedicated Support",
    description:
      "Get a dedicated SEO account manager and priority support to answer questions, adjust strategies, and maximize your results.",
    highlighted: false,
  },
];

export default function Benefits() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0F52BA] font-semibold text-sm uppercase tracking-widest mb-3">
            Why Choose Us
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-6">
            All You Get <span className="text-[#0F52BA]">with SEO Masala</span>
          </h2>
          <p className="text-lg text-[#64748B]">
            Achieve your digital marketing goals with our comprehensive SEO
            platform. Here&apos;s what sets us apart:
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className={`relative group rounded-2xl p-8 transition-all duration-300 overflow-hidden ${
                benefit.highlighted
                  ? "bg-linear-to-br from-[#0F52BA] to-[#2563EB] text-white shadow-xl shadow-blue-500/20"
                  : "bg-white border border-gray-100 hover:shadow-xl hover:shadow-blue-500/10"
              }`}
            >
              {/* Top border accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  benefit.highlighted ? "bg-[#FF6B35]" : "bg-[#0F52BA]"
                }`}
              />

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  benefit.highlighted ? "bg-white/20" : "bg-[#0F52BA]"
                }`}
              >
                {benefit.icon}
              </div>

              <h3
                className={`text-xl font-bold mb-3 ${
                  benefit.highlighted ? "text-white" : "text-[#0F172A]"
                }`}
              >
                {benefit.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  benefit.highlighted ? "text-blue-100" : "text-[#64748B]"
                }`}
              >
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
