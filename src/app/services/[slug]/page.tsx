import { services } from "@/data/serviceData";
import ServicePageTemplate from "@/components/templates/ServicePageTemplate";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = services.find((s) => s.slug === slug);
  if (!data) return {};
  return {
    title: `${data.name} | SEO Masala - Expert ${data.name} Services`,
    description: data.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = services.find((s) => s.slug === slug);
  if (!data) notFound();
  return <ServicePageTemplate data={data} />;
}
