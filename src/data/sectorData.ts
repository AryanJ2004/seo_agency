export interface SectorPage {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  color: string;
  stats: { value: string; label: string }[];
  benefits: { title: string; text: string }[];
  approach: { title: string; text: string }[];
}

export const sectors: SectorPage[] = [
  {
    slug: "b2b",
    name: "B2B SEO",
    tagline: "B2B SEO SERVICES",
    headline: "Drive Qualified B2B Leads Through Organic Search",
    description: "Our B2B SEO strategies are built for complex sales cycles, multiple decision-makers, and high-value conversions. We help B2B companies rank for industry-specific keywords that generate qualified pipeline.",
    color: "#0F52BA",
    stats: [
      { value: "71%", label: "of B2B buyers start with organic search" },
      { value: "47%", label: "read 3-5 pieces of content before engaging sales" },
      { value: "$420", label: "average value per organic B2B lead" },
      { value: "6-12mo", label: "typical B2B sales cycle supported by SEO" },
    ],
    benefits: [
      { title: "Long-Tail Keyword Strategy", text: "B2B searches are specific and intent-driven. We target the technical, niche keywords your ideal customers actually use." },
      { title: "Account-Based SEO", text: "Align SEO with your ABM strategy by creating content that targets the companies and roles most likely to buy." },
      { title: "Thought Leadership Content", text: "Position your brand as the industry authority with research, whitepapers, and expert content that ranks." },
    ],
    approach: [
      { title: "ICP Research", text: "Deep dive into your ideal customer profile to understand their search behavior, pain points, and decision journey." },
      { title: "Funnel-Mapped Content", text: "Create content for every stage — awareness, consideration, and decision — that nurtures prospects through the B2B buying cycle." },
      { title: "Technical & Product SEO", text: "Optimize product pages, integration pages, and documentation for high-intent commercial queries." },
      { title: "Pipeline Attribution", text: "Track organic's contribution to pipeline and revenue with multi-touch attribution modeling." },
    ],
  },
  {
    slug: "b2c",
    name: "B2C SEO",
    tagline: "B2C SEO SERVICES",
    headline: "Reach More Consumers Through Search",
    description: "Our B2C SEO services drive consumer traffic, brand awareness, and online sales. We specialize in high-volume keyword strategies that capture consumers at every stage of their buying journey.",
    color: "#FF6B35",
    stats: [
      { value: "93%", label: "of consumer experiences begin with search" },
      { value: "68%", label: "of online experiences begin with a search engine" },
      { value: "14.6%", label: "close rate for SEO leads (vs 1.7% outbound)" },
      { value: "5.3×", label: "ROI average for B2C SEO campaigns" },
    ],
    benefits: [
      { title: "High-Volume Targeting", text: "Capture massive consumer search volume with strategies optimized for head terms, long-tail, and trending queries." },
      { title: "Brand Awareness at Scale", text: "Appear in front of millions of potential customers through organic SERP visibility and featured snippets." },
      { title: "Conversion-Focused UX", text: "Optimize the consumer experience from search result to checkout with CRO-integrated SEO strategies." },
    ],
    approach: [
      { title: "Consumer Journey Mapping", text: "Map the complete consumer search journey from awareness to purchase, optimizing every touchpoint." },
      { title: "Content at Scale", text: "Create high-quality consumer content — guides, reviews, comparisons — that captures volume and drives conversions." },
      { title: "Local & National Strategy", text: "Balance local consumer searches with national brand visibility for maximum market coverage." },
      { title: "Revenue Tracking", text: "Track organic revenue, ROAS, and customer lifetime value from SEO-acquired consumers." },
    ],
  },
  {
    slug: "d2c",
    name: "D2C SEO",
    tagline: "D2C SEO SERVICES",
    headline: "Build Your Direct-to-Consumer Brand with SEO",
    description: "Our D2C SEO strategies help direct-to-consumer brands reduce CAC, build brand authority, and create a sustainable organic acquisition channel that doesn't depend on paid ads.",
    color: "#7C3AED",
    stats: [
      { value: "78%", label: "CAC reduction possible with organic" },
      { value: "3.2×", label: "higher LTV for organic-acquired customers" },
      { value: "40%", label: "of D2C revenue can come from organic" },
      { value: "12mo", label: "to build sustainable organic channel" },
    ],
    benefits: [
      { title: "Reduce Ad Dependency", text: "Build an organic acquisition channel that delivers customers without the rising costs of Facebook and Google Ads." },
      { title: "Brand Story SEO", text: "Create content that tells your D2C brand story while ranking for product and category keywords." },
      { title: "Community-Driven Growth", text: "Leverage UGC, reviews, and community content for SEO signals that build trust and drive organic growth." },
    ],
    approach: [
      { title: "D2C Competitor Analysis", text: "Analyze how competing D2C brands acquire organic traffic and identify gaps in their SEO strategy." },
      { title: "Product & Category Optimization", text: "Build SEO-optimized product pages and category experiences that convert browsers into buyers." },
      { title: "Content Commerce Strategy", text: "Create shoppable content — guides, lookbooks, tutorials — that ranks and drives direct purchases." },
      { title: "CAC & LTV Tracking", text: "Measure the true cost and lifetime value of organic-acquired customers versus paid channels." },
    ],
  },
];
