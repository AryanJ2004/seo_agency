export interface TechStackPage {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  color: string;
  stats: { value: string; label: string }[];
  features: { title: string; text: string }[];
  process: { title: string; text: string }[];
}

export const techStacks: TechStackPage[] = [
  {
    slug: "shopify",
    name: "Shopify SEO",
    tagline: "SHOPIFY SEO SERVICES",
    headline: "Maximize Your Shopify Store's Organic Traffic",
    description: "Our Shopify SEO experts know the platform inside and out. We optimize your Shopify store for search engines while working within Shopify's unique architecture and limitations.",
    color: "#96BF48",
    stats: [
      { value: "4.4M+", label: "Shopify stores worldwide" },
      { value: "340%", label: "avg. traffic increase for clients" },
      { value: "65%", label: "of Shopify revenue from organic" },
      { value: "90 days", label: "to see initial results" },
    ],
    features: [
      { title: "Shopify Technical SEO", text: "Fix Shopify's duplicate content issues, optimize liquid templates, manage canonical tags, and improve page speed within Shopify's framework." },
      { title: "Product Page Optimization", text: "SEO-optimized product titles, descriptions, image alt text, and schema markup that help your products rank and convert." },
      { title: "Collection Page Strategy", text: "Build keyword-optimized collection pages that rank for category-level searches and drive browse-to-buy behavior." },
      { title: "Shopify App Integration", text: "Leverage the best Shopify SEO apps and integrations while avoiding those that harm your site's performance." },
    ],
    process: [
      { title: "Shopify Store Audit", text: "Deep technical audit addressing Shopify-specific issues: duplicate URLs, pagination, image optimization, and theme performance." },
      { title: "Keyword & Content Strategy", text: "Map keywords to products, collections, and blog content optimized for Shopify's URL structure." },
      { title: "On-Store Optimization", text: "Optimize meta tags, headings, images, internal links, and schema markup across your entire Shopify store." },
      { title: "Growth & Scaling", text: "Ongoing optimization, content expansion, and link building to continuously grow your Shopify store's organic revenue." },
    ],
  },
  {
    slug: "wordpress",
    name: "WordPress SEO",
    tagline: "WORDPRESS SEO SERVICES",
    headline: "Unlock Your WordPress Site's Full SEO Potential",
    description: "WordPress powers 43% of the web for good reason. Our WordPress SEO services leverage the platform's flexibility to build search-optimized sites that rank and convert.",
    color: "#21759B",
    stats: [
      { value: "43%", label: "of websites use WordPress" },
      { value: "280%", label: "avg. traffic increase for clients" },
      { value: "58K+", label: "WordPress plugins available" },
      { value: "60 days", label: "to see initial results" },
    ],
    features: [
      { title: "WordPress Technical SEO", text: "Plugin optimization, database performance, caching configuration, and Core Web Vitals improvements for WordPress sites." },
      { title: "Theme SEO Optimization", text: "Ensure your WordPress theme's code, structure, and markup are fully optimized for search engine crawling and indexing." },
      { title: "Content Management SEO", text: "Leverage WordPress's powerful content management with SEO-optimized taxonomies, categories, and content structures." },
      { title: "Plugin Strategy", text: "Select and configure the right SEO plugins (Yoast, Rank Math, etc.) and eliminate plugins that slow your site." },
    ],
    process: [
      { title: "WordPress Audit", text: "Comprehensive audit of your WordPress site's technical health, plugin stack, theme performance, and SEO configuration." },
      { title: "Architecture Optimization", text: "Optimize your site structure, URL hierarchy, internal linking, and taxonomy strategy for maximum SEO impact." },
      { title: "Content & On-Page SEO", text: "Optimize existing content and create new SEO-focused content using WordPress's powerful CMS capabilities." },
      { title: "Maintenance & Growth", text: "Ongoing WordPress updates, security, performance monitoring, and continuous SEO improvement." },
    ],
  },
  {
    slug: "webflow",
    name: "Webflow SEO",
    tagline: "WEBFLOW SEO SERVICES",
    headline: "Beautiful Design Meets Powerful SEO on Webflow",
    description: "Webflow creates stunning sites, but beauty alone doesn't rank. Our Webflow SEO services ensure your visually impressive site performs just as well in search results.",
    color: "#4353FF",
    stats: [
      { value: "3.5M+", label: "Webflow sites live" },
      { value: "310%", label: "avg. traffic increase for clients" },
      { value: "99", label: "avg. PageSpeed score achieved" },
      { value: "75 days", label: "to see initial results" },
    ],
    features: [
      { title: "Webflow CMS SEO", text: "Optimize Webflow CMS collections, dynamic pages, and template structures for maximum search visibility." },
      { title: "Speed Optimization", text: "Webflow's clean code gives a head start on speed. We push it further with image optimization, lazy loading, and animation tuning." },
      { title: "Visual SEO Integration", text: "Ensure your design-first approach doesn't sacrifice SEO. Proper heading hierarchy, alt text, and semantic HTML within Webflow's visual builder." },
      { title: "Custom Code SEO", text: "Leverage Webflow's custom code capabilities to implement advanced schema, structured data, and SEO enhancements." },
    ],
    process: [
      { title: "Webflow Audit", text: "Analyze your Webflow site's SEO health, CMS structure, performance metrics, and competitive positioning." },
      { title: "Structure & CMS Optimization", text: "Optimize your Webflow CMS collections, page templates, and URL structure for search engine friendliness." },
      { title: "Content & Design SEO", text: "Balance beautiful Webflow design with search optimization — semantic markup, content structure, and conversion paths." },
      { title: "Scaling & Iteration", text: "Continuous content expansion, performance optimization, and SEO refinement within the Webflow ecosystem." },
    ],
  },
  {
    slug: "react",
    name: "React SEO",
    tagline: "REACT SEO SERVICES",
    headline: "Make Your React App Visible to Search Engines",
    description: "React apps offer incredible user experiences but face unique SEO challenges. Our React SEO services ensure your SPA or SSR React application is fully indexable and ranks well.",
    color: "#61DAFB",
    stats: [
      { value: "#1", label: "most used JS framework" },
      { value: "250%", label: "avg. traffic increase for clients" },
      { value: "100%", label: "crawlability after optimization" },
      { value: "90 days", label: "to see initial results" },
    ],
    features: [
      { title: "SSR & SSG Implementation", text: "Implement server-side rendering (Next.js) or static site generation to ensure search engines can fully crawl and index your React content." },
      { title: "Client-Side Rendering SEO", text: "For SPAs that must stay client-rendered, we implement dynamic rendering, pre-rendering, and other solutions for search visibility." },
      { title: "React Meta Management", text: "Proper implementation of meta tags, Open Graph data, and structured data in React's component-based architecture." },
      { title: "Performance Optimization", text: "Code splitting, lazy loading, bundle optimization, and Core Web Vitals improvements for React applications." },
    ],
    process: [
      { title: "React App Audit", text: "Analyze how search engines currently crawl and render your React application, identifying indexation and rendering issues." },
      { title: "Rendering Strategy", text: "Determine the optimal rendering approach (SSR, SSG, ISR, or hybrid) based on your app's architecture and SEO needs." },
      { title: "Technical Implementation", text: "Implement the chosen rendering solution, meta management, structured data, and routing optimization." },
      { title: "Monitoring & Optimization", text: "Continuous monitoring of crawl behavior, indexation status, and search performance with React-specific tools." },
    ],
  },
];
