import { locations } from "@/data/locationData";
import LocationPageTemplate from "@/components/templates/LocationPageTemplate";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = locations.find((l) => l.slug === slug);
  if (!data) return {};
  return {
    title: `SEO Services in ${data.name} | SEO Masala - ${data.name} SEO Agency`,
    description: data.description,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = locations.find((l) => l.slug === slug);
  if (!data) notFound();
  return <LocationPageTemplate data={data} />;
}
