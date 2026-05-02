"""Seed 50+ affiliate marketing skills across 5 categories."""
import json
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from api.models import Skill

SKILLS = [
    # ── RESEARCH (12) ──────────────────────────────────────────────────────
    {"slug": "trending-products", "name": "Trending Products Finder", "category": "Research", "tags": "trends,products,research",
     "description": "Discover trending affiliate products in any niche right now.",
     "prompt_template": "You are an expert affiliate marketer. Find 10 trending products in the {{niche}} niche. For each product include: name, why it's trending, estimated EPC, top networks carrying it. Be specific and data-driven.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text", "placeholder": "e.g. fitness, finance, pets"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "competitor-analysis", "name": "Competitor Analysis", "category": "Research", "tags": "competitor,analysis,research",
     "description": "Break down a competitor affiliate site's strategy.",
     "prompt_template": "Analyze the affiliate marketing strategy for {{competitor_url}}. Cover: content angle, monetization methods, likely top offers, SEO strategy, social presence, estimated traffic sources, and gaps you could exploit. Output structured markdown.",
     "input_schema_json": json.dumps([{"key": "competitor_url", "label": "Competitor URL", "type": "text", "placeholder": "https://example.com"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "keyword-gaps", "name": "Keyword Gap Finder", "category": "Research", "tags": "keywords,seo,gaps,research",
     "description": "Find high-value keyword gaps for your affiliate niche.",
     "prompt_template": "Identify 20 high-value long-tail keyword gaps for an affiliate site in the {{niche}} niche targeting {{audience}}. Include: keyword, search intent, difficulty estimate (low/med/high), monetization angle, and content format recommendation.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}, {"key": "audience", "label": "Target Audience", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "niche-finder", "name": "Profitable Niche Finder", "category": "Research", "tags": "niche,profitability,research",
     "description": "Discover untapped profitable niches for affiliate marketing.",
     "prompt_template": "Suggest 8 untapped profitable affiliate niches based on the interest area: {{interest}}. For each: niche name, audience size, top affiliate programs, average commission, competition level, content ideas, and why it's underserved.",
     "input_schema_json": json.dumps([{"key": "interest", "label": "Broad Interest Area", "type": "text", "placeholder": "e.g. health, tech, home"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "offer-comparison", "name": "Affiliate Offer Comparison", "category": "Research", "tags": "offers,comparison,research",
     "description": "Compare affiliate offers side-by-side across networks.",
     "prompt_template": "Compare affiliate offers for {{product_type}} across major networks (Amazon, ShareASale, CJ, ClickBank, Impact). Include: commission rates, cookie duration, EPC benchmarks, payout frequency, and which to prioritize for {{traffic_source}} traffic.",
     "input_schema_json": json.dumps([{"key": "product_type", "label": "Product Type", "type": "text"}, {"key": "traffic_source", "label": "Traffic Source", "type": "text", "placeholder": "e.g. SEO, paid ads, email"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "audience-persona", "name": "Buyer Persona Builder", "category": "Research", "tags": "audience,persona,research",
     "description": "Create a detailed buyer persona for your affiliate audience.",
     "prompt_template": "Build a detailed buyer persona for someone likely to purchase {{product}} via an affiliate recommendation. Include: demographics, psychographics, pain points, objections, buying triggers, preferred content format, and platforms they use.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product / Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "seasonality-planner", "name": "Seasonal Campaign Planner", "category": "Research", "tags": "seasonal,calendar,research",
     "description": "Plan affiliate campaigns around seasonal buying spikes.",
     "prompt_template": "Create a 12-month seasonal affiliate campaign calendar for the {{niche}} niche. For each month: top buying moments, recommended offers, content angles, and traffic strategy. Highlight Q4 opportunities.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "program-scout", "name": "Affiliate Program Scout", "category": "Research", "tags": "programs,networks,research",
     "description": "Find the best affiliate programs for any niche.",
     "prompt_template": "List the top 15 affiliate programs for {{niche}}. Include: program name, network, commission rate, cookie window, average order value, payout method, approval difficulty, and a pros/cons summary.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "content-gap", "name": "Content Gap Analyzer", "category": "Research", "tags": "content,gaps,research",
     "description": "Identify content gaps your competitors haven't covered.",
     "prompt_template": "For an affiliate site in {{niche}}, identify 15 content gaps that top competitors haven't addressed. For each gap: topic, search intent, target keyword phrase, recommended format, and monetization hook.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "price-point-analyzer", "name": "Price Point Analyzer", "category": "Research", "tags": "pricing,research,epc",
     "description": "Find the optimal price point for maximum affiliate EPC.",
     "prompt_template": "Analyze optimal price points for affiliate products in {{niche}}. What price ranges convert best? Which price anchors work? How does price affect EPC vs commission? Give actionable recommendations for {{traffic_type}} traffic.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}, {"key": "traffic_type", "label": "Traffic Type", "type": "text", "placeholder": "e.g. cold, warm, retargeted"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "social-trend-spy", "name": "Social Trend Spy", "category": "Research", "tags": "social,trends,viral,research",
     "description": "Spot viral social trends to capitalize on as an affiliate.",
     "prompt_template": "Identify 10 current social media trends in {{niche}} that affiliate marketers can capitalize on. For each: trend description, best platforms, content angle, product tie-in, and urgency window.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "roi-calculator-builder", "name": "ROI Calculator Builder", "category": "Research", "tags": "roi,calculator,research",
     "description": "Build an ROI model for your affiliate campaigns.",
     "prompt_template": "Create a detailed ROI projection model for an affiliate campaign in {{niche}} with {{budget}} budget, targeting {{traffic_source}}. Include: estimated clicks, conversion rate, EPC, net profit, break-even point, and scale scenarios.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}, {"key": "budget", "label": "Budget ($)", "type": "text"}, {"key": "traffic_source", "label": "Traffic Source", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    # ── CONTENT (12) ───────────────────────────────────────────────────────
    {"slug": "review-writer", "name": "Product Review Writer", "category": "Content", "tags": "review,content,writing",
     "description": "Write a compelling, SEO-optimized affiliate product review.",
     "prompt_template": "Write a detailed, honest affiliate product review for {{product_name}}. Include: intro hook, who it's for, key features (pros & cons), comparison to alternatives, pricing analysis, verdict, and a strong CTA. Target keyword: {{keyword}}. Tone: {{tone}}.",
     "input_schema_json": json.dumps([{"key": "product_name", "label": "Product Name", "type": "text"}, {"key": "keyword", "label": "Target Keyword", "type": "text"}, {"key": "tone", "label": "Tone", "type": "text", "placeholder": "e.g. professional, conversational"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "comparison-table", "name": "Comparison Table Generator", "category": "Content", "tags": "comparison,table,content",
     "description": "Generate a conversion-optimized product comparison table.",
     "prompt_template": "Create a detailed comparison table for the top 5 products in {{category}}. Columns: Product, Price, Key Features, Pros, Cons, Rating, Best For, Affiliate Link placeholder. Add a recommendation summary paragraph after the table.",
     "input_schema_json": json.dumps([{"key": "category", "label": "Product Category", "type": "text", "placeholder": "e.g. best VPN services, budget laptops"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "email-sequence", "name": "Email Sequence Writer", "category": "Content", "tags": "email,sequence,content",
     "description": "Write a complete affiliate email nurture sequence.",
     "prompt_template": "Write a {{num_emails}}-email affiliate marketing sequence for {{product}} targeting {{audience}}. Each email needs: subject line, preview text, body, and CTA. Progression: problem awareness → solution → proof → offer → urgency.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product / Offer", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}, {"key": "num_emails", "label": "Number of Emails", "type": "text", "placeholder": "5"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "social-hook", "name": "Social Media Hook Generator", "category": "Content", "tags": "social,hooks,content",
     "description": "Generate scroll-stopping social hooks for affiliate promotions.",
     "prompt_template": "Write 15 high-converting social media hooks for promoting {{product}} to {{audience}}. Include hooks for: curiosity, pain point, transformation, social proof, and urgency angles. Format for {{platform}}.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product / Offer", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}, {"key": "platform", "label": "Platform", "type": "text", "placeholder": "e.g. Instagram, TikTok, Twitter"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "listicle-writer", "name": "Listicle Article Writer", "category": "Content", "tags": "listicle,content,seo",
     "description": "Write a top-10 style affiliate listicle that ranks and converts.",
     "prompt_template": "Write a complete SEO-optimized 'Best {{num}} {{product_type}}' listicle article. Include: intro (hook + promise), each item with description/pros/cons/who-it's-for, comparison summary, buying guide section, FAQ, and conclusion with CTA. Target: {{keyword}}.",
     "input_schema_json": json.dumps([{"key": "product_type", "label": "Product Type", "type": "text"}, {"key": "num", "label": "Number of Items", "type": "text", "placeholder": "10"}, {"key": "keyword", "label": "Target Keyword", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "youtube-script", "name": "YouTube Review Script", "category": "Content", "tags": "youtube,video,script,content",
     "description": "Write a YouTube affiliate review script optimized for watch time.",
     "prompt_template": "Write a YouTube video script reviewing {{product}} for {{audience}}. Structure: hook (0-30s), problem setup, product intro, deep dive features, live demo notes, comparison, pricing, verdict, CTA, and outro. Include b-roll suggestions.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product", "type": "text"}, {"key": "audience", "label": "Target Audience", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "ad-copy-writer", "name": "Paid Ad Copy Writer", "category": "Content", "tags": "ads,copy,paid,content",
     "description": "Write high-converting paid ad copy for affiliate offers.",
     "prompt_template": "Write 5 variations of {{ad_type}} ad copy for {{offer}} targeting {{audience}}. Include: headline, body, CTA. Cover angles: problem, solution, social proof, urgency, curiosity. Comply with affiliate advertising guidelines.",
     "input_schema_json": json.dumps([{"key": "offer", "label": "Offer / Product", "type": "text"}, {"key": "audience", "label": "Target Audience", "type": "text"}, {"key": "ad_type", "label": "Ad Type", "type": "text", "placeholder": "e.g. Facebook, Google, native"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "pin-description", "name": "Pinterest Pin Description Writer", "category": "Content", "tags": "pinterest,content,social",
     "description": "Write SEO-rich Pinterest pin descriptions for affiliate products.",
     "prompt_template": "Write 10 Pinterest pin descriptions for {{product}} affiliate content. Each should be 150-300 characters, include keywords naturally, have a strong hook, and a soft CTA. Target keywords: {{keywords}}.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product / Niche", "type": "text"}, {"key": "keywords", "label": "Target Keywords", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "bridge-page-copy", "name": "Bridge Page Copywriter", "category": "Content", "tags": "bridge,landing,copy,content",
     "description": "Write a high-converting affiliate bridge page.",
     "prompt_template": "Write a complete affiliate bridge page for {{offer}} targeting {{audience}} coming from {{traffic_source}}. Include: attention headline, personal story/intro, problem agitation, solution teaser, social proof, CTA button copy, and urgency element.",
     "input_schema_json": json.dumps([{"key": "offer", "label": "Affiliate Offer", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}, {"key": "traffic_source", "label": "Traffic Source", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "podcast-outline", "name": "Podcast Episode Outline", "category": "Content", "tags": "podcast,content,audio",
     "description": "Create a podcast episode outline with affiliate integration.",
     "prompt_template": "Create a podcast episode outline for {{topic}} that naturally integrates affiliate promotions for {{product}}. Include: episode title, hook, 5-7 segments with talking points, natural sponsor/affiliate mentions (not salesy), and outro CTA.",
     "input_schema_json": json.dumps([{"key": "topic", "label": "Episode Topic", "type": "text"}, {"key": "product", "label": "Product to Promote", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "newsletter-edition", "name": "Newsletter Edition Writer", "category": "Content", "tags": "newsletter,email,content",
     "description": "Write an affiliate-monetized newsletter edition.",
     "prompt_template": "Write a complete newsletter edition for {{niche}} audience. Include: catchy subject line, personal opener, 2-3 value-packed sections, naturally integrated affiliate recommendation for {{product}}, and closing note. Tone: {{tone}}.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}, {"key": "product", "label": "Product to Feature", "type": "text"}, {"key": "tone", "label": "Tone", "type": "text", "placeholder": "e.g. friendly, authoritative"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "tiktok-script", "name": "TikTok Affiliate Script", "category": "Content", "tags": "tiktok,video,script,content",
     "description": "Write a viral TikTok script for affiliate product promotions.",
     "prompt_template": "Write 3 TikTok video scripts (30-60 seconds each) for promoting {{product}} to {{audience}}. Each script: hook (first 3s), story/demo, reveal, CTA. Include text overlay suggestions and trending sound recommendations.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    # ── OPTIMIZATION (10) ──────────────────────────────────────────────────
    {"slug": "cta-rewriter", "name": "CTA Rewriter", "category": "Optimization", "tags": "cta,conversion,optimization",
     "description": "Rewrite weak CTAs into high-converting action triggers.",
     "prompt_template": "Rewrite the following CTA to maximize clicks and conversions: '{{original_cta}}'. Provide 10 alternative versions across angles: urgency, benefit, curiosity, social proof, risk-reversal. Context: {{context}}.",
     "input_schema_json": json.dumps([{"key": "original_cta", "label": "Original CTA", "type": "textarea"}, {"key": "context", "label": "Page / Campaign Context", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "landing-page-audit", "name": "Landing Page Audit", "category": "Optimization", "tags": "landing-page,audit,optimization",
     "description": "Audit your affiliate landing page for conversion killers.",
     "prompt_template": "Audit this affiliate landing page description/copy for conversion issues: {{page_content}}. Check: headline clarity, value proposition, trust signals, CTA placement, social proof, objection handling, mobile UX, load speed hints, and compliance. Give a scored report (0-10) and prioritized fixes.",
     "input_schema_json": json.dumps([{"key": "page_content", "label": "Landing Page Content / URL", "type": "textarea"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "ab-test-ideator", "name": "A/B Test Ideator", "category": "Optimization", "tags": "ab-test,testing,optimization",
     "description": "Generate A/B test hypotheses for your affiliate funnel.",
     "prompt_template": "Generate 15 A/B test hypotheses for an affiliate {{funnel_stage}} for {{product}}. For each: what to test, control vs variant, hypothesis, expected impact (low/med/high), and how to measure success.",
     "input_schema_json": json.dumps([{"key": "funnel_stage", "label": "Funnel Stage", "type": "text", "placeholder": "e.g. landing page, email, bridge page"}, {"key": "product", "label": "Product / Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "headline-optimizer", "name": "Headline Optimizer", "category": "Optimization", "tags": "headline,copy,optimization",
     "description": "Generate and score affiliate headlines for maximum CTR.",
     "prompt_template": "Generate 20 headline variations for an affiliate article/ad about {{topic}}. Score each on: clarity, curiosity, benefit, urgency (1-10 each). Include power words and numbers where effective. Identify the top 3 with reasoning.",
     "input_schema_json": json.dumps([{"key": "topic", "label": "Topic / Product", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "funnel-mapper", "name": "Affiliate Funnel Mapper", "category": "Optimization", "tags": "funnel,strategy,optimization",
     "description": "Map out your complete affiliate funnel with optimization points.",
     "prompt_template": "Design a complete affiliate marketing funnel for {{product}} targeting {{audience}} via {{traffic_source}}. Map: awareness → consideration → decision → post-purchase. Include touchpoints, content, offers, retargeting, and key metrics at each stage.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product / Offer", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}, {"key": "traffic_source", "label": "Primary Traffic Source", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "email-subject-optimizer", "name": "Email Subject Line Optimizer", "category": "Optimization", "tags": "email,subject-line,optimization",
     "description": "Optimize email subject lines for maximum open rates.",
     "prompt_template": "Rewrite and generate 20 subject line variations for an affiliate email about {{topic}} to {{audience}}. Include: curiosity, benefit, urgency, personalization, question, and numbers-based angles. Flag any spam-trigger words to avoid.",
     "input_schema_json": json.dumps([{"key": "topic", "label": "Email Topic / Offer", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "conversion-script", "name": "Conversion Rate Optimizer", "category": "Optimization", "tags": "cro,conversion,optimization",
     "description": "Identify and fix conversion blockers in your affiliate content.",
     "prompt_template": "Analyze this affiliate content for conversion blockers: {{content}}. Identify: trust issues, unclear CTAs, missing proof elements, objection gaps, and friction points. Provide a prioritized action plan with specific rewrites.",
     "input_schema_json": json.dumps([{"key": "content", "label": "Affiliate Content", "type": "textarea"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "upsell-designer", "name": "Upsell Flow Designer", "category": "Optimization", "tags": "upsell,funnel,optimization",
     "description": "Design an upsell sequence to maximize affiliate revenue.",
     "prompt_template": "Design a post-click upsell flow for someone who just clicked an affiliate link for {{product}}. Include: confirmation page content, immediate upsell offer, downsell, email follow-up sequence (3 emails), and retargeting angles.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Main Affiliate Product", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "speed-audit", "name": "Page Speed & UX Audit", "category": "Optimization", "tags": "speed,ux,optimization",
     "description": "Audit affiliate page speed and UX for conversion impact.",
     "prompt_template": "Audit the UX and performance considerations for an affiliate page in {{niche}} on {{device}}. Cover: critical rendering path, above-fold optimization, image strategy, CTA visibility, mobile thumb zones, trust signals placement, and Core Web Vitals tips.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche / Page Type", "type": "text"}, {"key": "device", "label": "Primary Device", "type": "text", "placeholder": "e.g. mobile, desktop"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "offer-angle-finder", "name": "Offer Angle Finder", "category": "Optimization", "tags": "angles,positioning,optimization",
     "description": "Find the best promotional angle for your affiliate offer.",
     "prompt_template": "Identify the top 10 promotional angles for {{product}} targeting {{audience}}. For each angle: name, core message, emotional hook, best content format, best traffic source, and sample headline. Rank by expected conversion potential.",
     "input_schema_json": json.dumps([{"key": "product", "label": "Product / Offer", "type": "text"}, {"key": "audience", "label": "Audience", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    # ── TRACKING (8) ───────────────────────────────────────────────────────
    {"slug": "utm-builder", "name": "UTM Parameter Builder", "category": "Tracking", "tags": "utm,tracking,analytics",
     "description": "Build consistent UTM parameters for all your affiliate campaigns.",
     "prompt_template": "Create a complete UTM parameter strategy for {{campaign_name}} across {{channels}} traffic sources. Generate UTM-tagged URLs for each channel variant. Include a naming convention guide and tracking spreadsheet template.",
     "input_schema_json": json.dumps([{"key": "campaign_name", "label": "Campaign Name", "type": "text"}, {"key": "channels", "label": "Traffic Channels", "type": "text", "placeholder": "e.g. email, facebook, google"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "link-cloaker", "name": "Link Cloaking Strategy", "category": "Tracking", "tags": "cloaking,links,tracking",
     "description": "Plan your affiliate link cloaking and redirect strategy.",
     "prompt_template": "Design a link cloaking and redirect strategy for an affiliate site in {{niche}}. Cover: URL structure, redirect types (301/302), tracking parameters, split testing setup, compliance considerations, and tools comparison.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "conversion-attribution", "name": "Conversion Attribution Planner", "category": "Tracking", "tags": "attribution,tracking,analytics",
     "description": "Design a multi-touch attribution model for affiliate campaigns.",
     "prompt_template": "Design a conversion attribution model for an affiliate business in {{niche}} with traffic from {{channels}}. Compare: first-click, last-click, linear, time-decay, position-based. Recommend the best model with implementation steps.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}, {"key": "channels", "label": "Traffic Channels", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "tracking-pixel-guide", "name": "Tracking Pixel Implementation Guide", "category": "Tracking", "tags": "pixel,tracking,analytics",
     "description": "Plan tracking pixel implementation for affiliate campaigns.",
     "prompt_template": "Create a tracking pixel implementation guide for an affiliate site in {{niche}} using {{platforms}}. Cover: pixel placement, custom events, audience building, conversion tracking, and privacy compliance (GDPR/CCPA).",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}, {"key": "platforms", "label": "Ad Platforms", "type": "text", "placeholder": "e.g. Facebook, Google, TikTok"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "split-test-tracker", "name": "Split Test Tracker Setup", "category": "Tracking", "tags": "split-test,tracking,analytics",
     "description": "Set up a proper split test tracking system for affiliates.",
     "prompt_template": "Design a split test tracking system for {{test_element}} on an affiliate {{page_type}}. Include: test hypothesis, sample size calculator, duration estimate, success metrics, statistical significance threshold, and result interpretation guide.",
     "input_schema_json": json.dumps([{"key": "test_element", "label": "What You're Testing", "type": "text", "placeholder": "e.g. headline, CTA button, layout"}, {"key": "page_type", "label": "Page Type", "type": "text", "placeholder": "e.g. landing page, review article"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "cohort-analysis", "name": "Cohort Analysis Planner", "category": "Tracking", "tags": "cohort,analytics,tracking",
     "description": "Plan cohort analysis to understand affiliate campaign performance.",
     "prompt_template": "Design a cohort analysis framework for an affiliate business in {{niche}}. Define: cohort groupings (by traffic source, campaign, date), key metrics to track per cohort, retention curves, LTV calculation, and actionable insights to extract.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "dashboard-designer", "name": "Analytics Dashboard Designer", "category": "Tracking", "tags": "dashboard,analytics,tracking",
     "description": "Design a KPI dashboard for your affiliate business.",
     "prompt_template": "Design an affiliate marketing analytics dashboard for {{niche}}. Define: top-level KPIs, daily/weekly/monthly metrics, traffic source breakdown, conversion funnel visualization, revenue attribution, and alert thresholds. Include tool recommendations.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "postback-setup", "name": "Postback URL Setup Guide", "category": "Tracking", "tags": "postback,tracking,networks",
     "description": "Configure postback URLs for affiliate network tracking.",
     "prompt_template": "Write a step-by-step postback URL configuration guide for tracking conversions between {{tracker}} and {{network}}. Include: parameter mapping, S2S postback URL format, testing procedure, troubleshooting common issues, and example URLs.",
     "input_schema_json": json.dumps([{"key": "tracker", "label": "Tracking Platform", "type": "text", "placeholder": "e.g. Voluum, RedTrack, ClickMagick"}, {"key": "network", "label": "Affiliate Network", "type": "text", "placeholder": "e.g. MaxBounty, ClickBank"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    # ── COMPLIANCE (8) ─────────────────────────────────────────────────────
    {"slug": "ftc-disclosure-check", "name": "FTC Disclosure Checker", "category": "Compliance", "tags": "ftc,disclosure,compliance",
     "description": "Check and improve your FTC affiliate disclosure language.",
     "prompt_template": "Review this affiliate content for FTC disclosure compliance: {{content}}. Check: disclosure placement, clarity, prominence, and language. Provide compliant disclosure examples for: article header, image caption, social post, video description, and email.",
     "input_schema_json": json.dumps([{"key": "content", "label": "Content to Review", "type": "textarea"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "gdpr-banner-gen", "name": "GDPR Cookie Banner Generator", "category": "Compliance", "tags": "gdpr,cookies,compliance",
     "description": "Generate GDPR-compliant cookie consent banner copy and logic.",
     "prompt_template": "Generate GDPR-compliant cookie consent banner copy and consent logic for an affiliate site in {{niche}} operating in {{regions}}. Include: banner text, accept/decline/customize options, privacy policy language, cookie categories, and implementation notes.",
     "input_schema_json": json.dumps([{"key": "niche", "label": "Site Niche", "type": "text"}, {"key": "regions", "label": "Target Regions", "type": "text", "placeholder": "e.g. EU, UK, California"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "privacy-policy-gen", "name": "Privacy Policy Generator", "category": "Compliance", "tags": "privacy,policy,compliance",
     "description": "Generate a compliant privacy policy for affiliate sites.",
     "prompt_template": "Generate a comprehensive privacy policy for an affiliate marketing site in {{niche}} that: uses cookies, collects email addresses, uses third-party analytics, displays affiliate links. Cover GDPR, CCPA, and general best practices. Site name: {{site_name}}.",
     "input_schema_json": json.dumps([{"key": "site_name", "label": "Site Name", "type": "text"}, {"key": "niche", "label": "Site Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "terms-of-service", "name": "Terms of Service Writer", "category": "Compliance", "tags": "terms,legal,compliance",
     "description": "Write terms of service for an affiliate marketing site.",
     "prompt_template": "Write comprehensive Terms of Service for an affiliate marketing site called {{site_name}} in {{niche}}. Cover: user conduct, affiliate relationship disclosure, earnings disclaimers, intellectual property, limitation of liability, and dispute resolution.",
     "input_schema_json": json.dumps([{"key": "site_name", "label": "Site Name", "type": "text"}, {"key": "niche", "label": "Site Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "claims-compliance", "name": "Claims Compliance Checker", "category": "Compliance", "tags": "claims,compliance,advertising",
     "description": "Check your affiliate content for unsubstantiated claims.",
     "prompt_template": "Review this affiliate marketing content for unsubstantiated or potentially misleading claims: {{content}}. Identify: income claims, health claims, superlatives, before/after language, and urgency tactics. Flag risks and provide compliant rewrites.",
     "input_schema_json": json.dumps([{"key": "content", "label": "Content to Review", "type": "textarea"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "network-tos-checker", "name": "Network TOS Compliance Checker", "category": "Compliance", "tags": "network,tos,compliance",
     "description": "Check your campaign against affiliate network TOS requirements.",
     "prompt_template": "Review this affiliate campaign description for compliance with {{network}} terms of service: {{campaign_description}}. Flag: prohibited traffic sources, ad copy restrictions, landing page requirements, disclosure rules, and banned promotional methods.",
     "input_schema_json": json.dumps([{"key": "network", "label": "Affiliate Network", "type": "text", "placeholder": "e.g. Amazon Associates, ClickBank, ShareASale"}, {"key": "campaign_description", "label": "Campaign Description", "type": "textarea"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "email-can-spam", "name": "CAN-SPAM Compliance Checker", "category": "Compliance", "tags": "email,can-spam,compliance",
     "description": "Ensure your affiliate emails comply with CAN-SPAM requirements.",
     "prompt_template": "Review this affiliate email for CAN-SPAM compliance: {{email_content}}. Check all 7 requirements: accurate headers, non-deceptive subject lines, identify as ad, physical address, opt-out mechanism, honor opt-outs within 10 days, monitor third parties. Provide a compliance report.",
     "input_schema_json": json.dumps([{"key": "email_content", "label": "Email Content", "type": "textarea"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},

    {"slug": "income-disclaimer", "name": "Income Disclaimer Writer", "category": "Compliance", "tags": "income,disclaimer,compliance",
     "description": "Write legally sound income disclaimers for affiliate content.",
     "prompt_template": "Write a comprehensive income disclaimer for an affiliate {{content_type}} in {{niche}}. It should: clarify affiliate relationships, disclaim typical results, address individual variation, and be both legally sound and readable. Provide short, medium, and long versions.",
     "input_schema_json": json.dumps([{"key": "content_type", "label": "Content Type", "type": "text", "placeholder": "e.g. blog, YouTube channel, course"}, {"key": "niche", "label": "Niche", "type": "text"}]),
     "output_schema_json": json.dumps({"type": "markdown"})},
]


async def seed_skills(db: AsyncSession) -> int:
    result = await db.execute(select(Skill).limit(1))
    if result.scalar_one_or_none():
        return 0  # already seeded

    count = 0
    for s in SKILLS:
        skill = Skill(
            slug=s["slug"],
            name=s["name"],
            category=s["category"],
            tags=s["tags"],
            description=s["description"],
            prompt_template=s["prompt_template"],
            input_schema_json=s["input_schema_json"],
            output_schema_json=s["output_schema_json"],
        )
        db.add(skill)
        count += 1

    await db.commit()
    return count
