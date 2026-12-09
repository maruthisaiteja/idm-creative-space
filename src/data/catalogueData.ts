export type PillarId = 'strategy' | 'creative' | 'marketing' | 'technology';

export type DivisionIconKey =
  | 'compass'
  | 'film'
  | 'pen-tool'
  | 'megaphone'
  | 'search'
  | 'sparkles'
  | 'code'
  | 'shopping-bag'
  | 'share'
  | 'message-circle'
  | 'cpu'
  | 'play-square'
  | 'award'
  | 'trending-up'
  | 'users'
  | 'layers';

export interface ServiceDivision {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  pillar: PillarId;
  icon: DivisionIconKey;
  tagline: string;
  highlights: [string, string, string, string];
  scopeItems: string[];
  cadence: string;
  accentTint: string;
}

export interface PillarMeta {
  id: PillarId;
  label: string;
  summary: string;
}

export interface IndustryShowcase {
  id: string;
  sector: string;
  headline: string;
  blueprintTag: string;
  metricValue: string;
  metricLabel: string;
  summary: string;
  divisionCodes: string[];
  deliverables: string[];
}

export interface ProcessStage {
  step: string;
  window: string;
  title: string;
  summary: string;
}

export interface EngagementModel {
  id: 'foundation' | 'growth' | 'partner';
  name: string;
  tag: string;
  shortLine: string;
  scopeModel: string;
  summary: string;
  deliverables: string[];
  recommendedDivisions: string[];
}

export interface InsightBrief {
  slug: string;
  topic: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: string[];
}

