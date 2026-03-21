export interface ServicePage {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  color: string;
  stats: { value: string; label: string; source: string }[];
  whatIs: { title: string; paragraphs: string[] };
  businessCase: { title: string; description: string; cards: { title: string; text: string }[] };
  process: { title: string; subtitle: string; steps: { title: string; text: string }[] };
  ctaPrimary: string;
  ctaSecondary: string;
}

export const services: ServicePage[] = [
  {
    slug: "aeo-seo",
    name: "AEO SEO",
    tagline: "ANSWER ENGINE OPTIMIZATION (AEO)",
    headline: "Become the Answer AI Engines Choose",
    description: "Answer Engine Optimization positions your brand as the definitive answer across AI-powered search experiences. When users ask questions, AEO ensures your content is the one AI selects.",
    color: "#0F52BA",
    stats: [
      { value: "65%", label: "of searches end without a click to organic results", source: "SparkToro 2024" },
      { value: "3,200%", label: "increase in zero-click searches since 2019", source: "AEO Engine Data" },
      { value: "24/7", label: "Continuous AEO monitoring & optimization", source: "AEO Engine Platform" },
      { value: "12mo", label: "Ahead of the competition", source: "AEO Engine Analysis" },
    ],
    whatIs: {
      title: "What Is Answer Engine Optimization (AEO)?",
      paragraphs: [
        "Answer Engine Optimization (AEO) is the practice of optimizing your digital content to be selected as the direct answer by AI-powered search engines and voice assistants.",
        "As search evolves from links to answers — through Google's AI Overviews, ChatGPT, Perplexity, and voice search — AEO ensures your brand is the source AI trusts and cites.",
      ],
    },
    businessCase: {
      title: "The Business Case for Answer Engine Optimization",
      description: "AI-powered search is transforming how users find information. Featured snippets, AI Overviews, and voice answers now capture the majority of user attention.",
      cards: [
        { title: "Zero-Click Dominance", text: "Most searches now end without a traditional click. AEO ensures your brand captures attention directly in the search results through featured snippets and AI answers." },
        { title: "Voice Search Ready", text: "Smart speakers and voice assistants pull answers from AEO-optimized content. Position your brand as the answer for the growing voice search market." },
        { title: "Trust & Authority", text: "Being selected as THE answer by AI engines signals immense authority. This trust compounds over time, making it harder for competitors to displace you." },
      ],
    },
    process: {
      title: "How Our AEO Process Works",
      subtitle: "A systematic approach to becoming the answer AI engines choose.",
      steps: [
        { title: "Question Research & Mapping", text: "We identify the questions your target audience asks across search engines, voice assistants, and AI platforms, then map them to your content strategy." },
        { title: "Structured Answer Optimization", text: "We restructure your content into clear, concise answers with proper schema markup that AI engines can easily extract and present." },
        { title: "Entity & Knowledge Graph Building", text: "We build your brand's presence in knowledge graphs and entity databases that AI engines reference when generating answers." },
        { title: "Featured Snippet Targeting", text: "We optimize for specific featured snippet formats — paragraphs, lists, tables — based on the query type and current SERP landscape." },
        { title: "Performance Tracking & Iteration", text: "We monitor your answer visibility across all platforms and continuously refine the strategy based on what's working." },
      ],
    },
    ctaPrimary: "Start Your AEO Strategy",
    ctaSecondary: "See AEO Results",
  },
  {
    slug: "generative-engine-optimization",
    name: "Generative Engine Optimization",
    tagline: "GENERATIVE ENGINE OPTIMIZATION (GEO)",
    headline: "Be Featured in AI-Generated Answers",
    description: "Generative engine optimization positions your brand within the AI-generated results that are replacing traditional search. When AI writes the answer, make sure it includes you.",
    color: "#1A3A8F",
    stats: [
      { value: "75%", label: "of searches now show AI-generated results", source: "Google I/O 2024" },
      { value: "4,300%", label: "LLM traffic increase for clients", source: "AEO Engine Client Data" },
      { value: "24/7", label: "Continuous GEO optimization", source: "AEO Engine Platform Data" },
      { value: "18mo", label: "Ahead of the market", source: "AEO Engine Industry Analysis" },
    ],
    whatIs: {
      title: "What Is Generative Engine Optimization (GEO)?",
      paragraphs: [
        "Generative Engine Optimization (GEO) is the practice of optimizing your digital presence to be featured within AI-generated search results.",
        "As search engines increasingly use generative AI to synthesize answers — rather than simply listing links — GEO ensures your brand is part of what the AI creates.",
      ],
    },
    businessCase: {
      title: "The Business Case for Generative Engine Optimization",
      description: "AI-generated results now dominate the search experience. Google's AI Overviews appear above organic results. ChatGPT answers over 100 million queries daily. The businesses that appear in these generated answers capture the lion's share of trust and traffic.",
      cards: [
        { title: "Higher Quality Traffic", text: "Users who click through from AI-generated answers have already received a recommendation. They arrive with higher intent and convert at rates up to 9× higher than traditional search traffic." },
        { title: "First Mover Advantage", text: "GEO is still emerging. Brands investing now are establishing AI authority that will be difficult for competitors to overcome. The time to build generative search visibility is before everyone else does." },
        { title: "Compounding Returns", text: "As AI engines learn which sources are authoritative and trustworthy, they continue citing those sources. Early GEO investment creates lasting competitive advantage." },
      ],
    },
    process: {
      title: "How Our Generative Engine Optimization Works",
      subtitle: "A systematic approach to dominating AI-generated search results.",
      steps: [
        { title: "AI Visibility Assessment", text: "We analyze how your brand currently appears (or doesn't) across generative search experiences — Google AI Overviews, ChatGPT, Perplexity, Claude, and emerging platforms." },
        { title: "Content Restructuring", text: "We reorganize your content around entities, topics, and question-answer pairs that generative AI can easily extract and synthesize. This makes your content \"citation-ready.\"" },
        { title: "Authority Signal Development", text: "We build your credibility across the sources generative AI references most — Wikipedia, Reddit, Quora, industry publications, and high-authority domains." },
        { title: "Schema & Structure Optimization", text: "We implement the structured data that helps generative AI understand what your content is about, why it's authoritative, and when to cite it." },
        { title: "Continuous Monitoring & Adaptation", text: "Generative AI evolves constantly. Our system monitors your visibility across all platforms and adapts your strategy as these engines change." },
      ],
    },
    ctaPrimary: "Start Your GEO Strategy",
    ctaSecondary: "See GEO Results",
  },
  {
    slug: "ai-seo-services",
    name: "AI SEO Services",
    tagline: "AI-POWERED SEO SERVICES",
    headline: "Supercharge Your SEO with Artificial Intelligence",
    description: "Our AI SEO services leverage machine learning, natural language processing, and predictive analytics to deliver SEO strategies that outperform traditional approaches by 3-5×.",
    color: "#7C3AED",
    stats: [
      { value: "5×", label: "faster keyword research with AI tools", source: "Internal Data" },
      { value: "340%", label: "average traffic increase for AI SEO clients", source: "Client Analytics" },
      { value: "92%", label: "prediction accuracy for ranking changes", source: "AI Model Performance" },
      { value: "60%", label: "reduction in time-to-rank", source: "Client Case Studies" },
    ],
    whatIs: {
      title: "What Are AI SEO Services?",
      paragraphs: [
        "AI SEO Services combine traditional search engine optimization with artificial intelligence to automate research, predict ranking opportunities, and optimize content at scale.",
        "Using machine learning models trained on billions of search queries, we identify patterns humans miss and execute strategies with unprecedented precision and speed.",
      ],
    },
    businessCase: {
      title: "Why AI-Powered SEO Outperforms Traditional SEO",
      description: "Traditional SEO relies on manual analysis and intuition. AI SEO uses data-driven predictions and automated optimization to deliver results faster and more consistently.",
      cards: [
        { title: "Predictive Insights", text: "Our AI models analyze ranking signals and predict which optimizations will have the highest impact, allowing us to prioritize actions that drive the most ROI." },
        { title: "Scale Without Limits", text: "AI processes thousands of keywords, pages, and competitors simultaneously. What takes a human team weeks, AI accomplishes in hours." },
        { title: "Continuous Learning", text: "Our AI systems learn from every campaign, every algorithm update, and every ranking change. Each client benefits from the collective intelligence of all our campaigns." },
      ],
    },
    process: {
      title: "Our AI SEO Process",
      subtitle: "Combining human expertise with artificial intelligence for superior results.",
      steps: [
        { title: "AI-Powered Audit", text: "Our AI crawls your entire site, analyzes thousands of data points, and identifies the highest-impact optimization opportunities in minutes." },
        { title: "Predictive Keyword Strategy", text: "Machine learning models identify keyword opportunities with high ranking probability and commercial value, prioritized by expected traffic impact." },
        { title: "Automated Content Optimization", text: "NLP-powered tools analyze top-ranking content and provide specific recommendations for improving your pages' relevance and comprehensiveness." },
        { title: "Smart Link Building", text: "AI identifies the most valuable link prospects by analyzing domain authority patterns, relevance signals, and outreach success probability." },
        { title: "Real-Time Monitoring", text: "Continuous AI monitoring detects ranking changes, algorithm updates, and competitive moves, triggering automatic strategy adjustments." },
      ],
    },
    ctaPrimary: "Get AI-Powered SEO",
    ctaSecondary: "See AI Results",
  },
  {
    slug: "llm-seo-services",
    name: "LLM SEO Services",
    tagline: "LLM SEO SERVICES",
    headline: "Optimize for Large Language Models",
    description: "LLM SEO ensures your brand appears in responses from ChatGPT, Claude, Gemini, and other large language models. As LLMs become primary information sources, visibility within them is essential.",
    color: "#059669",
    stats: [
      { value: "200M+", label: "weekly active ChatGPT users", source: "OpenAI 2024" },
      { value: "1,800%", label: "growth in LLM-referred traffic", source: "Client Analytics" },
      { value: "47%", label: "of B2B buyers use LLMs for research", source: "Gartner 2024" },
      { value: "8mo", label: "average time to LLM visibility", source: "Campaign Data" },
    ],
    whatIs: {
      title: "What Is LLM SEO?",
      paragraphs: [
        "LLM SEO is the practice of optimizing your brand's presence within large language model outputs — ensuring that when ChatGPT, Claude, Gemini, or Perplexity generates responses, your brand is mentioned and recommended.",
        "Unlike traditional SEO which focuses on search engine results pages, LLM SEO focuses on the training data, retrieval sources, and citation patterns of AI language models.",
      ],
    },
    businessCase: {
      title: "Why LLM Visibility Matters",
      description: "Large Language Models are becoming the new front page of the internet. Millions of users ask LLMs for product recommendations, service providers, and business advice daily.",
      cards: [
        { title: "New Discovery Channel", text: "LLMs are where your next customers are researching. Being recommended by ChatGPT or Claude drives high-intent traffic from a channel your competitors haven't tapped." },
        { title: "Trusted Recommendations", text: "Users treat LLM responses as expert advice. A recommendation from an LLM carries more weight than a traditional search result." },
        { title: "Growing Rapidly", text: "LLM usage is growing exponentially. Early investment in LLM SEO compounds as these models become more widely adopted." },
      ],
    },
    process: {
      title: "Our LLM SEO Process",
      subtitle: "A specialized approach to gaining visibility in AI language model outputs.",
      steps: [
        { title: "LLM Presence Audit", text: "We query major LLMs about your brand, products, and industry to understand your current visibility and how you're being represented." },
        { title: "Training Data Optimization", text: "We ensure your brand appears prominently across sources LLMs reference — Wikipedia, authoritative industry sites, and high-quality publications." },
        { title: "Citation-Ready Content", text: "We create content structured for LLM citation — clear, authoritative, and factual content that LLMs can confidently reference." },
        { title: "Brand Entity Building", text: "We strengthen your brand's entity footprint so LLMs recognize and recommend your brand as an authority in your domain." },
        { title: "Ongoing Monitoring", text: "We regularly query LLMs to track how your brand mentions and recommendations evolve, adjusting strategy accordingly." },
      ],
    },
    ctaPrimary: "Start LLM SEO",
    ctaSecondary: "See LLM Results",
  },
  {
    slug: "white-label-seo",
    name: "White Label SEO Agency",
    tagline: "WHITE LABEL SEO SERVICES",
    headline: "Scale Your Agency with White Label SEO",
    description: "Our white label SEO services let agencies offer enterprise-grade SEO under their own brand. We do the work, you take the credit. Scale your agency without hiring.",
    color: "#D97706",
    stats: [
      { value: "150+", label: "agency partners worldwide", source: "Partner Network" },
      { value: "98%", label: "partner retention rate", source: "Partnership Data" },
      { value: "3×", label: "average revenue growth for partners", source: "Partner Analytics" },
      { value: "48hr", label: "onboarding for new partners", source: "Operations Data" },
    ],
    whatIs: {
      title: "What Is White Label SEO?",
      paragraphs: [
        "White Label SEO is a partnership model where we provide full SEO services under your agency's brand. Your clients see your brand, your reports, and your team — while our experts handle all the execution.",
        "This allows digital agencies to offer comprehensive SEO services without building an in-house team, reducing overhead while increasing service offerings and revenue.",
      ],
    },
    businessCase: {
      title: "Why Partner with a White Label SEO Agency",
      description: "Building an in-house SEO team is expensive and time-consuming. White label partnerships let you offer expert SEO services immediately.",
      cards: [
        { title: "Zero Overhead", text: "No hiring, training, or managing SEO specialists. We handle everything from strategy to execution while you focus on client relationships." },
        { title: "Instant Expertise", text: "Access a team of 50+ SEO specialists across all disciplines — technical, content, link building, and local SEO — from day one." },
        { title: "Scalable Revenue", text: "Take on unlimited SEO clients without worrying about capacity. We scale with you, ensuring quality never drops as you grow." },
      ],
    },
    process: {
      title: "How Our White Label SEO Works",
      subtitle: "A seamless partnership designed for agency growth.",
      steps: [
        { title: "Partner Onboarding", text: "We set up branded dashboards, report templates, and communication channels under your agency's identity within 48 hours." },
        { title: "Client Strategy", text: "We develop customized SEO strategies for each of your clients, which you review and present as your own." },
        { title: "Branded Execution", text: "Our team executes all SEO work — audits, content, links, technical fixes — with all deliverables under your brand." },
        { title: "White Label Reporting", text: "Automated monthly reports with your branding, showing rankings, traffic, and ROI metrics your clients can understand." },
        { title: "Dedicated Support", text: "Your dedicated account manager handles all communication, ensuring quick turnaround and consistent quality." },
      ],
    },
    ctaPrimary: "Become a Partner",
    ctaSecondary: "View Partner Program",
  },
  {
    slug: "seo-outsourcing",
    name: "SEO Outsourcing Agency",
    tagline: "SEO OUTSOURCING SERVICES",
    headline: "Outsource Your SEO to Industry Experts",
    description: "Outsource your SEO operations to our experienced team. From strategy to execution, we handle every aspect of search optimization so you can focus on growing your business.",
    color: "#0D9488",
    stats: [
      { value: "500+", label: "businesses served globally", source: "Client Portfolio" },
      { value: "280%", label: "average organic traffic increase", source: "Client Analytics" },
      { value: "45%", label: "cost savings vs. in-house team", source: "Cost Analysis" },
      { value: "30", label: "days to see initial results", source: "Campaign Data" },
    ],
    whatIs: {
      title: "What Is SEO Outsourcing?",
      paragraphs: [
        "SEO outsourcing is the practice of hiring an external agency to manage your search engine optimization instead of building an in-house team.",
        "With SEO Masala, you get access to a full team of SEO specialists — strategists, content writers, technical experts, and link builders — at a fraction of the cost of hiring internally.",
      ],
    },
    businessCase: {
      title: "Why Outsource Your SEO",
      description: "In-house SEO requires hiring multiple specialists, expensive tools, and months of ramp-up time. Outsourcing gives you instant access to a ready-made team.",
      cards: [
        { title: "Cost Effective", text: "Save 40-60% compared to hiring an in-house SEO team. No salaries, benefits, training costs, or tool subscriptions to worry about." },
        { title: "Immediate Results", text: "Our team is ready to start optimizing immediately. No ramp-up period, no learning curve — just results from day one." },
        { title: "Full-Stack Expertise", text: "Get access to specialists across every SEO discipline. Our team covers technical, content, links, local, and analytics — all under one roof." },
      ],
    },
    process: {
      title: "Our SEO Outsourcing Process",
      subtitle: "A proven framework for outsourced SEO success.",
      steps: [
        { title: "Discovery & Audit", text: "We start with a comprehensive audit of your website, competitive landscape, and business goals to build a tailored strategy." },
        { title: "Strategy Development", text: "We create a detailed 6-12 month SEO roadmap with clear milestones, KPIs, and expected outcomes." },
        { title: "Execution & Implementation", text: "Our team handles all optimization work — from technical fixes to content creation and link building." },
        { title: "Reporting & Communication", text: "Monthly detailed reports and bi-weekly strategy calls keep you informed on progress and upcoming initiatives." },
        { title: "Optimization & Scaling", text: "We continuously analyze results and refine the strategy to maximize ROI as your organic presence grows." },
      ],
    },
    ctaPrimary: "Start Outsourcing",
    ctaSecondary: "Get a Free Quote",
  },
];
