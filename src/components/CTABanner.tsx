"use client";

export default function CTABanner() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-linear-to-r from-[#0F52BA] via-[#1A3A8F] to-[#0A2D6E]" />

          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#FF6B35]/10 rounded-full blur-xl" />
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                backgroundSize: "30px 30px",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 py-16 px-8 sm:px-16 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
              Ready to Dominate Search Rankings?
            </h2>
            <p className="text-lg text-blue-200 max-w-2xl mx-auto mb-10">
              Get your free SEO audit today and discover how SEO Masala can help
              you rank higher, drive more traffic, and grow your business.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-10 py-4 bg-white text-[#0F52BA] font-bold text-lg rounded-full hover:shadow-xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-105"
              >
                GET FREE AUDIT
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white/40 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Schedule a Call
              </a>
            </div>

            <p className="text-blue-300 text-sm mt-6">
              No credit card required • Free consultation • Results in 30 days
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
