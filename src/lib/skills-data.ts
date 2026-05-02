export type SkillCategory = "Research" | "Optimization" | "Tracking" | "Content" | "Compliance";

export interface SkillInput {
  name: string;
  type: "text" | "url" | "number" | "select";
  label: string;
  placeholder: string;
  options?: string[];
  required?: boolean;
}

export interface Skill {
  slug: string;
  name: string;
  category: SkillCategory;
  description: string;
  longDescription: string;
  inputs: SkillInput[];
  outputs: string[];
  sampleRun: { input: Record<string, string>; output: string };
  installSnippet: string;
  avgRuntime: string;
  usageCount: number;
  featured?: boolean;
}

export const CATEGORIES: SkillCategory[] = [
  "Research", "Optimization", "Tracking", "Content", "Compliance",
];

export const SKILLS: Skill[] = [
  {
    slug: "keyword-gap-analyzer",
    name: "Keyword Gap Analyzer",
    category: "Research",
    description: "Identifies high-value keyword gaps between your site and top competitors.",
    longDescription: "Crawls competitor SERP rankings and your current keyword portfolio to surface untapped opportunities sorted by potential revenue impact. Returns actionable gaps with monthly search volume, difficulty score, and CPC estimates.",
    inputs: [
      { name: "domain", type: "url", label: "Your Domain", placeholder: "https://yoursite.com", required: true },
      { name: "competitor1", type: "url", label: "Competitor 1", placeholder: "https://competitor.com", required: true },
      { name: "competitor2", type: "url", label: "Competitor 2", placeholder: "https://competitor2.com" },
      { name: "niche", type: "text", label: "Niche/Topic", placeholder: "affiliate marketing tools" },
    ],
    outputs: ["Keyword gap list", "Volume & difficulty scores", "CPC estimates", "Priority ranking"],
    sampleRun: {
      input: { domain: "https://affitor.io", competitor1: "https://smartpassiveincome.com", niche: "email marketing tools" },
      output: "Found 47 keyword gaps. Top opportunity: 'best email autoresponder for affiliates' (8,200/mo, KD 34, CPC $4.20). Full report attached with priority tiers A/B/C.",
    },
    installSnippet: `import { AffitorClient } from '@affitor/sdk';\n\nconst affitor = new AffitorClient({ apiKey: process.env.AFFITOR_API_KEY });\n\nconst result = await affitor.run('keyword-gap-analyzer', {\n  domain: 'https://yoursite.com',\n  competitor1: 'https://competitor.com',\n  niche: 'email marketing tools',\n});\n\nconsole.log(result.gaps);`,
    avgRuntime: "12s",
    usageCount: 14203,
    featured: true,
  },
  {
    slug: "competitor-backlink-auditor",
    name: "Competitor Backlink Auditor",
    category: "Research",
    description: "Maps competitor backlink profiles to find replicable link-building opportunities.",
    longDescription: "Analyzes the full backlink landscape of up to 3 competitors, surfaces link-building patterns, domain authority distributions, and outreach targets you can replicate.",
    inputs: [
      { name: "competitor", type: "url", label: "Competitor Domain", placeholder: "https://competitor.com", required: true },
      { name: "depth", type: "select", label: "Analysis Depth", placeholder: "Standard", options: ["Quick (top 100)", "Standard (top 500)", "Deep (top 2000)"] },
    ],
    outputs: ["Backlink count", "Domain authority breakdown", "Outreach targets list", "Anchor text analysis"],
    sampleRun: {
      input: { competitor: "https://nerdwallet.com", depth: "Standard" },
      output: "Analyzed 500 backlinks. 73 high-DA (60+) linking domains identified. Top replicable source: Forbes contributor program. 12 guest post opportunities flagged.",
    },
    installSnippet: `const result = await affitor.run('competitor-backlink-auditor', {\n  competitor: 'https://competitor.com',\n  depth: 'Standard',\n});`,
    avgRuntime: "18s",
    usageCount: 9847,
    featured: true,
  },
  {
    slug: "niche-market-scanner",
    name: "Niche Market Scanner",
    category: "Research",
    description: "Evaluates affiliate niche viability using demand signals and competition density.",
    longDescription: "Combines Google Trends data, affiliate network payout benchmarks, and SERP competition signals to score any niche for affiliate potential before you commit.",
    inputs: [
      { name: "niche", type: "text", label: "Niche Topic", placeholder: "pet insurance", required: true },
      { name: "region", type: "select", label: "Target Region", placeholder: "United States", options: ["United States", "United Kingdom", "Canada", "Australia", "Global"] },
    ],
    outputs: ["Viability score (0-100)", "Market size estimate", "Top affiliate programs", "Competition density"],
    sampleRun: {
      input: { niche: "standing desks affiliate", region: "United States" },
      output: "Viability Score: 74/100. Market growing 23% YoY. Top programs: FlexiSpot (8% commission), Uplift Desk (5%), Fully (7%). Competition: Medium (16 strong players).",
    },
    installSnippet: `const result = await affitor.run('niche-market-scanner', {\n  niche: 'pet insurance',\n  region: 'United States',\n});`,
    avgRuntime: "9s",
    usageCount: 7621,
  },
  {
    slug: "serp-position-tracker",
    name: "SERP Position Tracker",
    category: "Research",
    description: "Monitors your affiliate content rankings across target keywords in real time.",
    longDescription: "Tracks SERP positions for your priority affiliate keywords, alerts on ranking drops, and correlates position changes with revenue impact.",
    inputs: [
      { name: "domain", type: "url", label: "Domain", placeholder: "https://yoursite.com", required: true },
      { name: "keywords", type: "text", label: "Keywords (comma-separated)", placeholder: "best vpn, vpn comparison, nordvpn review", required: true },
    ],
    outputs: ["Current positions", "7-day movement", "Revenue impact estimate", "Volatility alerts"],
    sampleRun: {
      input: { domain: "https://vpnadvice.io", keywords: "best vpn 2024, nordvpn review" },
      output: "Position updates: 'best vpn 2024' moved from #8 to #5 (+3). 'nordvpn review' stable at #2. Estimated monthly revenue impact: +$340.",
    },
    installSnippet: `const result = await affitor.run('serp-position-tracker', {\n  domain: 'https://yoursite.com',\n  keywords: 'best vpn, nordvpn review',\n});`,
    avgRuntime: "7s",
    usageCount: 11430,
  },
  {
    slug: "seasonal-trend-detector",
    name: "Seasonal Trend Detector",
    category: "Research",
    description: "Predicts seasonal demand spikes for affiliate products to time content drops perfectly.",
    longDescription: "Analyzes 36 months of historical search volume data to identify seasonal peaks, lead time recommendations, and optimal content publication windows.",
    inputs: [
      { name: "product", type: "text", label: "Product/Topic", placeholder: "outdoor grills", required: true },
      { name: "months_ahead", type: "number", label: "Forecast Horizon (months)", placeholder: "3" },
    ],
    outputs: ["Seasonal demand curve", "Peak period forecast", "Content timing recommendations", "YoY trend direction"],
    sampleRun: {
      input: { product: "air fryers", months_ahead: "2" },
      output: "Peak period: Nov 15 - Dec 28 (index 340 vs baseline 100). Publish content by Oct 20 for ranking lead time. YoY trend: +18% growth. Black Friday spike: +510 index.",
    },
    installSnippet: `const result = await affitor.run('seasonal-trend-detector', {\n  product: 'outdoor grills',\n  months_ahead: 3,\n});`,
    avgRuntime: "6s",
    usageCount: 5892,
  },
  {
    slug: "product-demand-forecaster",
    name: "Product Demand Forecaster",
    category: "Research",
    description: "Forecasts 90-day demand trajectory for affiliate products using market signals.",
    longDescription: "Uses a multi-signal model combining social mentions, Amazon BSR trends, Google Trends, and news sentiment to forecast product demand over the next 90 days.",
    inputs: [
      { name: "product_name", type: "text", label: "Product Name", placeholder: "Vitamix 5200 blender", required: true },
      { name: "asin", type: "text", label: "Amazon ASIN (optional)", placeholder: "B008H4SLV6" },
    ],
    outputs: ["90-day demand forecast", "Confidence interval", "Signal breakdown", "Price sensitivity estimate"],
    sampleRun: {
      input: { product_name: "Vitamix 5200", asin: "B008H4SLV6" },
      output: "90-day forecast: +12% demand increase. Confidence: 78%. Signals: Amazon BSR improving (rank 142 from 189), Reddit mentions +34%, News sentiment neutral.",
    },
    installSnippet: `const result = await affitor.run('product-demand-forecaster', {\n  product_name: 'Vitamix 5200 blender',\n  asin: 'B008H4SLV6',\n});`,
    avgRuntime: "11s",
    usageCount: 4231,
  },
  {
    slug: "audience-segment-profiler",
    name: "Audience Segment Profiler",
    category: "Research",
    description: "Builds detailed psychographic profiles of your highest-converting affiliate audience segments.",
    longDescription: "Analyzes engagement patterns, referral sources, and conversion paths to identify distinct audience segments and map them to optimal affiliate offers.",
    inputs: [
      { name: "niche", type: "text", label: "Niche", placeholder: "personal finance for millennials", required: true },
      { name: "primary_offer", type: "text", label: "Primary Affiliate Offer", placeholder: "investment app" },
    ],
    outputs: ["Audience personas", "Channel preferences", "Pain point map", "Offer-audience fit scores"],
    sampleRun: {
      input: { niche: "productivity tools", primary_offer: "project management software" },
      output: "3 segments identified: Remote Freelancers (42%), Team Leads at SMBs (35%), Side-Project Builders (23%). Highest LTV: Team Leads. Best channel: LinkedIn organic + email.",
    },
    installSnippet: `const result = await affitor.run('audience-segment-profiler', {\n  niche: 'personal finance for millennials',\n  primary_offer: 'investment app',\n});`,
    avgRuntime: "14s",
    usageCount: 3187,
  },
  {
    slug: "traffic-source-analyzer",
    name: "Traffic Source Analyzer",
    category: "Research",
    description: "Identifies which traffic sources drive the highest affiliate EPC for your niche.",
    longDescription: "Benchmarks EPC (earnings per click) by traffic source across your niche, helping you allocate effort to the channels with the best revenue-per-visitor ratios.",
    inputs: [
      { name: "niche", type: "text", label: "Affiliate Niche", placeholder: "web hosting affiliate", required: true },
    ],
    outputs: ["EPC by channel", "Traffic quality scores", "Top-performing source recommendations", "Cost-per-acquisition benchmarks"],
    sampleRun: {
      input: { niche: "web hosting affiliate" },
      output: "Top EPC channels: Email ($3.40/click), YouTube review ($2.80/click), Organic SEO ($1.90/click). Paid search EPC: $0.60. Recommendation: Double down on email list.",
    },
    installSnippet: `const result = await affitor.run('traffic-source-analyzer', {\n  niche: 'web hosting affiliate',\n});`,
    avgRuntime: "8s",
    usageCount: 6043,
  },
  {
    slug: "landing-page-cro-auditor",
    name: "Landing Page CRO Auditor",
    category: "Optimization",
    description: "Audits affiliate landing pages for CRO issues and returns prioritized fixes.",
    longDescription: "Evaluates page structure, CTA placement, social proof, load speed, and copy quality against proven CRO frameworks. Returns a ranked issue list with implementation effort estimates.",
    inputs: [
      { name: "url", type: "url", label: "Landing Page URL", placeholder: "https://yoursite.com/review/product", required: true },
    ],
    outputs: ["CRO score (0-100)", "Issue priority list", "Fix recommendations", "Estimated conversion lift"],
    sampleRun: {
      input: { url: "https://example.com/nordvpn-review" },
      output: "CRO Score: 61/100. Critical issues: No above-fold CTA (fix: add sticky button, +8% est. lift), Review date stale (fix: update to current year, +3% lift), Social proof below fold (fix: move testimonial block up, +5% lift).",
    },
    installSnippet: `const result = await affitor.run('landing-page-cro-auditor', {\n  url: 'https://yoursite.com/review/product',\n});`,
    avgRuntime: "10s",
    usageCount: 12891,
    featured: true,
  },
  {
    slug: "headline-split-tester",
    name: "Headline Split Tester",
    category: "Optimization",
    description: "Generates 10 headline variants ranked by predicted click-through rate.",
    longDescription: "Uses a trained model on headline performance data across 2M+ affiliate articles to generate and score headline variants by estimated CTR improvement.",
    inputs: [
      { name: "current_headline", type: "text", label: "Current Headline", placeholder: "Best VPN Services of 2024", required: true },
      { name: "product", type: "text", label: "Product/Topic", placeholder: "VPN services" },
      { name: "audience", type: "text", label: "Target Audience", placeholder: "privacy-conscious professionals" },
    ],
    outputs: ["10 ranked headline variants", "Predicted CTR scores", "Emotional trigger analysis", "SEO title length check"],
    sampleRun: {
      input: { current_headline: "Best VPN Services of 2024", product: "VPN services", audience: "remote workers" },
      output: "Top variant: 'The 7 VPNs Remote Workers Actually Trust in 2024' (predicted CTR: +23% vs current). Runner-up: 'Stop Using Shady VPNs — These 7 Actually Protect You' (+18%).",
    },
    installSnippet: `const result = await affitor.run('headline-split-tester', {\n  current_headline: 'Best VPN Services of 2024',\n  product: 'VPN services',\n  audience: 'remote workers',\n});`,
    avgRuntime: "5s",
    usageCount: 18743,
  },
  {
    slug: "cta-optimizer",
    name: "CTA Optimizer",
    category: "Optimization",
    description: "Rewrites affiliate CTA buttons and surrounding copy for maximum click-through.",
    longDescription: "Analyzes your current call-to-action text, placement context, and offer type to generate high-converting alternatives backed by conversion psychology principles.",
    inputs: [
      { name: "current_cta", type: "text", label: "Current CTA Text", placeholder: "Click Here to Get Started", required: true },
      { name: "offer_type", type: "select", label: "Offer Type", placeholder: "SaaS trial", options: ["SaaS trial", "Physical product", "Digital download", "Financial product", "Service"] },
      { name: "context", type: "text", label: "Surrounding Context", placeholder: "After a product review section" },
    ],
    outputs: ["5 CTA variants", "Urgency scores", "Value proposition clarity ratings", "A/B test recommendation"],
    sampleRun: {
      input: { current_cta: "Click Here to Get Started", offer_type: "SaaS trial", context: "After pricing section" },
      output: "Top variant: 'Start Free — No Card Required' (urgency: 7.2/10, clarity: 9.1/10). Alt: 'Try Free for 14 Days' (+16% est. CTR vs original). Recommended: run A/B on both.",
    },
    installSnippet: `const result = await affitor.run('cta-optimizer', {\n  current_cta: 'Click Here to Get Started',\n  offer_type: 'SaaS trial',\n  context: 'After a product review section',\n});`,
    avgRuntime: "4s",
    usageCount: 21047,
    featured: true,
  },
  {
    slug: "page-speed-scorer",
    name: "Page Speed Scorer",
    category: "Optimization",
    description: "Audits affiliate page load performance and returns affiliate-revenue-specific fix priorities.",
    longDescription: "Runs Core Web Vitals analysis with affiliate-specific weighting — prioritizing fixes that directly reduce bounce before the affiliate link is clicked.",
    inputs: [
      { name: "url", type: "url", label: "Page URL", placeholder: "https://yoursite.com/best-laptops", required: true },
      { name: "device", type: "select", label: "Device", placeholder: "Mobile", options: ["Mobile", "Desktop", "Both"] },
    ],
    outputs: ["CWV scores", "Affiliate-impact ranking of fixes", "Est. revenue recovery per fix", "Quick wins list"],
    sampleRun: {
      input: { url: "https://example.com/best-laptops", device: "Mobile" },
      output: "LCP: 4.2s (Poor). Top fix: Lazy-load images below fold (est. LCP improvement to 2.1s, revenue impact +$280/mo). CLS: 0.04 (Good). FID: 90ms (Needs improvement).",
    },
    installSnippet: `const result = await affitor.run('page-speed-scorer', {\n  url: 'https://yoursite.com/best-laptops',\n  device: 'Mobile',\n});`,
    avgRuntime: "13s",
    usageCount: 8234,
  },
  {
    slug: "email-sequence-optimizer",
    name: "Email Sequence Optimizer",
    category: "Optimization",
    description: "Analyzes and rewrites affiliate email sequences to increase open and conversion rates.",
    longDescription: "Reviews your full email nurture sequence for subject line quality, CTA placement, offer timing, and unsubscribe triggers. Returns a rewrite plan with A/B test variants.",
    inputs: [
      { name: "sequence_name", type: "text", label: "Sequence Name/Topic", placeholder: "SaaS tool promotion", required: true },
      { name: "emails", type: "text", label: "Email count in sequence", placeholder: "7" },
      { name: "current_open_rate", type: "number", label: "Current Open Rate (%)", placeholder: "22" },
    ],
    outputs: ["Sequence audit report", "Subject line rewrites", "Timing adjustments", "Predicted open rate improvement"],
    sampleRun: {
      input: { sequence_name: "VPN promotion series", emails: "5", current_open_rate: "19" },
      output: "Sequence issues: Email 2 subject too generic (-40% vs benchmark), Email 4 CTA buried. Rewrites provided. Predicted open rate: 28% (+47%). Consolidate emails 3+4 into one.",
    },
    installSnippet: `const result = await affitor.run('email-sequence-optimizer', {\n  sequence_name: 'SaaS tool promotion',\n  emails: 7,\n  current_open_rate: 22,\n});`,
    avgRuntime: "16s",
    usageCount: 5671,
  },
  {
    slug: "pixel-health-checker",
    name: "Pixel Health Checker",
    category: "Tracking",
    description: "Validates all tracking pixels fire correctly across your affiliate funnel pages.",
    longDescription: "Loads your funnel pages in a headless browser, intercepts network requests, and verifies that every tracking pixel fires at the correct event with correct parameters.",
    inputs: [
      { name: "funnel_url", type: "url", label: "Funnel Start URL", placeholder: "https://yoursite.com/landing", required: true },
      { name: "pixels", type: "text", label: "Pixel Types to Check", placeholder: "Facebook, Google, TikTok" },
    ],
    outputs: ["Pixel fire report", "Misfired events list", "Parameter validation", "Deduplication check"],
    sampleRun: {
      input: { funnel_url: "https://example.com/landing", pixels: "Facebook, Google" },
      output: "Facebook Pixel: PageView OK, AddToCart MISSING on step 2. Google Tag: All events firing. Recommendation: Add AddToCart event to /checkout step.",
    },
    installSnippet: `const result = await affitor.run('pixel-health-checker', {\n  funnel_url: 'https://yoursite.com/landing',\n  pixels: 'Facebook, Google, TikTok',\n});`,
    avgRuntime: "15s",
    usageCount: 9123,
  },
  {
    slug: "utm-parameter-builder",
    name: "UTM Parameter Builder",
    category: "Tracking",
    description: "Generates consistent, structured UTM parameters for your entire affiliate campaign.",
    longDescription: "Builds a complete UTM tagging framework for a campaign, enforces naming conventions, and outputs a spreadsheet-ready list of tagged URLs for every traffic source.",
    inputs: [
      { name: "base_url", type: "url", label: "Base URL", placeholder: "https://yoursite.com/offer", required: true },
      { name: "campaign_name", type: "text", label: "Campaign Name", placeholder: "black-friday-2024", required: true },
      { name: "sources", type: "text", label: "Traffic Sources", placeholder: "email, facebook, youtube, organic" },
    ],
    outputs: ["Tagged URLs by source", "UTM convention guide", "Tracking spreadsheet", "Analytics setup tips"],
    sampleRun: {
      input: { base_url: "https://example.com/deal", campaign_name: "cyber-monday", sources: "email, instagram, youtube" },
      output: "3 tagged URLs generated. Email: /deal?utm_source=email&utm_medium=newsletter&utm_campaign=cyber-monday. Full spreadsheet and naming guide attached.",
    },
    installSnippet: `const result = await affitor.run('utm-parameter-builder', {\n  base_url: 'https://yoursite.com/offer',\n  campaign_name: 'black-friday-2024',\n  sources: 'email, facebook, youtube',\n});`,
    avgRuntime: "3s",
    usageCount: 16304,
  },
  {
    slug: "attribution-model-analyzer",
    name: "Attribution Model Analyzer",
    category: "Tracking",
    description: "Compares last-click vs multi-touch attribution to find undervalued traffic sources.",
    longDescription: "Takes your conversion data and runs it through 5 attribution models (last-click, first-click, linear, time-decay, position-based) to reveal which channels are under- or over-credited.",
    inputs: [
      { name: "date_range", type: "select", label: "Date Range", placeholder: "Last 30 days", options: ["Last 7 days", "Last 30 days", "Last 90 days", "Custom"] },
      { name: "primary_channel", type: "text", label: "Primary Conversion Channel", placeholder: "email" },
    ],
    outputs: ["Attribution comparison table", "Under-credited channels", "Budget reallocation recommendation", "Revenue delta estimate"],
    sampleRun: {
      input: { date_range: "Last 30 days", primary_channel: "email" },
      output: "Email overcredited by 34% under last-click. Organic search undervalued by $2,300. YouTube assists 28% of conversions but gets 0 credit. Recommend: position-based model.",
    },
    installSnippet: `const result = await affitor.run('attribution-model-analyzer', {\n  date_range: 'Last 30 days',\n  primary_channel: 'email',\n});`,
    avgRuntime: "9s",
    usageCount: 4892,
  },
  {
    slug: "conversion-event-validator",
    name: "Conversion Event Validator",
    category: "Tracking",
    description: "Verifies that affiliate conversion events are passing correct data to your networks.",
    longDescription: "Simulates conversion flows and validates that each affiliate network receives accurate order values, product IDs, and click IDs to ensure commission accuracy.",
    inputs: [
      { name: "network", type: "select", label: "Affiliate Network", placeholder: "CJ Affiliate", options: ["CJ Affiliate", "ShareASale", "Impact", "Awin", "PartnerStack", "Rakuten"] },
      { name: "conversion_url", type: "url", label: "Thank You Page URL", placeholder: "https://yoursite.com/thank-you", required: true },
    ],
    outputs: ["Event fire validation", "Data accuracy report", "Click ID capture check", "Revenue discrepancy estimate"],
    sampleRun: {
      input: { network: "Impact", conversion_url: "https://example.com/order-complete" },
      output: "Impact pixel firing: PASS. Order value passing: PASS. Click ID captured: FAIL — missing clickid parameter in URL. Est. lost commissions: ~12% of conversions.",
    },
    installSnippet: `const result = await affitor.run('conversion-event-validator', {\n  network: 'Impact',\n  conversion_url: 'https://yoursite.com/thank-you',\n});`,
    avgRuntime: "11s",
    usageCount: 7203,
  },
  {
    slug: "funnel-drop-off-detector",
    name: "Funnel Drop-Off Detector",
    category: "Tracking",
    description: "Identifies the exact funnel steps bleeding the most affiliate revenue.",
    longDescription: "Maps conversion rates at each funnel step and compares against niche benchmarks to pinpoint which transitions have the highest revenue-per-visitor recovery potential.",
    inputs: [
      { name: "funnel_urls", type: "text", label: "Funnel Steps (comma-separated URLs)", placeholder: "https://site.com/landing, /offer, /checkout, /thank-you", required: true },
    ],
    outputs: ["Step-by-step conversion rates", "Benchmark comparison", "Revenue bleed amount", "Prioritized fix list"],
    sampleRun: {
      input: { funnel_urls: "https://example.com/landing, /offer, /checkout, /thank-you" },
      output: "Biggest drop: Landing to Offer page (68% drop, vs 45% benchmark). Revenue bleed: $4,200/mo. Root cause: offer page loads in 5.8s on mobile. Fix load time for estimated $2,800/mo recovery.",
    },
    installSnippet: `const result = await affitor.run('funnel-drop-off-detector', {\n  funnel_urls: 'https://site.com/landing,/offer,/checkout,/thank-you',\n});`,
    avgRuntime: "14s",
    usageCount: 6718,
    featured: true,
  },
  {
    slug: "blog-post-brief-generator",
    name: "Blog Post Brief Generator",
    category: "Content",
    description: "Generates SEO-structured content briefs for high-converting affiliate reviews and roundups.",
    longDescription: "Creates a complete writer brief including headline hierarchy, target keywords, competitor content gaps, CTA placement recommendations, and word count targets optimized for affiliate conversion.",
    inputs: [
      { name: "topic", type: "text", label: "Article Topic", placeholder: "best project management software for freelancers", required: true },
      { name: "target_keyword", type: "text", label: "Primary Keyword", placeholder: "project management software freelancers" },
      { name: "article_type", type: "select", label: "Article Type", placeholder: "Roundup review", options: ["Roundup review", "Single product review", "Comparison", "Tutorial", "Listicle"] },
    ],
    outputs: ["Full content brief", "H1/H2/H3 structure", "Keyword placement guide", "Affiliate CTA placement map"],
    sampleRun: {
      input: { topic: "best VPN for streaming", target_keyword: "best VPN streaming", article_type: "Roundup review" },
      output: "Brief generated: H1 'The 8 Best VPNs for Streaming in 2024 (Tested on Netflix)'. 7 H2 sections mapped. Target: 3,200 words. CTA placements: intro, post-comparison table, conclusion. 3 affiliate links max recommended.",
    },
    installSnippet: `const result = await affitor.run('blog-post-brief-generator', {\n  topic: 'best project management software for freelancers',\n  target_keyword: 'project management tools freelancers',\n  article_type: 'Roundup review',\n});`,
    avgRuntime: "8s",
    usageCount: 23541,
    featured: true,
  },
  {
    slug: "product-review-synthesizer",
    name: "Product Review Synthesizer",
    category: "Content",
    description: "Aggregates real customer reviews into balanced, credible affiliate review content.",
    longDescription: "Scrapes verified review platforms (Amazon, G2, Trustpilot, Reddit) and synthesizes themes into balanced pro/con analysis you can build honest affiliate content around.",
    inputs: [
      { name: "product_name", type: "text", label: "Product Name", placeholder: "Ahrefs SEO tool", required: true },
      { name: "review_sources", type: "text", label: "Review Sources", placeholder: "Amazon, G2, Reddit, Trustpilot" },
    ],
    outputs: ["Top pros (quoted)", "Top cons (quoted)", "User sentiment score", "Unique differentiators", "Ideal buyer profile"],
    sampleRun: {
      input: { product_name: "ConvertKit email marketing", review_sources: "G2, Reddit, Trustpilot" },
      output: "Analyzed 847 reviews. Top pros: Visual automation builder, Creator-focused features. Top cons: Price jumps steeply at 1000 subscribers, Limited template library. Ideal buyer: Bloggers monetizing via courses.",
    },
    installSnippet: `const result = await affitor.run('product-review-synthesizer', {\n  product_name: 'Ahrefs SEO tool',\n  review_sources: 'Amazon, G2, Reddit, Trustpilot',\n});`,
    avgRuntime: "19s",
    usageCount: 8932,
  },
  {
    slug: "comparison-table-builder",
    name: "Comparison Table Builder",
    category: "Content",
    description: "Builds affiliate comparison tables with structured data markup from a product list.",
    longDescription: "Takes a list of competing products and generates a fully structured HTML comparison table with affiliate link slots, feature checkmarks, and JSON-LD schema markup for rich snippets.",
    inputs: [
      { name: "products", type: "text", label: "Products to Compare (comma-separated)", placeholder: "ClickFunnels, Kartra, GoHighLevel", required: true },
      { name: "comparison_criteria", type: "text", label: "Comparison Criteria", placeholder: "Price, Ease of use, Templates, Support, Integrations" },
    ],
    outputs: ["HTML comparison table", "JSON-LD schema", "Mobile-responsive CSS", "Affiliate link slots"],
    sampleRun: {
      input: { products: "Jasper AI, Copy.ai, Writesonic", comparison_criteria: "Price, Templates, Integrations, Output Quality" },
      output: "Comparison table generated: 3 columns, 4 criteria rows, schema markup included. Jasper recommended (best overall badge added). Ready to paste into WordPress/HTML editor.",
    },
    installSnippet: `const result = await affitor.run('comparison-table-builder', {\n  products: 'ClickFunnels, Kartra, GoHighLevel',\n  comparison_criteria: 'Price, Templates, Support',\n});`,
    avgRuntime: "7s",
    usageCount: 11203,
  },
  {
    slug: "email-newsletter-composer",
    name: "Email Newsletter Composer",
    category: "Content",
    description: "Writes high-converting affiliate email newsletters with natural product placements.",
    longDescription: "Composes email newsletters that balance value content with affiliate promotions. Uses a proprietary value-to-pitch ratio framework to keep subscribers engaged while driving clicks.",
    inputs: [
      { name: "topic", type: "text", label: "Newsletter Topic", placeholder: "productivity tools for 2024", required: true },
      { name: "affiliate_product", type: "text", label: "Affiliate Product to Feature", placeholder: "Notion" },
      { name: "tone", type: "select", label: "Tone", placeholder: "Professional", options: ["Conversational", "Professional", "Opinionated", "Educational", "Story-driven"] },
    ],
    outputs: ["Full email draft", "Subject line (3 variants)", "Preview text", "Placement score"],
    sampleRun: {
      input: { topic: "AI tools changing my workflow", affiliate_product: "Notion AI", tone: "Conversational" },
      output: "Email written: 420 words, value-to-pitch ratio 70/30. Subject variants: 'The AI tool I use every morning', 'How I cut meeting prep by 40%', 'Honest take on Notion AI after 3 months'. Placement score: 8.4/10.",
    },
    installSnippet: `const result = await affitor.run('email-newsletter-composer', {\n  topic: 'productivity tools for 2024',\n  affiliate_product: 'Notion',\n  tone: 'Conversational',\n});`,
    avgRuntime: "11s",
    usageCount: 14892,
  },
  {
    slug: "affiliate-disclosure-generator",
    name: "Affiliate Disclosure Generator",
    category: "Compliance",
    description: "Generates FTC-compliant affiliate disclosure language tailored to your content format.",
    longDescription: "Creates customized disclosure statements for blog posts, YouTube descriptions, social media, email newsletters, and podcasts that meet FTC and ASA standards.",
    inputs: [
      { name: "content_format", type: "select", label: "Content Format", placeholder: "Blog post", options: ["Blog post", "YouTube video", "Instagram post", "Email newsletter", "Podcast", "TikTok"] },
      { name: "relationship_type", type: "select", label: "Relationship Type", placeholder: "Affiliate commission", options: ["Affiliate commission", "Sponsored content", "Free product received", "Both affiliate + sponsored"] },
    ],
    outputs: ["Disclosure statement", "Placement guidance", "Compliance checklist", "Format-specific variants"],
    sampleRun: {
      input: { content_format: "Blog post", relationship_type: "Affiliate commission" },
      output: "Disclosure: 'This post contains affiliate links. If you purchase through these links, I may earn a commission at no extra cost to you.' Placement: top of post, before first link. FTC compliance: PASS.",
    },
    installSnippet: `const result = await affitor.run('affiliate-disclosure-generator', {\n  content_format: 'Blog post',\n  relationship_type: 'Affiliate commission',\n});`,
    avgRuntime: "3s",
    usageCount: 31847,
    featured: true,
  },
  {
    slug: "ftc-disclosure-checker",
    name: "FTC Disclosure Checker",
    category: "Compliance",
    description: "Audits your content for FTC disclosure compliance across all affiliate placements.",
    longDescription: "Crawls a URL or content block and flags every affiliate link that lacks a proper, clear, and conspicuous disclosure. Returns a compliance report with fix locations.",
    inputs: [
      { name: "url", type: "url", label: "Content URL", placeholder: "https://yoursite.com/review", required: true },
    ],
    outputs: ["Compliance score", "Missing disclosures list", "Fix locations", "FTC violation risk level"],
    sampleRun: {
      input: { url: "https://example.com/best-hosting-review" },
      output: "Compliance Score: 72/100. Issues: 3 affiliate links before disclosure (lines 4, 8, 14). Disclosure present but not 'clear and conspicuous' (font too small). Risk level: Medium.",
    },
    installSnippet: `const result = await affitor.run('ftc-disclosure-checker', {\n  url: 'https://yoursite.com/review',\n});`,
    avgRuntime: "8s",
    usageCount: 19023,
  },
  {
    slug: "gdpr-consent-validator",
    name: "GDPR Consent Validator",
    category: "Compliance",
    description: "Validates that your affiliate site properly obtains and logs GDPR-compliant consent.",
    longDescription: "Checks cookie consent mechanisms, privacy policy completeness, data processor disclosures, and consent logging procedures against GDPR and ePrivacy Directive requirements.",
    inputs: [
      { name: "url", type: "url", label: "Site URL", placeholder: "https://yoursite.com", required: true },
      { name: "target_region", type: "select", label: "Target Region", placeholder: "EU/EEA", options: ["EU/EEA", "UK", "Both EU and UK", "Global"] },
    ],
    outputs: ["GDPR compliance score", "Missing elements list", "Consent mechanism audit", "Priority fix order"],
    sampleRun: {
      input: { url: "https://example.com", target_region: "EU/EEA" },
      output: "GDPR Score: 58/100. Missing: Legitimate interest documentation, Data retention policy, 3rd-party processor list (Google Analytics, Facebook Pixel not disclosed). Priority fix: Add processor disclosure.",
    },
    installSnippet: `const result = await affitor.run('gdpr-consent-validator', {\n  url: 'https://yoursite.com',\n  target_region: 'EU/EEA',\n});`,
    avgRuntime: "12s",
    usageCount: 8412,
  },
  {
    slug: "affiliate-link-validator",
    name: "Affiliate Link Validator",
    category: "Compliance",
    description: "Crawls your site and verifies all affiliate links are active, correctly tagged, and non-broken.",
    longDescription: "Performs a full site crawl to identify broken affiliate links, expired offers, missing tracking parameters, and redirect chains that lose attribution.",
    inputs: [
      { name: "site_url", type: "url", label: "Site URL", placeholder: "https://yoursite.com", required: true },
      { name: "affiliate_domains", type: "text", label: "Affiliate Domains to Check", placeholder: "shareasale.com, impact.com, cj.com" },
    ],
    outputs: ["Broken link count", "Expired offer list", "Redirect chain report", "Missing parameter list", "Est. revenue at risk"],
    sampleRun: {
      input: { site_url: "https://example.com", affiliate_domains: "shareasale.com, cj.com" },
      output: "Scanned 342 affiliate links. 14 broken, 6 redirect chains (losing click attribution), 3 expired offers. Est. revenue at risk: $890/mo. Fix list attached sorted by revenue impact.",
    },
    installSnippet: `const result = await affitor.run('affiliate-link-validator', {\n  site_url: 'https://yoursite.com',\n  affiliate_domains: 'shareasale.com, impact.com',\n});`,
    avgRuntime: "22s",
    usageCount: 13291,
    featured: true,
  },
  {
    slug: "spam-score-checker",
    name: "Spam Score Checker",
    category: "Compliance",
    description: "Tests affiliate emails for spam filter triggers before sending to your list.",
    longDescription: "Runs your email through 23 spam filter engines, checks SPF/DKIM/DMARC configuration, and scores the email on deliverability with actionable fixes.",
    inputs: [
      { name: "subject_line", type: "text", label: "Subject Line", placeholder: "My honest review of Product X", required: true },
      { name: "email_body", type: "text", label: "Email Body (paste or URL)", placeholder: "Paste email content here..." },
      { name: "sender_domain", type: "url", label: "Sender Domain", placeholder: "https://yourdomain.com" },
    ],
    outputs: ["Spam score (0-10)", "Filter trigger list", "DMARC/SPF/DKIM status", "Deliverability grade"],
    sampleRun: {
      input: { subject_line: "LIMITED TIME: 50% off - Act Now!", email_body: "...", sender_domain: "https://example.com" },
      output: "Spam Score: 7.2/10 (HIGH RISK). Triggers: 'LIMITED TIME', 'Act Now', 'CAPS in subject' (3 flags). SPF: PASS, DKIM: FAIL. Fix DKIM to reduce score to ~4.1.",
    },
    installSnippet: `const result = await affitor.run('spam-score-checker', {\n  subject_line: 'My honest review of Product X',\n  email_body: 'Email content...',\n  sender_domain: 'https://yourdomain.com',\n});`,
    avgRuntime: "6s",
    usageCount: 17834,
  },
  {
    slug: "a-b-test-designer",
    name: "A/B Test Designer",
    category: "Optimization",
    description: "Designs statistically valid A/B tests for your affiliate pages with sample size calculators.",
    longDescription: "Generates a complete A/B test plan including hypothesis, control and variant definitions, minimum detectable effect, required sample size, and success metrics.",
    inputs: [
      { name: "page_url", type: "url", label: "Page URL", placeholder: "https://yoursite.com/review", required: true },
      { name: "hypothesis", type: "text", label: "What do you want to test?", placeholder: "Moving the CTA above the fold will increase clicks" },
      { name: "current_cr", type: "number", label: "Current Conversion Rate (%)", placeholder: "3.2" },
    ],
    outputs: ["Test plan document", "Required sample size", "Duration estimate", "Success metrics", "Statistical power report"],
    sampleRun: {
      input: { page_url: "https://example.com/review", hypothesis: "Sticky CTA bar will increase affiliate clicks", current_cr: "3.2" },
      output: "Test plan: Control (no sticky bar) vs Variant (sticky CTA). Minimum detectable effect: 0.6% absolute CR lift. Required sample: 4,200 visitors per variant. Estimated duration: 11 days at current traffic.",
    },
    installSnippet: `const result = await affitor.run('a-b-test-designer', {\n  page_url: 'https://yoursite.com/review',\n  hypothesis: 'Moving CTA above fold increases clicks',\n  current_cr: 3.2,\n});`,
    avgRuntime: "5s",
    usageCount: 6834,
  },
  {
    slug: "content-calendar-planner",
    name: "Content Calendar Planner",
    category: "Content",
    description: "Builds a 90-day affiliate content calendar timed to seasonal revenue peaks.",
    longDescription: "Generates a prioritized content publishing calendar that aligns article topics, affiliate promotions, and email sequences with seasonal buying patterns in your niche.",
    inputs: [
      { name: "niche", type: "text", label: "Niche", placeholder: "personal finance", required: true },
      { name: "primary_programs", type: "text", label: "Primary Affiliate Programs", placeholder: "Robinhood, Acorns, Personal Capital" },
      { name: "start_month", type: "select", label: "Calendar Start Month", placeholder: "January", options: ["January","February","March","April","May","June","July","August","September","October","November","December"] },
    ],
    outputs: ["90-day content calendar", "Publish timing recommendations", "Promotion windows", "Revenue forecast by month"],
    sampleRun: {
      input: { niche: "home office gear", primary_programs: "Amazon Associates, Herman Miller affiliate", start_month: "October" },
      output: "Calendar generated: 24 articles over 90 days. Focus Oct: WFH setup guides (pre-Black Friday). Nov: Black Friday deal roundups (peak revenue window). Dec: Gift guides. Projected Q4 revenue: +$4,200 vs Q3.",
    },
    installSnippet: `const result = await affitor.run('content-calendar-planner', {\n  niche: 'personal finance',\n  primary_programs: 'Robinhood, Acorns, Personal Capital',\n  start_month: 'January',\n});`,
    avgRuntime: "10s",
    usageCount: 7293,
  },
];

export function getSkillBySlug(slug: string): Skill | undefined {
  return SKILLS.find((s) => s.slug === slug);
}

export function getSkillsByCategory(category: SkillCategory): Skill[] {
  return SKILLS.filter((s) => s.category === category);
}

export function getFeaturedSkills(): Skill[] {
  return SKILLS.filter((s) => s.featured);
}

export const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Research: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  Optimization: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Tracking: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Content: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Compliance: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

export const CATEGORY_ICONS: Record<SkillCategory, string> = {
  Research: "search",
  Optimization: "zap",
  Tracking: "bar-chart-2",
  Content: "file-text",
  Compliance: "shield",
};
