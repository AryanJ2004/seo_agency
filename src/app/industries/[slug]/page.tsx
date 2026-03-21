import { industries } from "@/data/industryData";
import IndustryPageTemplate from "@/components/templates/IndustryPageTemplate";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = industries.find((i) => i.slug === slug);
  if (!data) return {};
  return {
    title: `SEO for ${data.name} | SEO Masala - ${data.name} SEO Services`,
    description: data.description,
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = industries.find((i) => i.slug === slug);
  if (!data) notFound();
  return <IndustryPageTemplate data={data} />;
}
