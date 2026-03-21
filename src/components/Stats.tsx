"use client";

import { useScrollReveal, useCountUp } from "@/hooks/useAnimations";

const stats = [
  { target: 500, suffix: "+", label: "Clients Served", icon: "👥", color: "#0F52BA" },
  { target: 10, suffix: "K+", label: "Keywords Ranked", icon: "🎯", color: "#FF6B35" },
  { target: 350, suffix: "%", label: "Avg. Traffic Growth", icon: "📈", color: "#059669" },
  { target: 98, suffix: "%", label: "Client Retention", icon: "⭐", color: "#D97706" },
];

function StatItem({ stat, isVisible }: { stat: typeof stats[0]; isVisible: boolean }) {
  const count = useCountUp(stat.target, 2000, isVisible);
  return (
    <div className="text-center group">
      <p className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{stat.icon}</p>
      <p className="text-4xl sm:text-5xl font-extrabold text-white mb-2 tabular-nums">
        {count}{stat.suffix}
      </p>
      <p className="text-blue-200 font-medium text-sm">{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-[#0F52BA] via-[#1A3A8F] to-[#0A2D6E] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-0 w-60 h-60 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-1/4 w-40 h-40 bg-[#FF6B35]/10 rounded-full blur-2xl" />
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
