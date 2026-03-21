import { techStacks } from "@/data/techStackData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return techStacks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = techStacks.find((t) => t.slug === slug);
  if (!data) return {};
  return { title: `${data.name} | SEO Masala`, description: data.description };
}

export default async function TechStackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = techStacks.find((t) => t.slug === slug);
  if (!data) notFound();

  return (
    <>
      <Navbar />
      <main>
        <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F0FE] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl" style={{ background: data.color + "0d" }} />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-5" style={{ color: data.color }}>{data.tagline}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-tight mb-6">{data.headline}</h1>
            <p className="text-lg text-[#475569] max-w-2xl mx-auto mb-10 leading-relaxed">{data.description}</p>
            <Link href="#contact" className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-full text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ background: `linear-gradient(135deg, ${data.color}, ${data.color}cc)` }}>
              Get {data.name} Audit
            </Link>
          </div>
        </section>

        <section className="py-14 border-b border-gray-100 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {data.stats.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl sm:text-4xl font-extrabold mb-1" style={{ color: data.color }}>{s.value}</p>
                  <p className="text-sm text-[#64748B]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-12 text-center">{data.name} Features</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {data.features.map((f, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group" style={{ borderLeft: `4px solid ${data.color}` }}>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:translate-x-1 transition-transform">{f.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-12">Our {data.name} Process</h2>
            <div className="space-y-10">
              {data.process.map((step, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm group-hover:scale-110 transition-transform" style={{ backgroundColor: data.color }}>{i + 1}</div>
                  <div className="pt-1">
                    <h4 className="text-lg font-bold text-[#0F172A] mb-2">{step.title}</h4>
                    <p className="text-[#64748B] text-[15px] leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${data.color}, ${data.color}dd)` }} />
              <div className="absolute inset-0 overflow-hidden"><div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-xl" /></div>
              <div className="relative z-10 py-16 px-8 sm:px-16 text-center">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Ready to Optimize Your {data.name.replace(" SEO", "")} Site?</h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">Get a free {data.name.replace(" SEO", "").toLowerCase()} SEO audit today.</p>
                <a href="#" className="inline-flex items-center px-10 py-4 bg-white font-bold text-lg rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{ color: data.color }}>GET FREE AUDIT</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