export const PILLARS: PillarMeta[] = [
  {
    id: 'strategy',
    label: 'Strategy',
    summary: 'Brand positioning, launch roadmaps, and revenue-focused growth architecture.',
  },
  {
    id: 'creative',
    label: 'Creative',
    summary: 'Commercial film, short-form reels, packaging, creator campaigns, and print.',
  },
  {
    id: 'marketing',
    label: 'Marketing',
    summary: 'Paid performance, technical SEO, AI search readiness, social, and reputation.',
  },
  {
    id: 'technology',
    label: 'Technology',
    summary: 'Custom websites, e-commerce stores, WhatsApp flows, and AI process automation.',
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'brand-strategy',
    code: '01',
    title: 'Brand Strategy & Identity',
    shortTitle: 'Brand Identity',
    pillar: 'strategy',
    icon: 'compass',
    tagline: 'Positioning, naming, and visual identity systems built for lasting category recall.',
    highlights: [
      'Brand strategy & positioning',
      'Logo design & brand guidelines',
      'Competitor & market research',
      'Brand launch & repositioning',
    ],
    scopeItems: [
      'Brand Strategy & Positioning',
      'Brand Identity Development',
      'Logo Design & Brand Guidelines',
      'Corporate Branding',
      'Personal Branding',
      'Brand Naming & Communication',
      'Brand Repositioning',
      'Brand Consulting',
      'Competitor & Market Research',
      'Brand Launch Campaigns',
    ],
    cadence: 'Project-based engagement',
    accentTint: '#F5C518',
  },
  {
    id: 'creative-production',
    code: '02',
    title: 'Creative Production & Content',
    shortTitle: 'Video & Reels',
    pillar: 'creative',
    icon: 'film',
    tagline: 'Studio films, product photography, motion graphics, and short-form video engineered for attention.',
    highlights: [
      'Commercial & corporate video',
      'Reels & short-form production',
      'Product & drone photography',
      'Motion graphics & explainer cuts',
    ],
    scopeItems: [
      'Corporate Video Production',
      'Promotional Video Production',
      'Commercial Advertisements',
      'Product Photography',
      'Corporate Photography',
      'Business Profile Videos',
      'Reels & Short-form Video Production',
      'YouTube Video Production',
      'Video Editing & Post-production',
      'Motion Graphics & Animation',
      'Explainer Videos',
      'Drone Videography',
      'Event Photography & Videography',
      'Testimonial & Customer Review Videos',
    ],
    cadence: 'Campaign or monthly retainer',
    accentTint: '#FBBF24',
  },
  {
    id: 'graphic-design',
    code: '03',
    title: 'Graphic Design & Communication',
    shortTitle: 'Graphic Design',
    pillar: 'creative',
    icon: 'pen-tool',
    tagline: 'Cohesive posters, brochures, packaging, and pitch collateral crafted to convert at first glance.',
    highlights: [
      'Advertising creative & posters',
      'Product packaging & catalogues',
      'Company profile & pitch decks',
      'Festival, menu & banner design',
    ],
    scopeItems: [
      'Social Media Poster Design',
      'Advertising Creative Design',
      'Brochure Design',
      'Company Profile Design',
      'Catalogue Design',
      'Product Packaging Design',
      'Business Presentation Design',
      'Infographic Design',
      'Banner & Flex Design',
      'Festival & Promotional Creatives',
      'Menu Design',
      'Marketing Collateral Design',
      'Corporate Stationery Design',
    ],
    cadence: 'Retainer or sprint delivery',
    accentTint: '#60A5FA',
  },
  {
    id: 'digital-marketing',
    code: '04',
    title: 'Digital Marketing & Advertising',
    shortTitle: 'Performance Ads',
    pillar: 'marketing',
    icon: 'megaphone',
    tagline: 'Full-funnel paid acquisition and remarketing calibrated around qualified leads and booked revenue.',
    highlights: [
      'Meta, Google & YouTube ads',
      'LinkedIn & B2B lead funnels',
      'Remarketing & retargeting flows',
      'CRO & campaign attribution',
    ],
    scopeItems: [
      'Digital Marketing Strategy',
      'Social Media Marketing',
      'Facebook & Instagram Marketing',
      'Meta Ads Management',
      'Google Ads Management',
      'YouTube Advertising',
      'LinkedIn Marketing',
      'Display Advertising',
      'Remarketing & Retargeting',
      'Lead Generation Campaigns',
      'Performance Marketing',
      'Conversion Rate Optimization',
      'Campaign Management',
      'Marketing Analytics & Reporting',
    ],
    cadence: 'Ongoing monthly optimization',
    accentTint: '#34D399',
  },
  {
    id: 'seo',
    code: '05',
    title: 'Search Engine Optimization (SEO)',
    shortTitle: 'Technical SEO',
    pillar: 'marketing',
    icon: 'search',
    tagline: 'Technical site architecture, local maps dominance, and search intent programs that compound.',
    highlights: [
      'Technical & on-page SEO',
      'Google Business Profile & maps',
      'Schema markup & link authority',
      'E-commerce & international SEO',
    ],
    scopeItems: [
      'Website SEO',
      'Technical SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Local SEO',
      'Google Business Profile Optimization',
      'Google Maps Visibility Optimization',
      'Keyword Research',
      'Competitor SEO Analysis',
      'Link Building',
      'Citation Building',
      'Schema Markup Implementation',
      'Website SEO Audits',
      'E-commerce SEO',
      'YouTube SEO',
      'Content SEO',
      'International SEO',
    ],
    cadence: 'Ongoing compounding program',
    accentTint: '#38BDF8',
  },
  {
    id: 'ai-search',
    code: '06',
    title: 'AI Search Optimization',
    shortTitle: 'AI Search (AEO)',
    pillar: 'marketing',
    icon: 'sparkles',
    tagline: 'Answer engine and generative discovery engineering so AI assistants cite your brand first.',
    highlights: [
      'Answer Engine Optimization (AEO)',
      'Generative Engine Optimization (GEO)',
      'Entity & knowledge graph SEO',
      'Structured data & citation tracking',
    ],
    scopeItems: [
      'Answer Engine Optimization (AEO)',
      'Generative Engine Optimization (GEO)',
      'AI Search Visibility Optimization',
      'AI Content Optimization',
      'Entity SEO',
      'Structured Data Optimization',
      'Knowledge Graph Optimization',
      'AI Search Performance Monitoring',
    ],
    cadence: 'Ongoing visibility program',
    accentTint: '#C084FC',
  },
  {
    id: 'web-development',
    code: '07',
    title: 'Website Design & Development',
    shortTitle: 'Web Development',
    pillar: 'technology',
    icon: 'code',
    tagline: 'Custom interfaces, landing pages, and resilient web platforms built for speed and conversion.',
    highlights: [
      'Custom UI/UX & web engineering',
      'High-converting landing pages',
      'Speed, security & responsive code',
      'Managed maintenance & hosting help',
    ],
    scopeItems: [
      'Business Website Development',
      'Corporate Website Development',
      'E-commerce Website Development',
      'WordPress Website Development',
      'Custom Website Development',
      'Landing Page Development',
      'Portfolio Website Development',
      'Website Redesign',
      'UI/UX Design',
      'Responsive Website Development',
      'Website Maintenance',
      'Website Speed Optimization',
      'Website Security & Backup',
      'Website Hosting & Domain Assistance',
    ],
    cadence: 'Scoped milestone delivery',
    accentTint: '#818CF8',
  },
  {
    id: 'ecommerce',
    code: '08',
    title: 'E-commerce Development & Management',
    shortTitle: 'E-commerce',
    pillar: 'technology',
    icon: 'shopping-bag',
    tagline: 'Storefronts, marketplace operations, payment rails, and inventory flows built to move stock.',
    highlights: [
      'Shopify & WooCommerce builds',
      'Amazon, Flipkart & Meesho ops',
      'Payments, shipping & inventory sync',
      'Product CRO & marketplace ads',
    ],
    scopeItems: [
      'Shopify Store Development',
      'WooCommerce Development',
      'E-commerce Store Setup',
      'Product Listing & Catalog Management',
      'Product Page Optimization',
      'Payment Gateway Integration',
      'Shipping & Logistics Integration',
      'Inventory Integration',
      'Marketplace Account Management',
      'Amazon Product Listing',
      'Flipkart Product Listing',
      'Meesho Store Management',
      'E-commerce SEO',
      'E-commerce Advertising',
      'E-commerce Growth Strategy',
    ],
    cadence: 'Build + growth retainer',
    accentTint: '#FB923C',
  },
  {
    id: 'social-media',
    code: '09',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    pillar: 'marketing',
    icon: 'share',
    tagline: 'Consistent calendars, crisp copywriting, community engagement, and reputation stewardship.',
    highlights: [
      'Instagram, LinkedIn & YouTube ops',
      'Structured content calendars',
      'Community & creator collaboration',
      'Reels workflow & analytics',
    ],
    scopeItems: [
      'Instagram Account Management',
      'Facebook Page Management',
      'LinkedIn Account Management',
      'YouTube Channel Management',
      'Social Media Strategy',
      'Social Media Calendar Planning',
      'Content Creation',
      'Caption & Copywriting',
      'Reels Management',
      'Community Management',
      'Social Media Engagement',
      'Influencer Collaboration',
      'Social Media Analytics',
      'Brand Reputation Management',
    ],
    cadence: 'Ongoing monthly partnership',
    accentTint: '#F472B6',
  },
  {
    id: 'whatsapp-automation',
    code: '10',
    title: 'WhatsApp Marketing & Automation',
    shortTitle: 'WhatsApp API',
    pillar: 'technology',
    icon: 'message-circle',
    tagline: 'Official WhatsApp API chatbots, booking flows, and instant follow-up engines.',
    highlights: [
      'WhatsApp Business API setup',
      'Interactive booking & support bots',
      'Lead capture & CRM sync',
      'Automated follow-up & alerts',
    ],
    scopeItems: [
      'WhatsApp Business Setup',
      'WhatsApp Business API Integration',
      'WhatsApp Marketing Campaigns',
      'WhatsApp Automation',
      'Automated Customer Notifications',
      'WhatsApp Chatbot Development',
      'Lead Capture Automation',
      'Automated Follow-up Systems',
      'Bulk Messaging Campaign Management',
      'WhatsApp CRM Integration',
      'Customer Support Automation',
      'Appointment & Booking Automation',
    ],
    cadence: 'Setup + automation care',
    accentTint: '#22C55E',
  },
  {
    id: 'crm-automation',
    code: '11',
    title: 'CRM & Business Process Automation',
    shortTitle: 'CRM & AI Agents',
    pillar: 'technology',
    icon: 'cpu',
    tagline: 'Connected CRMs, AI chatbots, and n8n/Zapier pipelines that eliminate manual lead leakage.',
    highlights: [
      'CRM setup & pipeline routing',
      'Custom AI agents & chatbots',
      'n8n, Zapier & Workspace flows',
      'Live reporting dashboards',
    ],
    scopeItems: [
      'CRM Setup & Implementation',
      'Lead Management Systems',
      'Sales Pipeline Automation',
      'Lead Assignment Automation',
      'Follow-up Automation',
      'Customer Database Management',
      'Workflow Automation',
      'AI-powered Chatbots',
      'AI Agent Development',
      'Business Process Automation',
      'Reporting Dashboard Development',
      'Third-party Software Integration',
      'n8n & Zapier Automation',
      'Google Workspace Automation',
    ],
    cadence: 'Architecture + integration sprint',
    accentTint: '#14B8A6',
  },
  {
    id: 'youtube-marketing',
    code: '12',
    title: 'YouTube Marketing & Channel Management',
    shortTitle: 'YouTube Growth',
    pillar: 'creative',
    icon: 'play-square',
    tagline: 'End-to-end channel packaging, search optimization, thumbnail design, and audience growth.',
    highlights: [
      'Channel branding & content plan',
      'YouTube SEO & upload cadence',
      'High-CTR thumbnail systems',
      'YouTube Ads & retention analytics',
    ],
    scopeItems: [
      'YouTube Channel Setup',
      'Channel Branding',
      'YouTube SEO',
      'Video Upload & Optimization',
      'Thumbnail Design',
      'YouTube Content Strategy',
      'Channel Management',
      'Audience Growth Strategy',
      'YouTube Ads',
      'Performance Analytics',
    ],
    cadence: 'Monthly channel management',
    accentTint: '#EF4444',
  },
  {
    id: 'pr-reputation',
    code: '13',
    title: 'Public Relations & Reputation',
    shortTitle: 'PR & Reviews',
    pillar: 'marketing',
    icon: 'award',
    tagline: 'Google review momentum, executive thought leadership, and trusted media positioning.',
    highlights: [
      'Google review & ORM systems',
      'Founder & executive branding',
      'Digital PR & corporate comms',
      'Continuous sentiment monitoring',
    ],
    scopeItems: [
      'Online Reputation Management',
      'Customer Review Management',
      'Google Review Strategy',
      'Brand Reputation Monitoring',
      'Corporate Communication',
      'Founder & Executive Branding',
      'Business Profile Development',
      'Digital PR Campaigns',
      'Media Communication Support',
    ],
    cadence: 'Ongoing brand stewardship',
    accentTint: '#F59E0B',
  },
  {
    id: 'growth-consulting',
    code: '14',
    title: 'Business Growth Consulting & Strategy',
    shortTitle: 'Growth Consulting',
    pillar: 'strategy',
    icon: 'trending-up',
    tagline: 'Market intelligence, acquisition funnels, retention architecture, and multi-city expansion plans.',
    highlights: [
      'Growth & acquisition roadmaps',
      'Sales funnel & retention design',
      'Digital transformation advisory',
      'Multi-location expansion strategy',
    ],
    scopeItems: [
      'Business Growth Strategy',
      'Digital Transformation Consulting',
      'Marketing Strategy Consulting',
      'Market Research & Analysis',
      'Competitor Analysis',
      'Customer Acquisition Strategy',
      'Lead Generation Strategy',
      'Sales Funnel Development',
      'Customer Retention Strategy',
      'Business Expansion Strategy',
      'Multi-location Marketing Strategy',
      'Marketing Performance Audits',
    ],
    cadence: 'Advisory retainer or audit',
    accentTint: '#F5C518',
  },
  {
    id: 'influencer-marketing',
    code: '15',
    title: 'Influencer & Video Marketing',
    shortTitle: 'Influencer & UGC',
    pillar: 'creative',
    icon: 'users',
    tagline: 'Vetted creator partnerships, authentic UGC, and regional-language storytelling that converts.',
    highlights: [
      'Creator vetting & brief execution',
      'Authentic UGC & testimonial runs',
      'Regional-language video hooks',
      'Campaign ROI attribution',
    ],
    scopeItems: [
      'Influencer Marketing Campaigns',
      'Influencer Identification',
      'Creator Collaboration',
      'UGC Content Creation',
      'Brand Ambassador Campaigns',
      'Product Promotion Videos',
      'Customer Testimonial Campaigns',
      'Regional Language Marketing',
      'Campaign Performance Tracking',
    ],
    cadence: 'Campaign-based activation',
    accentTint: '#EC4899',
  },
  {
    id: 'print-offline',
    code: '16',
    title: 'Print, Outdoor & Offline Advertising',
    shortTitle: 'Print & Outdoor',
    pillar: 'creative',
    icon: 'layers',
    tagline: 'Newspaper, hoardings, event stalls, and print production synchronized with digital launches.',
    highlights: [
      'Newspaper & magazine placements',
      'Hoardings, billboards & flex',
      'Event & exhibition stall branding',
      'Brochures & promotional kits',
    ],
    scopeItems: [
      'Newspaper Advertising Coordination',
      'Magazine Advertising',
      'Outdoor Advertising Campaigns',
      'Hoardings & Billboards',
      'Flex & Banner Printing Coordination',
      'Brochure & Pamphlet Printing',
      'Corporate Promotional Materials',
      'Event Branding',
      'Exhibition & Stall Branding',
      'Promotional Merchandise Design',
    ],
    cadence: 'Campaign or event coordination',
    accentTint: '#94A3B8',
  },
];

