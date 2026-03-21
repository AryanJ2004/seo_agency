"use client";

const blogPosts = [
  {
    title: "10 On-Page SEO Techniques That Still Work in 2026",
    excerpt:
      "Discover the most effective on-page optimization strategies that are driving results in 2026. From semantic HTML to advanced schema markup...",
    category: "On-Page SEO",
    color: "#0F52BA",
    bgColor: "#E8F0FE",
    readTime: "8 min read",
  },
  {
    title: "How to Build Quality Backlinks Without Breaking Google's Rules",
    excerpt:
      "Link building remains one of the most powerful ranking factors. Learn our ethical, white-hat strategies for earning authoritative backlinks...",
    category: "Link Building",
    color: "#059669",
    bgColor: "#ECFDF5",
    readTime: "12 min read",
  },
  {
    title: "Core Web Vitals: The Complete Technical SEO Guide",
    excerpt:
      "Google's Core Web Vitals continue to influence rankings. This comprehensive guide covers everything from LCP to INP optimization...",
    category: "Technical SEO",
    color: "#FF6B35",
    bgColor: "#FFF0E8",
    readTime: "10 min read",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#0F52BA] font-semibold text-sm uppercase tracking-widest mb-3">
            Our Blog
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mb-6">
            Discover, Learn, and <span className="text-[#0F52BA]">Engage</span>
          </h2>
          <p className="text-lg text-[#64748B]">
            Explore our SEO resources and learn how to maximize your search
            engine rankings with actionable insights from our experts.
          </p>
        </div>

        {/* View All link */}
        <div className="flex justify-end mb-8">
          <a
            href="#"
            className="inline-flex items-center gap-1 text-[#0F52BA] font-semibold text-sm hover:gap-2 transition-all"
          >
            View All
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <article
              key={idx}
              className="group rounded-2xl overflow-hidden border border-gray-100 card-hover bg-white"
            >
              {/* Image/Banner area */}
              <div
                className="relative h-52 flex items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${post.color}dd, ${post.color}99)`,
                }}
              >
                {/* Decorative circles */}
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10" />
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/10" />
                <div className="absolute top-1/2 right-8 w-6 h-6 rounded-full bg-white/15" />

                {/* Blog title overlay */}
                <div className="relative z-10 text-center px-8">
                  <span className="text-white/80 text-xs font-medium tracking-wider uppercase block mb-2">
                    SEO Masala Blog
                  </span>
                  <h3 className="text-white text-lg font-bold leading-snug">
                    {post.title}
                  </h3>
                </div>

                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-linear-to-t from-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ backgroundColor: post.bgColor, color: post.color }}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs text-[#94A3B8]">
                    {post.readTime}
                  </span>
                </div>

                <p className="text-[#64748B] text-sm leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: post.color }}
                >
                  Read More
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
