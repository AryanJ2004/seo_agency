export interface IndustryPage {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  color: string;
  stats: { value: string; label: string }[];
  challenges: { title: string; text: string }[];
  solutions: { title: string; text: string }[];
  process: { title: string; text: string }[];
}

export const industries: IndustryPage[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    tagline: "SEO FOR HEALTHCARE",
    headline: "Dominate Healthcare Search Results",
    description: "Our specialized healthcare SEO strategies help hospitals, clinics, and medical practices attract more patients through organic search. HIPAA-compliant, E-E-A-T focused optimization.",
    color: "#059669",
    stats: [
      { value: "170", label: "Search Volume Score" },
      { value: "26", label: "Keyword Difficulty" },
      { value: "24.7M", label: "Search Results" },
      { value: "147%", label: "Avg. Traffic Growth" },
    ],
    challenges: [
      { title: "HIPAA Compliance", text: "Healthcare SEO must navigate strict HIPAA regulations while maintaining technical SEO best practices." },
      { title: "E-E-A-T Requirements", text: "Google holds healthcare content to the highest standards. Your content needs demonstrated expertise, authoritativeness, and trustworthiness." },
      { title: "Local Competition", text: "Patients search locally. Standing out in local search results against other practices requires specialized local SEO strategies." },
    ],
    solutions: [
      { title: "Medical Content Strategy", text: "Expert-reviewed, HIPAA-compliant content written by healthcare professionals that meets Google's E-E-A-T standards." },
      { title: "Local SEO for Practices", text: "Google Business optimization, local citations, and review management to dominate local healthcare searches." },
      { title: "Technical Healthcare SEO", text: "Schema markup for medical practices, appointment booking optimization, and mobile-first healthcare experiences." },
    ],
    process: [
      { title: "Healthcare SEO Audit", text: "Comprehensive analysis of your medical website's SEO health, HIPAA compliance, and competitive positioning." },
      { title: "Patient Journey Mapping", text: "We map the patient search journey from symptoms to appointment booking, optimizing every touchpoint." },
      { title: "Content & Authority Building", text: "Medical content creation, physician profile optimization, and authority building across healthcare publications." },
      { title: "Performance Tracking", text: "Track patient acquisition from organic search with custom healthcare KPIs and conversion tracking." },
    ],
  },
  {
    slug: "hotels",
    name: "Hotels",
    tagline: "SEO FOR HOTELS & HOSPITALITY",
    headline: "Fill More Rooms Through Organic Search",
    description: "Our hotel SEO services help properties increase direct bookings, reduce OTA dependency, and dominate local search results for hospitality keywords.",
    color: "#D97706",
    stats: [
      { value: "140", label: "Search Volume Score" },
      { value: "25", label: "Keyword Difficulty" },
      { value: "9.9M", label: "Search Results" },
      { value: "210%", label: "Avg. Booking Growth" },
    ],
    challenges: [
      { title: "OTA Dominance", text: "Online Travel Agencies like Booking.com and Expedia dominate hotel searches. Breaking through requires specialized strategies." },
      { title: "Seasonal Fluctuations", text: "Hotel search demand varies dramatically by season. SEO strategies must account for these cyclical patterns." },
      { title: "Multi-Location Management", text: "Hotel chains need consistent SEO across multiple properties while maintaining unique local relevance." },
    ],
    solutions: [
      { title: "Direct Booking Optimization", text: "SEO strategies designed to drive direct bookings, reducing commission costs from OTAs by up to 40%." },
      { title: "Local & Maps SEO", text: "Dominate Google Maps and local pack results so travelers find your property first when searching in your area." },
      { title: "Content Marketing for Hospitality", text: "Destination guides, travel blogs, and experience content that attracts travelers during the research phase." },
    ],
    process: [
      { title: "Hospitality Audit", text: "Analyze your hotel's online presence, OTA dependency, and competitive landscape in your market." },
      { title: "Booking Funnel Optimization", text: "Optimize every step from search to booking with targeted keywords and conversion-focused landing pages." },
      { title: "Reputation & Reviews", text: "Review management strategy that improves your online reputation and boosts local search rankings." },
      { title: "Revenue Tracking", text: "Track direct bookings, revenue per available room, and organic channel contribution to your bottom line." },
    ],
  },
  {
    slug: "saas",
    name: "SaaS",
    tagline: "SEO FOR SAAS COMPANIES",
    headline: "Scale Your SaaS Growth with SEO",
    description: "Our SaaS SEO strategies drive qualified trial signups and demo requests through organic search. We understand the unique challenges of marketing software products.",
    color: "#7C3AED",
    stats: [
      { value: "90", label: "Search Volume Score" },
      { value: "739", label: "Avg. CPC ($)" },
      { value: "45%", label: "of SaaS leads from organic" },
      { value: "320%", label: "Avg. MRR Growth" },
    ],
    challenges: [
      { title: "High CPC Keywords", text: "SaaS keywords have extremely high CPCs. Organic ranking for these terms delivers massive ROI compared to paid channels." },
      { title: "Long Sales Cycles", text: "B2B SaaS buyers research extensively. Your content must nurture prospects across the entire decision journey." },
      { title: "Feature Competition", text: "SaaS markets are crowded. Standing out requires content that demonstrates unique value, not just features." },
    ],
    solutions: [
      { title: "Product-Led Content", text: "Content that naturally showcases your product's capabilities while solving real problems searchers are trying to fix." },
      { title: "Comparison & Alternative Pages", text: "Rank for 'vs' and 'alternative to' keywords that capture high-intent buyers actively evaluating solutions." },
      { title: "Technical Documentation SEO", text: "Optimize your docs, API references, and knowledge base to capture developer and technical decision-maker searches." },
    ],
    process: [
      { title: "SaaS Market Analysis", text: "Deep competitive analysis of your SaaS vertical, including keyword gaps, content opportunities, and backlink potential." },
      { title: "Funnel-Stage Content Strategy", text: "Content mapped to TOFU, MOFU, and BOFU stages that guides prospects from awareness to trial signup." },
      { title: "Product Page Optimization", text: "Optimize feature pages, pricing pages, and use case pages for high-commercial-intent keywords." },
      { title: "Growth Metrics", text: "Track organic's contribution to trials, demos, MRR, and CAC with custom SaaS analytics dashboards." },
    ],
  },
  {
    slug: "lawyers",
    name: "Lawyers",
    tagline: "SEO FOR LAW FIRMS",
    headline: "Get More Clients for Your Law Firm",
    description: "Our legal SEO services help law firms rank for high-value practice area keywords, generate qualified leads, and build online authority in competitive legal markets.",
    color: "#1A3A8F",
    stats: [
      { value: "30", label: "Search Volume Score" },
      { value: "$0", label: "Avg. CPC" },
      { value: "89%", label: "of legal searches are local" },
      { value: "185%", label: "Avg. Lead Growth" },
    ],
    challenges: [
      { title: "Extreme Competition", text: "Legal keywords are among the most competitive in SEO. Large firms and legal directories dominate the SERPs." },
      { title: "Ethical Constraints", text: "Bar association rules restrict how lawyers can market. SEO strategies must comply with legal advertising regulations." },
      { title: "Trust Signals", text: "Potential clients need to trust their attorney. Your online presence must establish credibility and expertise." },
    ],
    solutions: [
      { title: "Practice Area Pages", text: "Comprehensive, authoritative pages for each practice area that demonstrate expertise and rank for case-specific keywords." },
      { title: "Local Legal SEO", text: "Dominate local legal searches with optimized Google Business profiles, legal directory citations, and geo-targeted content." },
      { title: "Case Study & Results Content", text: "Showcase your track record with SEO-optimized case studies and results content that builds trust and ranks." },
    ],
    process: [
      { title: "Legal SEO Audit", text: "Analyze your firm's online presence, competitor landscape, and keyword opportunities across your practice areas." },
      { title: "Content Authority Building", text: "Create authoritative legal content that establishes E-E-A-T and ranks for high-value practice area terms." },
      { title: "Citation & Directory Optimization", text: "Optimize your presence across legal directories, review platforms, and local citations." },
      { title: "Lead Tracking", text: "Track qualified leads from organic search with call tracking, form analytics, and attribution modeling." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "SEO FOR REAL ESTATE",
    headline: "Generate More Real Estate Leads Online",
    description: "Our real estate SEO services help agencies, brokers, and property portals rank for location-based property searches and generate qualified buyer and seller leads.",
    color: "#E31837",
    stats: [
      { value: "30", label: "Search Volume Score" },
      { value: "$55", label: "Avg. CPC" },
      { value: "97%", label: "of buyers search online" },
      { value: "220%", label: "Avg. Lead Growth" },
    ],
    challenges: [
      { title: "Portal Dominance", text: "Zillow, Realtor.com, and Redfin dominate real estate searches. Individual agents need creative strategies to compete." },
      { title: "Hyper-Local Focus", text: "Real estate is inherently local. Every neighborhood, zip code, and school district requires targeted content." },
      { title: "Visual Content", text: "Property searches are highly visual. SEO must integrate with image, video, and virtual tour optimization." },
    ],
    solutions: [
      { title: "Neighborhood Pages", text: "Comprehensive neighborhood guides that rank for location + real estate keywords and establish local expertise." },
      { title: "Property Listing SEO", text: "Optimize individual property listings for search with structured data, image SEO, and compelling descriptions." },
      { title: "Market Report Content", text: "Monthly market reports and analysis content that positions you as the local real estate authority." },
    ],
    process: [
      { title: "Market Analysis", text: "Analyze your real estate market's search landscape, competitor presence, and keyword opportunities." },
      { title: "Local Content Strategy", text: "Create hyperlocal content for neighborhoods, communities, and market segments you serve." },
      { title: "IDX & Technical SEO", text: "Optimize your IDX integration, property schema markup, and site architecture for search crawlability." },
      { title: "Lead Attribution", text: "Track organic leads through the real estate sales funnel from first visit to closed deal." },
    ],
  },
  {
    slug: "dentists",
    name: "Dentists",
    tagline: "SEO FOR DENTAL PRACTICES",
    headline: "Attract More Patients to Your Dental Practice",
    description: "Our dental SEO services help practices rank for local dental searches, build patient trust online, and generate a steady stream of new patient appointments.",
    color: "#0891B2",
    stats: [
      { value: "20", label: "Search Volume Score" },
      { value: "$0", label: "Avg. CPC" },
      { value: "76%", label: "of patients search online" },
      { value: "195%", label: "Avg. Patient Growth" },
    ],
    challenges: [
      { title: "Local Competition", text: "Every neighborhood has multiple dental practices competing for the same local patients." },
      { title: "Trust & Anxiety", text: "Many patients have dental anxiety. Your online presence must build trust and reduce hesitation." },
      { title: "Insurance & Pricing", text: "Patients often search by insurance accepted or pricing. Optimizing for these queries is critical." },
    ],
    solutions: [
      { title: "Local Dental SEO", text: "Dominate 'dentist near me' searches with Google Business optimization, local citations, and review strategies." },
      { title: "Service Page Optimization", text: "Detailed, patient-friendly pages for each dental service that rank and convert anxious searchers." },
      { title: "Patient Review Management", text: "Build a 5-star online reputation through systematic review generation and management." },
    ],
    process: [
      { title: "Dental Practice Audit", text: "Analyze your practice's online presence, local rankings, and competitive positioning." },
      { title: "Patient Keyword Research", text: "Identify the specific dental terms and questions potential patients in your area are searching." },
      { title: "Content & Trust Building", text: "Create patient education content, dentist bio pages, and before/after showcases that build trust." },
      { title: "Appointment Tracking", text: "Track new patient appointments generated from organic search with call tracking and form analytics." },
    ],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    tagline: "SEO FOR ECOMMERCE",
    headline: "Drive More Sales with Ecommerce SEO",
    description: "Our ecommerce SEO services help online stores rank for product and category keywords, increase organic revenue, and reduce dependency on paid advertising.",
    color: "#FF6B35",
    stats: [
      { value: "20", label: "Search Volume Score" },
      { value: "$0", label: "Avg. CPC" },
      { value: "43%", label: "of ecommerce traffic from organic" },
      { value: "280%", label: "Avg. Revenue Growth" },
    ],
    challenges: [
      { title: "Amazon & Marketplace Competition", text: "Amazon and marketplace sites dominate product searches. D2C brands need specialized strategies to compete." },
      { title: "Large Product Catalogs", text: "Managing SEO across thousands of product pages requires automation and scalable optimization approaches." },
      { title: "Thin Content", text: "Product pages often have thin content. Creating unique, valuable content at scale is a major challenge." },
    ],
    solutions: [
      { title: "Product Page Optimization", text: "Unique, keyword-optimized product descriptions, schema markup, and image optimization at scale." },
      { title: "Category Page Strategy", text: "Build authoritative category pages that rank for high-volume head terms and drive browse-to-buy journeys." },
      { title: "Technical Ecommerce SEO", text: "Faceted navigation, canonical management, site speed optimization, and crawl budget management for large catalogs." },
    ],
    process: [
      { title: "Ecommerce Audit", text: "Comprehensive technical and content audit of your online store, identifying revenue-impacting SEO issues." },
      { title: "Revenue Keyword Strategy", text: "Prioritize keywords by revenue potential, not just volume. Focus on commercial intent terms that drive sales." },
      { title: "Content & Product Optimization", text: "Optimize product pages, create buying guides, and build category content that ranks and converts." },
      { title: "Revenue Attribution", text: "Track organic revenue by product, category, and keyword with enhanced ecommerce analytics." },
    ],
  },
];
