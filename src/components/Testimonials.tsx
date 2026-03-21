"use client";

const testimonials = [
  {
    name: "Rajesh Kumar",
    country: "India",
    service: "On-Page SEO",
    serviceColor: "#0F52BA",
    rating: 5,
    review:
      "SEO Masala transformed our website rankings completely. We went from page 5 to page 1 within 3 months. Their on-page optimization strategies are incredibly effective!",
    date: "Jan 15, 2026",
    avatar: null,
    initials: "RK",
    initialsColor: "#E8F0FE",
  },
  {
    name: "Sarah Mitchell",
    country: "USA",
    service: "Link Building",
    serviceColor: "#059669",
    rating: 5,
    review:
      "The link building campaign by SEO Masala boosted our domain authority from 18 to 52. Our organic traffic increased by 340%. Highly recommended for any business looking to grow online.",
    date: "Mar 10, 2026",
    avatar: null,
    initials: "SM",
    initialsColor: "#ECFDF5",
  },
  {
    name: "Michael Chen",
    country: "Australia",
    service: "Technical SEO",
    serviceColor: "#FF6B35",
    rating: 5,
    review:
      "Their technical SEO audit revealed issues we didn't even know existed. After fixing them, our site speed improved by 60% and our Core Web Vitals all turned green.",
    date: "Feb 22, 2026",
    avatar: null,
    initials: "MC",
    initialsColor: "#FFF0E8",
  },
  {
    name: "Priya Sharma",
    country: "India",
    service: "Content Marketing",
    serviceColor: "#7C3AED",
    rating: 5,
    review:
      "The content strategy SEO Masala created for us drives over 50,000 monthly visitors. Their team understands SEO-optimized content writing like no other agency I've worked with.",
    date: "Dec 08, 2025",
    avatar: null,
    initials: "PS",
    initialsColor: "#F3E8FF",
  },
  {
    name: "David Okafor",
    country: "UK",
    service: "Local SEO",
    serviceColor: "#D97706",
    rating: 5,
    review:
      "Our local business went from invisible on Google Maps to the top 3 results in our area. Phone calls increased by 200%. SEO Masala's local SEO expertise is unmatched.",
    date: "Feb 01, 2026",
    avatar: null,
    initials: "DO",
    initialsColor: "#FEF3C7",
  },
  {
    name: "Emma Rodriguez",
    country: "Canada",
    service: "On-Page SEO",
    serviceColor: "#0F52BA",
    rating: 4,
    review:
      "Working with SEO Masala has been a game-changer for our e-commerce store. Our organic revenue grew by 180% in just 6 months. Their data-driven approach sets them apart.",
    date: "Jan 28, 2026",
    avatar: null,
    initials: "ER",
    initialsColor: "#E8F0FE",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-linear-to-b from-[#F8FAFC] to-[#E8F0FE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0F52BA] font-semibold text-sm uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-6">
            What Our <span className="text-[#0F52BA]">Clients Say</span>
          </h2>
          <p className="text-lg text-[#64748B]">
            Join over 500+ businesses who achieved their growth targets with SEO
            Masala&apos;s proven SEO strategies.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 border border-gray-100 card-hover relative"
            >
              {/* Service Tag */}
              <div className="absolute top-6 right-6">
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: testimonial.serviceColor }}
                >
                  {testimonial.service}
                </span>
              </div>

              {/* Quote icon */}
              <svg
                className="absolute top-16 right-6 opacity-10"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="#0F52BA"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4.017v10H0z" />
              </svg>

              {/* Profile */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{
                    backgroundColor: testimonial.initialsColor,
                    color: testimonial.serviceColor,
                  }}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-bold text-[#0F172A]">{testimonial.name}</p>
                  <p className="text-xs text-[#94A3B8]">
                    {testimonial.country}
                  </p>
                </div>
              </div>

              {/* Review */}
              <p className="text-[#475569] text-sm leading-relaxed mb-5">
                {testimonial.review}
              </p>

              {/* Bottom */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs text-[#94A3B8]">
                  {testimonial.date}
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={i < testimonial.rating ? "#F59E0B" : "#E2E8F0"}
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
