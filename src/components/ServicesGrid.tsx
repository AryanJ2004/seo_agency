"use client";

const services = [
  {
    name: "On-Page SEO",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    color: "#0F52BA",
    bgColor: "#E8F0FE",
    description:
      "Optimize every page for maximum search visibility with keyword-rich content and meta enhancements.",
  },
  {
    name: "Technical SEO",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
    color: "#FF6B35",
    bgColor: "#FFF0E8",
    description:
      "Fix crawl errors, improve site speed, and ensure your website is technically sound for search engines.",
  },
  {
    name: "Link Building",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    color: "#059669",
    bgColor: "#ECFDF5",
    description:
      "Earn high-quality backlinks from authoritative domains to boost your domain authority and rankings.",
  },
  {
    name: "Content Marketing",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    color: "#7C3AED",
    bgColor: "#F3E8FF",
    description:
      "Create compelling, SEO-optimized content that attracts visitors and converts them into customers.",
  },
  {
    name: "Local SEO",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    color: "#D97706",
    bgColor: "#FEF3C7",
    description:
      "Dominate local searches and get found by customers in your area with Google Business optimization.",
  },
  {
    name: "SEO Analytics",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    color: "#0D9488",
    bgColor: "#F0FDFA",
    description:
      "Track your progress with detailed analytics dashboards and monthly performance reports.",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0F52BA] font-semibold text-sm uppercase tracking-widest mb-3">
            Our Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-6">
            Choose Your <span className="text-[#0F52BA]">SEO Service</span>
          </h2>
          <p className="text-lg text-[#64748B] leading-relaxed">
            SEO Masala offers comprehensive digital marketing solutions designed
            to boost your online visibility, drive organic traffic, and maximize
            your ROI.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.name}
              className="group relative p-8 rounded-2xl border border-gray-100 card-hover cursor-pointer overflow-hidden"
              style={{ backgroundColor: service.bgColor + "40" }}
            >
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${service.bgColor}, ${service.bgColor}80)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: service.bgColor,
                    color: service.color,
                  }}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {service.name}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center gap-2 mt-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: service.color }}
                  >
                    Learn More
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={service.color}
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
