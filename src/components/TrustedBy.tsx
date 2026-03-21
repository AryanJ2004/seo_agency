"use client";

export default function TrustedBy() {
  const brands = [
    { name: "Google", color: "#4285F4" },
    { name: "HubSpot", color: "#FF7A59" },
    { name: "Shopify", color: "#96BF48" },
    { name: "Stripe", color: "#635BFF" },
    { name: "Slack", color: "#4A154B" },
    { name: "Notion", color: "#000" },
    { name: "Vercel", color: "#000" },
    { name: "Figma", color: "#F24E1E" },
    { name: "Webflow", color: "#4353FF" },
    { name: "Ahrefs", color: "#FF6B35" },
  ];

  const doubled = [...brands, ...brands];

  return (
    <section className="py-10 bg-white border-b border-gray-100 overflow-hidden">
      <p className="text-center text-xs font-semibold text-[#94A3B8] uppercase tracking-[0.25em] mb-6">
        Trusted by forward-thinking companies
      </p>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="marquee-track">
          {doubled.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex items-center gap-2 mx-10 flex-shrink-0 group cursor-default"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: brand.color }}
              >
                {brand.name[0]}
              </div>
              <span className="text-lg font-bold text-[#CBD5E1] group-hover:text-[#64748B] transition-colors duration-300 select-none whitespace-nowrap">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
