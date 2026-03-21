"use client";

const pricingPlans = [
  {
    name: "Starter",
    price: "$499",
    period: "/month",
    description: "Perfect for small businesses just starting with SEO.",
    features: [
      "5 Target Keywords",
      "On-Page SEO Optimization",
      "Monthly SEO Audit",
      "Google Analytics Setup",
      "Monthly Performance Report",
      "Email Support",
    ],
    highlighted: false,
    ctaText: "Get Started",
    color: "#0F52BA",
  },
  {
    name: "Growth",
    price: "$999",
    period: "/month",
    description:
      "Ideal for growing businesses looking to scale organic traffic.",
    features: [
      "20 Target Keywords",
      "On-Page + Technical SEO",
      "Link Building (10 links/mo)",
      "Content Marketing (4 blogs/mo)",
      "Competitor Analysis",
      "Bi-Weekly Reports",
      "Priority Support",
      "Google Business Optimization",
    ],
    highlighted: true,
    ctaText: "Most Popular",
    color: "#0F52BA",
    badge: "Best Value",
  },
  {
    name: "Enterprise",
    price: "$2,499",
    period: "/month",
    description: "For established businesses dominating their market.",
    features: [
      "Unlimited Keywords",
      "Full SEO Suite",
      "Link Building (30+ links/mo)",
      "Content Marketing (12 blogs/mo)",
      "Digital PR Campaigns",
      "Custom Analytics Dashboard",
      "Dedicated Account Manager",
      "Weekly Strategy Calls",
      "Conversion Rate Optimization",
    ],
    highlighted: false,
    ctaText: "Contact Sales",
    color: "#FF6B35",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-linear-to-b from-[#F8FAFC] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0F52BA] font-semibold text-sm uppercase tracking-widest mb-3">
            Pricing Plans
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-6">
            Transparent <span className="text-[#0F52BA]">Pricing</span> for
            Every Business
          </h2>
          <p className="text-lg text-[#64748B]">
            No hidden fees, no long-term contracts. Choose a plan that fits your
            business goals and budget.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {pricingPlans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-linear-to-br from-[#0F52BA] to-[#1A3A8F] text-white shadow-2xl shadow-blue-500/25 scale-105 z-10"
                  : "bg-white border border-gray-200 hover:shadow-xl card-hover"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#FF6B35] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3
                  className={`text-xl font-bold mb-2 ${
                    plan.highlighted ? "text-white" : "text-[#0F172A]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-6 ${
                    plan.highlighted ? "text-blue-200" : "text-[#64748B]"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-5xl font-extrabold ${
                      plan.highlighted ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      plan.highlighted ? "text-blue-200" : "text-[#94A3B8]"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="flex-shrink-0"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill={
                          plan.highlighted ? "rgba(255,255,255,0.2)" : "#E8F0FE"
                        }
                      />
                      <path
                        d="M8 12l3 3 5-5"
                        stroke={plan.highlighted ? "white" : "#0F52BA"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-blue-100" : "text-[#475569]"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-bold text-sm transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-white text-[#0F52BA] hover:shadow-lg"
                    : "border-2 hover:shadow-lg"
                }`}
                style={
                  !plan.highlighted
                    ? {
                        borderColor: plan.color,
                        color: plan.color,
                      }
                    : {}
                }
                onMouseEnter={(e) => {
                  if (!plan.highlighted) {
                    (e.target as HTMLButtonElement).style.backgroundColor =
                      plan.color;
                    (e.target as HTMLButtonElement).style.color = "white";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!plan.highlighted) {
                    (e.target as HTMLButtonElement).style.backgroundColor =
                      "transparent";
                    (e.target as HTMLButtonElement).style.color = plan.color;
                  }
                }}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-[#94A3B8] mt-10">
          All plans include a 30-day money-back guarantee. Need a custom plan?{" "}
          <a
            href="#contact"
            className="text-[#0F52BA] font-semibold hover:underline"
          >
            Contact us
          </a>
        </p>
      </div>
    </section>
  );
}