export const INDUSTRIES_SHOWCASE: IndustryShowcase[] = [
  {
    id: 'healthcare',
    sector: 'Healthcare & Clinics',
    headline: 'Trust-first patient acquisition across local search and WhatsApp.',
    blueprintTag: 'Division Blueprint · Multi-Specialty',
    metricValue: '24/7',
    metricLabel: 'automated booking & patient follow-up loop',
    summary:
      'Pairs local Google Maps visibility, doctor-led educational Reels, and instant WhatsApp appointment scheduling without manual reception bottlenecks.',
    divisionCodes: ['05', '06', '10', '13'],
    deliverables: ['Google Business & AI Search GEO', 'WhatsApp Appointment Bot', 'Reputation & Review Engine', 'Patient Explainer Reels'],
  },
  {
    id: 'd2c-ecommerce',
    sector: 'D2C & E-commerce',
    headline: 'Custom storefronts connected directly to performance creative and CRM retention.',
    blueprintTag: 'Division Blueprint · Retail & Storefronts',
    metricValue: '3.6x',
    metricLabel: 'target creative cadence across UGC & paid',
    summary:
      'Unites Shopify architecture, creator UGC testing, catalog Meta ads, and automated cart-recovery messaging into one tracked margin system.',
    divisionCodes: ['02', '04', '08', '15'],
    deliverables: ['Shopify / WooCommerce Architecture', 'Creator & UGC Production', 'Meta Catalog & Google Shopping', 'WhatsApp Cart Recovery'],
  },
  {
    id: 'real-estate',
    sector: 'Real Estate & Hospitality',
    headline: 'High-intent site visits driven by drone film, regional ads, and CRM routing.',
    blueprintTag: 'Division Blueprint · High-Ticket Leads',
    metricValue: '< 90s',
    metricLabel: 'automated lead qualification & CRM assignment',
    summary:
      'Captures buyer interest with drone project walkthroughs, hyper-local outdoor campaigns, and instant n8n routing to sales counselors.',
    divisionCodes: ['02', '04', '11', '16'],
    deliverables: ['Drone Walkthroughs & Brand Films', 'Lead Pipeline & n8n Routing', 'Local Maps & Hoarding Coordination', 'Brochures & Launch Microsites'],
  },
  {
    id: 'education-b2b',
    sector: 'Education & Manufacturing',
    headline: 'Authority websites, B2B LinkedIn pipelines, and structured executive search visibility.',
    blueprintTag: 'Division Blueprint · B2B & Institutions',
    metricValue: '16',
    metricLabel: 'integrated disciplines under one brief',
    summary:
      'Modernizes institutional positioning with corporate websites, founder branding, SEO/AEO knowledge graphs, and streamlined lead CRM dashboards.',
    divisionCodes: ['01', '06', '07', '14'],
    deliverables: ['Corporate Brand Refresh', 'AEO & Entity Search Visibility', 'LinkedIn & Executive Profiling', 'Custom CRM Dashboarding'],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '1',
    window: 'Stage 01 · Align',
    title: 'Diagnose & Strategize',
    summary:
      'We audit your current brand, digital funnel, competitors, and operational gaps to define the clearest path to customer growth.',
  },
  {
    step: '2',
    window: 'Stage 02 · Build',
    title: 'Craft Identity & Platform',
    summary:
      'We assemble your visual identity, website, storefront, search structure, and tracking infrastructure under one cohesive system.',
  },
  {
    step: '3',
    window: 'Stage 03 · Grow',
    title: 'Launch Creative & Reach',
    summary:
      'Studio video, graphics, regional creator storytelling, SEO, AI search optimization, and paid campaigns activate across high-intent channels.',
  },
  {
    step: '4',
    window: 'Stage 04 · Scale',
    title: 'Automate & Compound',
    summary:
      'WhatsApp workflows, CRM pipelines, AI agents, and executive dashboards convert demand cleanly while third-party ad spend stays transparent.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'foundation',
    name: 'Brand & Web Launch',
    tag: 'Divisions 01, 03, 07',
    shortLine: 'Identity, collateral & flagship site',
    scopeModel: 'Scoped Proposal',
    summary:
      'For businesses establishing a sharper market identity, high-converting web presence, and investor-ready creative collateral.',
    deliverables: [
      'Brand strategy, logo & design guidelines',
      'Custom responsive website or landing system',
      'Company profile & launch collateral kit',
      'Technical SEO & Analytics schema readiness',
    ],
    recommendedDivisions: ['brand-strategy', 'graphic-design', 'web-development', 'seo'],
  },
  {
    id: 'growth',
    name: 'Growth Studio',
    tag: 'Divisions 02, 04, 05, 06, 09',
    shortLine: 'Creative, Ads, SEO, AI Search & Social',
    scopeModel: 'Monthly Retainer',
    summary:
      'An integrated multidisciplinary team running your ongoing creative production, search discoverability, and paid performance campaigns.',
    deliverables: [
      'Short-form Reels, studio & YouTube production',
      'Meta, Google & YouTube campaign management',
      'Traditional SEO + AI Search (AEO & GEO)',
      'Social calendars, copywriting & monthly reporting',
    ],
    recommendedDivisions: ['creative-production', 'digital-marketing', 'seo', 'ai-search', 'social-media'],
  },
  {
    id: 'partner',
    name: 'Full-Stack Growth Partner',
    tag: 'All 16 Divisions',
    shortLine: 'End-to-end scale, E-com & Automation',
    scopeModel: 'Custom Roadmap',
    summary:
      'Complete partnership spanning creative, performance marketing, multi-marketplace e-commerce, WhatsApp/CRM automation, PR, and print.',
    deliverables: [
      'Shopify / WooCommerce & marketplace growth',
      'WhatsApp API bots, CRM & n8n AI agents',
      'Influencer runs, PR & reputation stewardship',
      'Quarterly expansion consulting & offline print sync',
    ],
    recommendedDivisions: [
      'brand-strategy',
      'creative-production',
      'digital-marketing',
      'ai-search',
      'ecommerce',
      'whatsapp-automation',
      'crm-automation',
      'growth-consulting',
    ],
  },
];

export const INSIGHT_BRIEFS: InsightBrief[] = [
  {
    slug: 'ai-search-aeo-geo',
    topic: 'AI Search · AEO & GEO',
    readTime: '4 min guide',
    title: 'Preparing Indian brands for Answer Engines and Generative Search',
    excerpt:
      'Why structured entity data, clean schema markup, and authoritative knowledge graphs determine who AI assistants cite first.',
    takeaways: [
      'Map brand entities and services cleanly using JSON-LD schema markup.',
      'Publish direct, unambiguous answers alongside service scope instead of keyword-stuffed fluff.',
      'Track citation visibility across conversational search alongside classic rankings.',
    ],
  },
  {
    slug: 'whatsapp-crm-n8n-speed',
    topic: 'Technology · Automation',
    readTime: '5 min guide',
    title: 'Closing the five-minute lead leakage gap with WhatsApp and n8n',
    excerpt:
      'Connecting landing pages, Meta lead forms, WhatsApp Business API notifications, and automated CRM routing into one instant handshake.',
    takeaways: [
      'Respond on WhatsApp within seconds using verified template messages.',
      'Route qualified inquiries automatically into CRM pipelines by location or ticket size.',
      'Eliminate manual spreadsheet handoffs across marketing and sales teams.',
    ],
  },
  {
    slug: 'transparent-proposal-scoping',
    topic: 'Strategy · Governance',
    readTime: '3 min brief',
    title: 'Why ad budgets and platform fees stay strictly separate from studio execution',
    excerpt:
      'Clean accounting, verifiable scope boundaries, and specialist-led delivery across digital and offline channels.',
    takeaways: [
      'Define exact deliverables, timelines, and revision cycles per division upfront.',
      'Pay ad spend directly into your own Meta, Google, and marketplace accounts.',
      'Pair specialist execution across design, development, and PR under a single point of contact.',
    ],
  },
];
