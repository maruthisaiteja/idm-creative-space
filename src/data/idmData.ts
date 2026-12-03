import idmLogoFull from '../assets/images/idm-logo-full.png';
import idmMark from '../assets/images/idm-mark.png';
import strategistStudio from '../assets/images/idm_strategist_studio.jpg';
import reelBoutique from '../assets/images/reel_indian_boutique.jpg';
import reelFounder from '../assets/images/reel_indian_founder.jpg';
import reelSkincare from '../assets/images/reel_halcyon_skin_1796011794776.jpg';
import reelCoffee from '../assets/images/reel_bramble_coffee_1796011799288.jpg';
import reelFitness from '../assets/images/reel_forma_fitness_1796011797679.jpg';
import reelUgc from '../assets/images/reel_vela_ugc_1796011799966.jpg';

export type PlatformKey = 'Instagram Reels' | 'YouTube Shorts' | 'Facebook' | 'LinkedIn' | 'X';

export const BRAND_INFO = {
  name: 'IDM Creative Space',
  shortName: 'IDM',
  email: 'info@idmsmarttech.com',
  phoneDisplay: '+91 8519837818',
  whatsappDigits: '918519837818',
  cityShort: 'Hyderabad, Telangana',
  addressFull:
    'First Floor, 23-98/A, beside Sri Sai Jyothsna Mess, Madhura Nagar, Shamshabad, Hyderabad, Telangana 501218',
  tagline: 'Social media growth built for Indian brands',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const MEDIA = {
  logoFull: idmLogoFull,
  logoMark: idmMark,
  studio: strategistStudio,
  boutique: reelBoutique,
  founder: reelFounder,
  skincare: reelSkincare,
  coffee: reelCoffee,
  fitness: reelFitness,
  ugc: reelUgc,
} as const;

export interface HeroReelCard {
  id: string;
  handle: string;
  brand: string;
  platform: PlatformKey;
  badgeLabel: string;
  formatSubtitle: string;
  caption: string;
  image: string;
  tint: string;
  caseSlug?: string;
  isHighlight?: boolean;
  rotation: number;
  offsetY: number;
}

export const HERO_REELS: HeroReelCard[] = [
  {
    id: 'skincare',
    handle: '@aarohibotanicals',
    brand: 'Aarohi Botanicals',
    platform: 'Instagram Reels',
    badgeLabel: '4 Reels/mo',
    formatSubtitle: 'D2C Skincare · Telugu + EN',
    caption: '3-step morning glow routine before the Hyderabad commute',
    image: MEDIA.skincare,
    tint: '#CFE8DA',
    caseSlug: 'aarohi-botanicals',
    rotation: -4,
    offsetY: 16,
  },
  {
    id: 'coffee',
    handle: '@deccanfilterco',
    brand: 'Deccan Filter Co.',
    platform: 'Instagram Reels',
    badgeLabel: 'Local F&B',
    formatSubtitle: 'Reels + Stories · Hyperlocal',
    caption: 'Slow Chikmagalur decoction pour — café & online orders',
    image: MEDIA.coffee,
    tint: '#F9DCC4',
    caseSlug: 'deccan-filter-co',
    isHighlight: true,
    rotation: -2,
    offsetY: 4,
  },
  {
    id: 'boutique',
    handle: '@kaverilooms',
    brand: 'Kaveri Looms',
    platform: 'Instagram Reels',
    badgeLabel: 'IG + WhatsApp',
    formatSubtitle: 'Social Commerce · Catalog',
    caption: 'Festive handloom styling with instant WhatsApp catalog link',
    image: MEDIA.boutique,
    tint: '#FFF6CF',
    caseSlug: 'kaveri-looms',
    isHighlight: true,
    rotation: 0,
    offsetY: -8,
  },
  {
    id: 'founder',
    handle: '@kalamadvisory',
    brand: 'Kalam Advisory',
    platform: 'LinkedIn',
    badgeLabel: 'B2B Funnel',
    formatSubtitle: 'LinkedIn + X Authority',
    caption: 'Why Indian B2B buyers check founder Reels before booking',
    image: MEDIA.founder,
    tint: '#D3E7F2',
    caseSlug: 'kalam-advisory',
    rotation: 2,
    offsetY: 6,
  },
  {
    id: 'fitness',
    handle: '@pranamovement',
    brand: 'Prana Movement',
    platform: 'YouTube Shorts',
    badgeLabel: 'YT Shorts',
    formatSubtitle: 'Hindi + EN Mobility Series',
    caption: '15-minute desk reset for Bengaluru & Hyderabad tech teams',
    image: MEDIA.fitness,
    tint: '#DCD6F4',
    rotation: 4,
    offsetY: 18,
  },
];

export const INDIA_CAPABILITY_PILLARS_ROW_1 = [
  'Instagram Reels',
  'YouTube Shorts',
  'WhatsApp Commerce',
  'Telugu · తెలుగు',
  'Hindi · हिन्दी',
  'Tamil · தமிழ்',
  'Meta Ads',
  'Micro-Influencers',
];

export const INDIA_CAPABILITY_PILLARS_ROW_2 = [
  'D2C Skincare & Beauty',
  'Cafés & QSR',
  'Handloom & Boutiques',
  'Clinics & Wellness',
  'Real Estate & Local',
  'B2B LinkedIn',
  'IG Product Tagging',
  'Month-End ROI Reports',
];

export interface GrowthDriverStat {
  id: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  eyebrow: string;
  label: string;
  detail: string;
}

export const INDIA_GROWTH_DRIVERS: GrowthDriverStat[] = [
  {
    id: 'posts',
    value: 30,
    prefix: '12–',
    suffix: '',
    eyebrow: 'Consistent cadence',
    label: 'posts every month',
    detail: 'Templates, custom carousels & Reels',
  },
  {
    id: 'reels',
    value: 8,
    prefix: '4–',
    suffix: ' Reels',
    eyebrow: 'Short-form first',
    label: 'videos above Starter',
    detail: 'Instagram Reels & YouTube Shorts',
  },
  {
    id: 'languages',
    value: 4,
    suffix: '+ langs',
    eyebrow: 'Regional edge',
    label: 'local-language hooks',
    detail: 'Telugu, Hindi, Tamil & English',
  },
  {
    id: 'approval',
    value: 25,
    prefix: 'Day ',
    suffix: '',
    eyebrow: '2 revisions included',
    label: 'monthly calendar sign-off',
    detail: 'Approved before the 1st of the month',
  },
];

export interface PhoneCasePreview {
  id: string;
  slug: string;
  brand: string;
  handle: string;
  platform: PlatformKey;
  feedTab: string;
  image: string;
  caption: string;
  viewsBadge: string;
  likes: string;
  comments: string;
  shares: string;
  saves: string;
  statDisplay: string;
  statLabel: string;
  cardTint: string;
}

export const PHONE_SHOWCASE_CASES: PhoneCasePreview[] = [
  {
    id: 'deccan',
    slug: 'deccan-filter-co',
    brand: 'Deccan Filter Co.',
    handle: '@deccanfilterco',
    platform: 'Instagram Reels',
    feedTab: 'Reels',
    image: MEDIA.coffee,
    caption: 'Fresh filter decoction pour + weekend gift box on WhatsApp catalog',
    viewsBadge: 'Sample Reel',
    likes: '18.4K',
    comments: '612',
    shares: '2.9K',
    saves: '4.1K',
    statDisplay: '₹9,999+',
    statLabel: 'Starter local F&B format',
    cardTint: '#F9DCC4',
  },
  {
    id: 'kaveri',
    slug: 'kaveri-looms',
    brand: 'Kaveri Looms',
    handle: '@kaverilooms',
    platform: 'Instagram Reels',
    feedTab: 'Reels · Shop',
    image: MEDIA.boutique,
    caption: 'Festive Pochampally handloom draped 3 ways · Tap tag for WhatsApp order',
    viewsBadge: 'Growth Format',
    likes: '42.6K',
    comments: '1,480',
    shares: '7.4K',
    saves: '9.8K',
    statDisplay: '20 posts',
    statLabel: 'incl. 4 Reels + Meta boost',
    cardTint: '#FFF6CF',
  },
  {
    id: 'kalam',
    slug: 'kalam-advisory',
    brand: 'Kalam Advisory',
    handle: '@kalamadvisory',
    platform: 'LinkedIn',
    feedTab: 'Video + Carousel',
    image: MEDIA.founder,
    caption: 'Why regional video + LinkedIn carousels lower cost per B2B enquiry',
    viewsBadge: 'Premium Format',
    likes: '9.2K',
    comments: '418',
    shares: '1.6K',
    saves: '2.8K',
    statDisplay: '3–5 feeds',
    statLabel: 'IG · FB · LinkedIn · YT · X',
    cardTint: '#D3E7F2',
  },
];

export type RegionalLangKey = 'English' | 'Telugu' | 'Hindi' | 'Tamil';

export interface HookVariant {
  id: string;
  hooksByLang: Record<RegionalLangKey, string>;
  focusMetric: string;
  barWidth: number;
  tag: string;
  isWinner?: boolean;
}

export const REGIONAL_LANG_TABS: { key: RegionalLangKey; label: string; native: string }[] = [
  { key: 'English', label: 'EN', native: 'English' },
  { key: 'Telugu', label: 'TE', native: 'తెలుగు' },
  { key: 'Hindi', label: 'HI', native: 'हिन्दी' },
  { key: 'Tamil', label: 'TA', native: 'தமிழ்' },
];

export const HOOK_TEST_VARIANTS: HookVariant[] = [
  {
    id: 'v1',
    hooksByLang: {
      English: '“3 Hyderabad skincare picks under ₹799 that survive summer humidity”',
      Telugu: '“ఎండల్లోనూ గ్లో ఉండే ₹799 లోపు 3 స్కిన్‌కేర్ రొటీన్లు”',
      Hindi: '“₹799 के अंदर 3 ऐसे स्किनकेयर स्टेप्स जो धूप में भी टिकें”',
      Tamil: '“வெயிலிலும் ஜொலிக்கும் ₹799-க்குள் 3 ஸ்கின்கேர் டிப்ஸ்”',
    },
    focusMetric: '4.6% CTR',
    barWidth: 92,
    tag: 'Regional winner',
    isWinner: true,
  },
  {
    id: 'v2',
    hooksByLang: {
      English: '“Stop boosting random posts—pair Reels with ₹500/day Meta retargeting”',
      Telugu: '“పోస్ట్‌లు బూస్ట్ చేయడం ఆపి, రీల్స్‌తో స్మార్ట్ యాడ్స్ ట్రై చేయండి”',
      Hindi: '“रैंडम बूस्ट बंद करें—रील्स के साथ स्मार्ट मेटा ऐड लगाएं”',
      Tamil: '“பூஸ்ட் மட்டும் போதாது—ரீல்ஸ் உடன் ஸ்மார்ட் மெட்டா ஆட்ஸ்”',
    },
    focusMetric: '3.4% CTR',
    barWidth: 68,
    tag: 'Meta ad hook',
  },
  {
    id: 'v3',
    hooksByLang: {
      English: '“DM ‘CATALOG’ to browse our festive handloom collection on WhatsApp”',
      Telugu: '“ఫెస్టివ్ కలెక్షన్ కోసం WhatsApp లో ‘CATALOG’ అని మెసేజ్ చేయండి”',
      Hindi: '“फेस्टिव कलेक्शन देखने के लिए WhatsApp पर ‘CATALOG’ लिखें”',
      Tamil: '“புதிய கலெக்‌ஷனுக்கு WhatsApp-இல் ‘CATALOG’ என மெசேஜ் செய்யுங்கள்”',
    },
    focusMetric: '2.8% DM',
    barWidth: 54,
    tag: 'Social commerce',
  },
];

export interface ProcessStep {
  number: string;
  cadence: string;
  title: string;
  description: string;
  milestoneLabel: string;
  highlightNote: string;
}

export const MONTHLY_WORKFLOW_STEPS: ProcessStep[] = [
  {
    number: '01',
    cadence: 'Week 0',
    title: 'Discovery call',
    description:
      'We align on your business goals, target audience, competitors, brand assets and account access.',
    milestoneLabel: 'Audit & benchmark',
    highlightNote: 'Competitor gap & handle audit',
  },
  {
    number: '02',
    cadence: 'Week 1',
    title: 'Setup & style guide',
    description:
      'Profile optimization, brand visual kit, regional content pillars and your first-month calendar.',
    milestoneLabel: 'Calendar ready',
    highlightNote: 'Regional pillars + bio polish',
  },
  {
    number: '03',
    cadence: 'Weeks 1–4',
    title: 'Produce & approve',
    description:
      'Graphics, captions and Reels created, reviewed with 2 revision rounds, and approved by Day 25.',
    milestoneLabel: 'Day 25 sign-off',
    highlightNote: '2 revision rounds included',
  },
  {
    number: '04',
    cadence: 'Daily + Month End',
    title: 'Engage, ads & report',
    description:
      'Weekday comments & DMs, Meta/YouTube ad optimization and a month-end ROI & lead report.',
    milestoneLabel: 'Next-month plan',
    highlightNote: 'Reach, leads & cost per result',
  },
];

export type ReportRange = 'Monthly' | 'Quarterly' | 'Campaign';

export interface ReportRangeData {
  headlineValue: number;
  headlineSuffix: string;
  deltaBadge: string;
  reachValue: number;
  reachSuffix: string;
  reachDelta: string;
  reachSub: string;
  cplValue: number;
  cplDelta: string;
  cplSub: string;
  highlightIndex: number;
  highlightTitle: string;
  highlightMeta: string;
  points: { label: string; value: number; display: string }[];
}

export const MONTHLY_REPORT_DATA: Record<ReportRange, ReportRangeData> = {
  Monthly: {
    headlineValue: 20,
    headlineSuffix: 'posts live',
    deltaBadge: 'Growth Plan · Sample Benchmark',
    reachValue: 184,
    reachSuffix: 'K',
    reachDelta: '4 Reels + 16 posts',
    reachSub: 'Organic Reels + ₹15,000 direct ad spend',
    cplValue: 68,
    cplDelta: 'Meta + WhatsApp',
    cplSub: 'Benchmark cost per qualified lead',
    highlightIndex: 4,
    highlightTitle: 'Telugu + EN festive Reel',
    highlightMeta: '64K reach · Week 3',
    points: [
      { label: 'Wk 1', value: 24, display: '28K reach' },
      { label: 'Wk 2', value: 38, display: '44K reach' },
      { label: 'Wk 3', value: 78, display: '64K reach' },
      { label: 'Wk 4', value: 92, display: '48K reach' },
      { label: 'End', value: 100, display: '184K total' },
    ],
  },
  Quarterly: {
    headlineValue: 60,
    headlineSuffix: 'assets shipped',
    deltaBadge: '3-Month Recommended Sprint',
    reachValue: 620,
    reachSuffix: 'K',
    reachDelta: '12 Reels + 48 graphics',
    reachSub: 'Compounding across 2–3 Indian platforms',
    cplValue: 54,
    cplDelta: 'A/B creative gain',
    cplSub: 'Lower CPL after 90-day creative testing',
    highlightIndex: 2,
    highlightTitle: 'Micro-creator collab cut',
    highlightMeta: '210K reach · Month 3',
    points: [
      { label: 'M1 Setup', value: 22, display: '110K' },
      { label: 'M2 Scale', value: 58, display: '215K' },
      { label: 'M3 Sprint', value: 100, display: '295K' },
    ],
  },
  Campaign: {
    headlineValue: 8,
    headlineSuffix: 'Reels A/B tested',
    deltaBadge: 'Premium Plan · Full Funnel',
    reachValue: 1.1,
    reachSuffix: 'M',
    reachDelta: '3–5 channels',
    reachSub: 'Paired with micro-influencer outreach',
    cplValue: 42,
    cplDelta: 'Catalog + Lead Ads',
    cplSub: 'Instagram Shops & WhatsApp funnel',
    highlightIndex: 3,
    highlightTitle: 'WhatsApp catalog Reel',
    highlightMeta: '380K reach · Launch week',
    points: [
      { label: 'Test A', value: 28, display: '₹82 CPL' },
      { label: 'Test B', value: 46, display: '₹61 CPL' },
      { label: 'Regional', value: 84, display: '₹49 CPL' },
      { label: 'Winner', value: 100, display: '₹42 CPL' },
    ],
  },
};

export const REPORT_TOP_PLAYBOOKS = [
  { rank: 1, tag: 'Reels · Telugu/EN', title: '3-step morning skincare routine', image: MEDIA.skincare },
  { rank: 2, tag: 'Social Commerce', title: 'Handloom drape + WhatsApp catalog', image: MEDIA.boutique },
  { rank: 3, tag: 'Founder POV', title: 'Behind the café decoction brew', image: MEDIA.coffee },
];

export const REPORT_CHANNEL_SPLIT = [
  { platform: 'Instagram Reels', percent: 52, color: '#092344' },
  { platform: 'YouTube Shorts', percent: 24, color: '#FFD21E' },
  { platform: 'Facebook', percent: 14, color: '#B5D49A' },
  { platform: 'LinkedIn', percent: 10, color: '#D3E7F2' },
];

export const REPORT_NEXT_MONTH_SLOTS = [
  { id: 'slot-1', title: 'Telugu festive Reel · 30s', format: 'Instagram Reels · Day 25 approval', approved: true },
  { id: 'slot-2', title: 'Product benefit carousel · 5 slides', format: 'IG + FB · 2 revisions included', approved: true },
  { id: 'slot-3', title: 'Founder Q&A · Hindi + EN', format: 'YouTube Shorts + LinkedIn', approved: false },
];

export const COMPARISON_ALONE = [
  'Posting only when business slows down',
  'Static Canva templates, zero Reels rhythm',
  'No Telugu, Hindi, or regional-language hooks',
  'Missed comments & unread Instagram DMs',
  'Paying agency retainers with opaque ad billing',
  'No monthly calendar or Day-25 approval flow',
  'Zero clarity on leads or cost per result',
];

export const COMPARISON_IDM = [
  '12–30 posts/mo + up to 8 short videos',
  'Regional hooks in Telugu, Hindi, Tamil & EN',
  'Day-25 monthly calendar + 2 revision rounds',
  'Direct-to-platform ad spend (₹5K–₹1L+)',
  'Month-end analytics on leads & cost per result',
];

export interface VerticalPlaybookItem {
  id: string;
  platform: PlatformKey;
  sector: string;
  highlight: string;
  highlightSub: string;
  summary: string;
  tagLeft: string;
  tagRight: string;
  accent: string;
  image: string;
}

export const FEATURED_VERTICALS: VerticalPlaybookItem[] = [
  {
    id: 'v-d2c',
    platform: 'Instagram Reels',
    sector: 'D2C & Personal Care',
    highlight: 'Growth',
    highlightSub: '₹24,999/mo · 4 Reels + Meta ads',
    summary:
      '“Pair 4 monthly product-demo Reels with custom carousels, weekday DM replies, and ₹10K–₹25K Meta retargeting to convert browsers into WhatsApp & store orders.”',
    tagLeft: 'Instagram Shops + Product Tagging',
    tagRight: 'Hindi / Telugu + English',
    accent: '#CFE8DA',
    image: MEDIA.skincare,
  },
  {
    id: 'v-local',
    platform: 'Instagram Reels',
    sector: 'Cafés, Clinics & Local Retail',
    highlight: 'Starter',
    highlightSub: '₹9,999/mo · 1–2 platforms',
    summary:
      '“Stay visible every week with 12 branded posts, hyperlocal hashtag sets, and a monthly content calendar—built for neighborhood businesses starting out.”',
    tagLeft: 'Instagram + Facebook',
    tagRight: 'Monthly report included',
    accent: '#F9DCC4',
    image: MEDIA.coffee,
  },
  {
    id: 'v-boutique',
    platform: 'Instagram Reels',
    sector: 'Ethnic, Apparel & Boutiques',
    highlight: 'Social Shop',
    highlightSub: 'Reels + WhatsApp Catalog setup',
    summary:
      '“Showcase fabric drape, festive drops, and styling Reels in Telugu and Hindi—linked straight to your WhatsApp catalog and Instagram product tags.”',
    tagLeft: 'Micro & nano-creator collabs',
    tagRight: 'Catalog add-on ready',
    accent: '#FFF6CF',
    image: MEDIA.boutique,
  },
  {
    id: 'v-b2b',
    platform: 'LinkedIn',
    sector: 'Founders, Consultants & B2B',
    highlight: 'Premium',
    highlightSub: '₹59,999/mo · 3–5 platforms',
    summary:
      '“Build authority across LinkedIn, X, Instagram, and YouTube Shorts with 28–30 monthly posts, competitor benchmarking, A/B paid testing, and a live dashboard.”',
    tagLeft: 'Competitor audit at onboarding',
    tagRight: 'Monthly strategy call',
    accent: '#D3E7F2',
    image: MEDIA.founder,
  },
  {
    id: 'v-wellness',
    platform: 'YouTube Shorts',
    sector: 'Fitness, EdTech & Coaches',
    highlight: 'Shorts',
    highlightSub: 'Reels + YouTube Shorts engine',
    summary:
      '“Turn 60-second regional tutorials into high-retention Shorts and lead-capture ads without hiring a full-time video editor or social media manager.”',
    tagLeft: 'YT Shorts + IG Reels',
    tagRight: 'Lead-gen optimized',
    accent: '#DCD6F4',
    image: MEDIA.fitness,
  },
];

export const INDIA_MARKET_NOTES = [
  {
    headline: 'Reels & Shorts first',
    quote: '“Short-form video drives most Indian discovery today—built into every plan above Starter.”',
    tag: 'Instagram + YouTube',
    sub: '4–8 videos / month',
  },
  {
    headline: 'తెలుగు · हिन्दी · தமிழ்',
    quote: '“Regional-language hooks unlock deeper trust in Hyderabad, Tier-2 & metro neighborhoods.”',
    tag: 'Regional edge',
    sub: 'Available on request',
  },
  {
    headline: '100% direct ad spend',
    quote: '“Your ad budget goes straight to Meta or Google from your own account—never marked up.”',
    tag: '₹5K to ₹1L+ tiers',
    sub: 'Zero hidden margin',
  },
  {
    headline: 'Micro & nano creators',
    quote: '“Targeted local creators outperform expensive celebrity shoutouts for mid-size Indian brands.”',
    tag: 'Premium outreach',
    sub: 'High-trust engagement',
  },
  {
    headline: 'WhatsApp + IG Shops',
    quote: '“Product tagging and WhatsApp catalogs turn Reel viewers into instant store enquiries.”',
    tag: 'Social commerce',
    sub: 'Add-on ready',
  },
  {
    headline: 'Day-25 approvals',
    quote: '“Review your next month’s entire calendar by the 25th with 2 revision rounds included.”',
    tag: 'Predictable workflow',
    sub: 'Zero last-minute rush',
  },
  {
    headline: 'No fake promises',
    quote: '“We never sell vanity follower guarantees. We commit to deliverables, quality and clear ROI.”',
    tag: 'Honest reporting',
    sub: 'Leads & cost per result',
  },
  {
    headline: 'Full content ownership',
    quote: '“Once settled, every graphic, caption and edited Reel transfers cleanly to your brand.”',
    tag: 'INR + GST invoicing',
    sub: '30-day notice post term',
  },
];

export interface PricingPlan {
  id: 'starter' | 'growth' | 'premium';
  name: string;
  tagline: string;
  priceInr: number;
  price: string;
  period: string;
  popular?: boolean;
  ctaLabel: string;
  footnote?: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For new businesses, local shops and solo professionals building a first presence.',
    priceInr: 9999,
    price: '₹9,999',
    period: '/month',
    ctaLabel: 'Start with Starter',
    features: [
      '1–2 platforms (e.g., Instagram + Facebook)',
      '12 posts / month with branded templates',
      'Caption writing & hashtag set',
      'Content calendar shared monthly',
      'Basic monthly performance report',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For growing businesses that want consistent engagement and their first paid results.',
    priceInr: 24999,
    price: '₹24,999',
    period: '/month',
    popular: true,
    ctaLabel: 'Choose Growth',
    footnote: '20% off Month 1 on a 3-month Growth commitment',
    features: [
      '2–3 platforms',
      '20 posts / month, incl. 4 Reels / short videos',
      'Custom-designed graphics & carousels',
      'Community management (comments & DMs, weekdays)',
      '1–2 small paid campaigns (ad spend separate)',
      'Monthly analytics report + next-month plan',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'For established brands that want a full strategy and measurable lead or sales growth.',
    priceInr: 59999,
    price: '₹59,999',
    period: '/month',
    ctaLabel: 'Talk to us',
    features: [
      '3–5 platforms (IG, FB, LinkedIn, YouTube, X)',
      '28–30 posts / month, incl. 8 short videos',
      'Micro-influencer outreach & coordination',
      'Multiple A/B tested paid campaigns (ad spend separate)',
      'Social media audit + competitor benchmarking',
      'Live analytics dashboard + monthly strategy call',
    ],
  },
];

export interface ComparisonRow {
  label: string;
  starter: string | boolean;
  growth: string | boolean;
  premium: string | boolean;
}

export const PRICING_MATRIX: ComparisonRow[] = [
  { label: 'Price / month (excl. GST)', starter: '₹9,999', growth: '₹24,999', premium: '₹59,999' },
  { label: 'Platforms', starter: '1–2', growth: '2–3', premium: '3–5' },
  { label: 'Posts / month', starter: '12', growth: '20', premium: '28–30' },
  { label: 'Reels / short videos', starter: false, growth: '4', premium: '8' },
  { label: 'Graphics', starter: 'Templates', growth: 'Custom', premium: 'Custom + motion' },
  { label: 'Community management', starter: false, growth: 'Weekdays', premium: 'Full' },
  { label: 'Paid campaign management', starter: false, growth: '1–2 small', premium: 'Multiple, A/B tested' },
  { label: 'Influencer outreach', starter: false, growth: false, premium: true },
  { label: 'Audit + competitor benchmark', starter: false, growth: false, premium: true },
  {
    label: 'Reporting',
    starter: 'Basic monthly',
    growth: 'Monthly + insights',
    premium: 'Dashboard + strategy call',
  },
];

export interface AddOnItem {
  id: string;
  name: string;
  rateLabel: string;
  estimateInr: number | null;
  unitLabel: string;
  maxQty: number;
  note: string;
}

export const ADDON_ITEMS: AddOnItem[] = [
  {
    id: 'extra-post',
    name: 'Extra text + image post',
    rateLabel: '₹500 – ₹1,500',
    estimateInr: 1000,
    unitLabel: 'per post',
    maxQty: 15,
    note: 'Branded static post with caption & hashtags',
  },
  {
    id: 'infographic',
    name: 'Infographic / GIF',
    rateLabel: '₹1,500 – ₹3,000',
    estimateInr: 2250,
    unitLabel: 'per asset',
    maxQty: 10,
    note: 'Data carousel, motion graphic, or explainer visual',
  },
  {
    id: 'short-video',
    name: 'Short-form video (Reel / Short)',
    rateLabel: '₹3,000 – ₹7,000',
    estimateInr: 5000,
    unitLabel: 'per video',
    maxQty: 10,
    note: 'Scripted, edited vertical video with captions & hooks',
  },
  {
    id: 'long-yt-pkg',
    name: 'Long-form video / YouTube package',
    rateLabel: '₹7,000 – ₹20,000',
    estimateInr: 12000,
    unitLabel: 'per package',
    maxQty: 4,
    note: 'Deep-dive YouTube video or bundled Shorts cutdowns',
  },
  {
    id: 'influencer-campaign',
    name: 'Influencer campaign management',
    rateLabel: 'Quoted per campaign',
    estimateInr: null,
    unitLabel: 'custom quote',
    maxQty: 1,
    note: 'Micro & nano-creator outreach, briefs & coordination',
  },
  {
    id: 'social-commerce',
    name: 'Social commerce setup',
    rateLabel: 'Quoted per project',
    estimateInr: null,
    unitLabel: 'custom quote',
    maxQty: 1,
    note: 'WhatsApp Business catalog, Instagram shop & product tagging',
  },
];

export const PAID_AD_TIERS = [
  {
    id: 'none',
    label: 'Organic only (₹0 ad spend)',
    range: '₹0 / month',
    suggestedNote: 'Best paired with Starter while building your content base',
  },
  {
    id: 'small',
    label: 'Small campaigns (₹5,000 – ₹20,000)',
    range: '₹5,000 – ₹20,000 / mo',
    suggestedNote: 'Ideal alongside Growth for hyperlocal awareness & DMs',
  },
  {
    id: 'mid',
    label: 'Mid-scale (₹20,000 – ₹1,00,000)',
    range: '₹20,000 – ₹1,00,000 / mo',
    suggestedNote: 'Consistent lead-gen & D2C retargeting across Meta & YouTube',
  },
  {
    id: 'full',
    label: 'Full-scale (₹1,00,000+)',
    range: '₹1,00,000+ / mo',
    suggestedNote: 'Multi-campaign A/B scaling with Premium + management agreement',
  },
] as const;

export const LAUNCH_OFFERS = [
  {
    id: 'free-audit',
    title: 'Free social media audit',
    badge: 'First 10 clients',
    detail: 'Complete profile, hook & competitor review before you commit.',
  },
  {
    id: 'growth-20',
    title: '20% off Month 1 on Growth',
    badge: '3-month commitment',
    detail: 'Save ₹5,000 on your opening month (₹19,999 vs ₹24,999) when committing for 3 months.',
  },
  {
    id: 'referral-reel',
    title: '1 Free Reel per referral',
    badge: 'Referral reward',
    detail: 'Refer another business to IDM Creative Space and earn one complimentary Reel.',
  },
];

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    num: '01',
    question: 'Do packages include paid ad spend?',
    answer:
      'No. Ad spend is billed directly by Meta, Google/YouTube, or LinkedIn to your own ad account so you retain 100% ownership of your data. Growth and Premium include campaign setup and optimization; we confirm upfront in the agreement if an extra management fee applies above a spend threshold.',
  },
  {
    num: '02',
    question: 'Do you create regional-language content?',
    answer:
      'Yes, on request—including Telugu, Hindi, Tamil, and other regional Indian languages alongside English. Native-language hooks consistently lift local recall and saves for Indian retail, clinic, F&B, and D2C audiences.',
  },
  {
    num: '03',
    question: 'Do you guarantee followers or viral likes?',
    answer:
      'No. Anyone promising fixed follower numbers is guessing or buying bots. IDM Creative Space guarantees the exact deliverables, creative quality, transparent reporting, and continuous optimization toward real goals like leads, enquiries, and engagement.',
  },
  {
    num: '04',
    question: 'How does content approval and revision work?',
    answer:
      'After our Week 0 discovery call and Week 1 brand setup, your next month’s content calendar is shared for sign-off by Day 25 of the previous month. Two revision rounds per piece are included before scheduling.',
  },
  {
    num: '05',
    question: 'Can I upgrade or downgrade my package?',
    answer:
      'Yes, at the start of any billing month. Most local businesses start with Starter (₹9,999) or Growth (₹24,999) and scale into Premium (₹59,999) once Reels, community replies, and ad testing gain momentum.',
  },
  {
    num: '06',
    question: 'What is the minimum commitment and billing structure?',
    answer:
      'We recommend a 3-month minimum commitment because organic and paid social growth compounds over time (a 1-month trial is also available at a premium). Billing is monthly in advance with GST extra as applicable, and either party may end after the minimum term with 30 days’ written notice.',
  },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    num: '01',
    question: 'What happens to ad spend and 10–20% management fees?',
    answer:
      'You pay the platform directly for your ad budget (suggested starting ranges: ₹5,000–₹20,000 small, ₹20,000–₹1,00,000 mid-scale, ₹1,00,000+ full-scale). Market norm is a 10–20% ad management fee separate from creative packages; IDM’s Growth and Premium plans bundle setup and optimization up to agreed spend thresholds.',
  },
  {
    num: '02',
    question: 'Can we add extra Reels, infographics, or WhatsApp catalog setup?',
    answer:
      'Yes. Every plan can add pay-as-you-go extras anytime: extra text + image posts (₹500–₹1,500), infographics/GIFs (₹1,500–₹3,000), short-form Reels (₹3,000–₹7,000), long-form/YouTube packages (₹7,000–₹20,000), or custom-quoted micro-influencer and social commerce setups.',
  },
  {
    num: '03',
    question: 'Who owns the graphics, captions, and Reels after payment?',
    answer:
      'Full content ownership transfers to your business upon full payment. IDM Creative Space may showcase completed work in our studio portfolio unless you opt out.',
  },
  {
    num: '04',
    question: 'How do the launch offers work?',
    answer:
      'Our first 10 clients receive a free social media audit, businesses committing to 3 months on Growth get 20% off their first month (₹19,999 instead of ₹24,999), and every client who refers another business gets 1 free Reel.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    num: '01',
    question: 'What happens on the discovery call (Week 0)?',
    answer:
      'We review your goals, audience, competitors, brand assets, and existing handles across Instagram, YouTube, Facebook, or LinkedIn—and recommend the right package and regional language mix.',
  },
  {
    num: '02',
    question: 'Can I reach IDM Creative Space directly on WhatsApp?',
    answer:
      'Yes. Message or call our Hyderabad studio line directly on +91 8519837818, email info@idmsmarttech.com, or submit the form on this page to send your brief straight to our team.',
  },
  {
    num: '03',
    question: 'How soon after kickoff does content go live?',
    answer:
      'Week 0 covers discovery; Week 1 covers profile optimization, brand style guide, content pillars, and your first-month calendar. Once you approve, production and scheduling begin immediately.',
  },
  {
    num: '04',
    question: 'Do I need to commit to 3 months upfront to book a call?',
    answer:
      'No—the discovery call and initial audit for our first 10 clients are free with zero obligation. If you move forward, we recommend a 3-month sprint (or can quote a 1-month trial).',
  },
];

export interface CaseStudyDetail {
  slug: string;
  brand: string;
  handle: string;
  industry: string;
  platform: PlatformKey;
  platformDetail: string;
  recommendedPlan: string;
  services: string;
  headline: string;
  subheadline: string;
  beforeMetric: string;
  afterMetric: string;
  afterLabel: string;
  heroCaption: string;
  heroViews: string;
  image: string;
  tint: string;
  summaryMetric: string;
  summaryMetricLabel: string;
  summaryBlurb: string;
  kpis: {
    label: string;
    value: string;
    detail: string;
    note: string;
  }[];
  challenge: string;
  playbook: string;
  results: string;
  topPosts: {
    rank: number;
    metric: string;
    title: string;
  }[];
  chartSubtitle: string;
  chartPoints: { label: string; value: number; display: string }[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
}

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    slug: 'aarohi-botanicals',
    brand: 'Aarohi Botanicals',
    handle: '@aarohibotanicals',
    industry: 'D2C Skincare · Sample Playbook',
    platform: 'Instagram Reels',
    platformDetail: 'Instagram Reels + Meta Retargeting',
    recommendedPlan: 'Growth (₹24,999/mo) + ₹15K–₹25K Ad Spend',
    services: '20 posts incl. 4 Reels, weekday DMs, Meta ads',
    headline: 'Sample Playbook: Scaling a D2C Skincare Feed in India',
    subheadline:
      'How an Indian skincare brand pairs bilingual Telugu/Hindi & English Reels with micro-creators and Meta retargeting to turn views into store & WhatsApp orders.',
    beforeMetric: 'Static posts',
    afterMetric: '20 / mo',
    afterLabel: 'Growth cadence',
    heroCaption: '3-step morning glow routine before the commute #IndianSkincare',
    heroViews: 'Sample Playbook',
    image: MEDIA.skincare,
    tint: '#CFE8DA',
    summaryMetric: '₹24,999',
    summaryMetricLabel: 'Growth plan · 20 posts + 4 Reels/mo',
    summaryBlurb:
      'Built around 4 high-retention product Reels, custom ingredient carousels, weekday DM responses, and 1–2 targeted Meta campaigns per month.',
    kpis: [
      {
        label: 'Monthly Cadence',
        value: '20 posts',
        detail: '16 custom graphics + 4 vertical Reels',
        note: 'approved by Day 25 with 2 revisions',
      },
      {
        label: 'Regional Edge',
        value: '2+ langs',
        detail: 'English + Telugu or Hindi hooks',
        note: 'lifts local saves & shares',
      },
      {
        label: 'Paid Layer',
        value: '₹15K+',
        detail: 'direct-to-Meta monthly ad budget',
        note: 'retargeting Reel engagers',
      },
    ],
    challenge:
      'Many Indian D2C skincare brands rely on sporadic studio product shots and occasional boosted posts. Without short-form demos, regional relatability, or prompt comment replies, organic reach flattens quickly.',
    playbook:
      'Week 0 audit + competitor benchmark -> Week 1 brand style guide & ingredient pillars -> Weekly production of 4 Reels (routine demos, myth-busters, founder clips) plus 16 custom carousels and weekday DM management.',
    results:
      'Month-end analytics track reach, saves, DM enquiries, and cost per lead—making it clear which hooks and micro-creator angles merit paid ad spend in the next monthly cycle.',
    topPosts: [
      { rank: 1, metric: 'Hook Test #1', title: '3 steps for humid Indian summers under ₹799' },
      { rank: 2, metric: 'Carousel', title: 'Ingredient guide: Niacinamide vs Vitamin C' },
      { rank: 3, metric: 'Creator Cut', title: 'Real texture check in natural window light' },
    ],
    chartSubtitle: 'Illustrative 90-day sprint trajectory when shifting from sporadic posts to Growth cadence.',
    chartPoints: [
      { label: 'Wk 0', value: 12, display: 'Audit' },
      { label: 'Mo 1', value: 34, display: '20 posts' },
      { label: 'Mo 2', value: 66, display: '+Ads' },
      { label: 'Mo 3', value: 100, display: 'Compounding' },
    ],
    quote:
      '“Instead of chasing viral luck, our Growth playbook aligns monthly Reels, weekday DM care, and direct Meta retargeting around measurable store enquiries.”',
    quoteAuthor: 'IDM Creative Space',
    quoteRole: 'D2C Growth Playbook · Hyderabad',
  },
  {
    slug: 'kaveri-looms',
    brand: 'Kaveri Looms',
    handle: '@kaverilooms',
    industry: 'Handloom & Ethnic Retail · Sample Playbook',
    platform: 'Instagram Reels',
    platformDetail: 'Instagram Reels + WhatsApp Catalog',
    recommendedPlan: 'Growth + Social Commerce Add-On',
    services: 'Reels, Telugu/Hindi hooks, Instagram Shop & WhatsApp catalog',
    headline: 'Sample Playbook: Social Commerce for Ethnic & Boutique Retail',
    subheadline:
      'Turning festive drape Reels and product tagging into direct WhatsApp catalog enquiries for Indian retail and handloom brands.',
    beforeMetric: 'Walk-ins only',
    afterMetric: 'WhatsApp',
    afterLabel: 'Catalog + IG Shop',
    heroCaption: 'Pochampally handloom draped 3 ways · Tap product tag to order on WhatsApp',
    heroViews: 'Commerce Format',
    image: MEDIA.boutique,
    tint: '#FFF6CF',
    summaryMetric: 'Telugu + HI',
    summaryMetricLabel: 'Regional Reels + WhatsApp catalog',
    summaryBlurb:
      'Combines regional-language styling Reels with Instagram product tagging and WhatsApp catalog setup so shoppers enquire in two taps.',
    kpis: [
      {
        label: 'Format Mix',
        value: '4–8 Reels',
        detail: 'draping, fabric close-ups & festive styling',
        note: 'paired with custom graphics',
      },
      {
        label: 'Commerce Flow',
        value: '2-tap DM',
        detail: 'IG product tags + WhatsApp catalog',
        note: 'available as social commerce add-on',
      },
      {
        label: 'Creator Boost',
        value: 'Micro-UGC',
        detail: 'local regional fashion creators',
        note: 'higher trust than macro shoutouts',
      },
    ],
    challenge:
      'Indian boutiques and retail brands attract attention in-store, yet struggle to convert Instagram profile visitors because pricing, catalog links, and regional storytelling are missing.',
    playbook:
      'We optimize the bio, configure WhatsApp Business catalogs and Instagram product tags, and shoot short styling Reels in Telugu, Hindi, or Tamil with clear DM/catalog calls to action.',
    results:
      'Every Reel acts as a digital storefront—capturing high-intent buyers on WhatsApp and giving owners clear month-end attribution on enquiries and cost per conversation.',
    topPosts: [
      { rank: 1, metric: 'Styling Reel', title: 'One Pochampally weave, three wedding-ready looks' },
      { rank: 2, metric: 'Catalog Tag', title: 'How to browse & reserve pieces on WhatsApp' },
      { rank: 3, metric: 'Local Creator', title: 'Behind the weaver cluster story (Telugu + EN)' },
    ],
    chartSubtitle: 'Illustrative Social Commerce funnel maturity across the recommended 3-month sprint.',
    chartPoints: [
      { label: 'Setup', value: 18, display: 'Catalog' },
      { label: 'Mo 1', value: 44, display: 'Reels' },
      { label: 'Mo 2', value: 74, display: 'Tags + Ads' },
      { label: 'Mo 3', value: 100, display: 'Steady DMs' },
    ],
    quote:
      '“Social commerce bridges the gap between a scroll-stopping Reel and an instant WhatsApp order—especially when told in your customer’s mother tongue.”',
    quoteAuthor: 'IDM Creative Space',
    quoteRole: 'Retail & Social Commerce Playbook',
  },
  {
    slug: 'deccan-filter-co',
    brand: 'Deccan Filter Co.',
    handle: '@deccanfilterco',
    industry: 'Café, QSR & Local Business · Sample Playbook',
    platform: 'Instagram Reels',
    platformDetail: 'Instagram + Facebook (Starter / Growth)',
    recommendedPlan: 'Starter (₹9,999/mo) -> Growth (₹24,999/mo)',
    services: '12–20 posts/mo, branded templates, monthly calendar',
    headline: 'Sample Playbook: Local Café & Neighborhood Brand Presence',
    subheadline:
      'Designed for solo founders, local cafés, clinics, and neighborhood shops upgrading from ad-hoc posting to a crisp monthly presence.',
    beforeMetric: 'Ad-hoc',
    afterMetric: '12–20',
    afterLabel: 'Posts every month',
    heroCaption: 'Morning Chikmagalur decoction pour · Weekend roasts in Madhura Nagar & online',
    heroViews: 'Starter Format',
    image: MEDIA.coffee,
    tint: '#F9DCC4',
    summaryMetric: '₹9,999',
    summaryMetricLabel: 'Starter plan · 1–2 platforms, 12 posts',
    summaryBlurb:
      'Consistent branded graphics, local captions & hashtags, monthly calendar by Day 25, and a clear basic performance report.',
    kpis: [
      {
        label: 'Starter Plan',
        value: '₹9,999',
        detail: '1–2 platforms (Instagram + Facebook)',
        note: 'ideal first step for local businesses',
      },
      {
        label: 'Output',
        value: '12 posts',
        detail: 'branded template graphics + hashtags',
        note: 'add extra Reels anytime (₹3K–₹7K)',
      },
      {
        label: 'Scale Path',
        value: '₹5K+ ads',
        detail: 'optional hyperlocal pin-code boost',
        note: 'upgrade to Growth any billing month',
      },
    ],
    challenge:
      'Local cafes, salons, and clinics stay busy serving walk-in customers, leaving their Instagram silent for weeks—making the brand look inactive to new local searchers.',
    playbook:
      'Start clean on Starter (₹9,999/mo) with 12 consistent branded posts, local captions, and hashtag sets—or add 1–2 pay-as-you-go Reels for weekend footfall and small ₹5,000–₹20,000 local ads.',
    results:
      'An always-active, trustworthy profile ready to upgrade seamlessly into Growth whenever the business wants 4 monthly Reels and weekday DM management.',
    topPosts: [
      { rank: 1, metric: 'Template', title: 'Weekend brew menu & roast timings graphic' },
      { rank: 2, metric: 'Add-on Reel', title: '15-second slow pour ASMR with cafe location tag' },
      { rank: 3, metric: 'Carousel', title: '3 gifting packs available for walk-in pickup' },
    ],
    chartSubtitle: 'Illustrative consistency curve from Starter onboarding into Growth.',
    chartPoints: [
      { label: 'Wk 0', value: 15, display: 'Audit' },
      { label: 'Mo 1', value: 42, display: '12 posts' },
      { label: 'Mo 2', value: 70, display: '+Reels' },
      { label: 'Mo 3', value: 100, display: 'Growth' },
    ],
    quote:
      '“Start small with Starter at ₹9,999, keep your calendar approved by Day 25, and scale into Growth when your audience and footfall are ready.”',
    quoteAuthor: 'IDM Creative Space',
    quoteRole: 'Local Business Playbook',
  },
  {
    slug: 'kalam-advisory',
    brand: 'Kalam Advisory',
    handle: '@kalamadvisory',
    industry: 'B2B Consulting & Services · Sample Playbook',
    platform: 'LinkedIn',
    platformDetail: 'LinkedIn, X, YouTube Shorts & Instagram',
    recommendedPlan: 'Premium (₹59,999/mo)',
    services: '28–30 posts/mo, 8 short videos, A/B paid testing, live dashboard',
    headline: 'Sample Playbook: Multi-Platform Authority & Lead Generation',
    subheadline:
      'How established B2B firms and scaling Indian brands run 3–5 platforms with custom motion graphics, 8 monthly videos, and live ROI dashboards.',
    beforeMetric: '1 channel',
    afterMetric: '3–5 feeds',
    afterLabel: 'Premium cadence',
    heroCaption: 'How Hyderabad & Bengaluru SMEs turn founder Shorts and LinkedIn into inbound leads',
    heroViews: 'Premium Format',
    image: MEDIA.founder,
    tint: '#D3E7F2',
    summaryMetric: '₹59,999',
    summaryMetricLabel: 'Premium plan · 28–30 posts + 8 videos',
    summaryBlurb:
      'Full 3–5 platform coverage across Instagram, Facebook, LinkedIn, YouTube & X with A/B tested ads, competitor benchmarking, and a live dashboard.',
    kpis: [
      {
        label: 'Volume',
        value: '28–30',
        detail: 'posts/month incl. 8 short videos',
        note: 'custom graphics + motion',
      },
      {
        label: 'Optimization',
        value: 'A/B Ads',
        detail: 'multiple paid campaigns + testing',
        note: 'micro-influencer outreach included',
      },
      {
        label: 'Visibility',
        value: 'Live',
        detail: 'live analytics dashboard + strategy call',
        note: 'onboarding competitor audit',
      },
    ],
    challenge:
      'Growing B2B and multi-city brands need consistent presence across LinkedIn, YouTube Shorts, Instagram, and X—plus continuous creative A/B testing—without hiring a 4-person internal department.',
    playbook:
      'Comprehensive onboarding audit and competitor benchmarking, followed by 28–30 tailored posts across 3–5 platforms, 8 short videos, micro-creator collabs, and monthly strategy calls.',
    results:
      'Decision-makers gain a unified brand voice across every search touchpoint and a live dashboard tracking reach, qualified enquiries, and cost per result.',
    topPosts: [
      { rank: 1, metric: 'Founder Clip', title: '3 questions Indian B2B buyers ask before signing' },
      { rank: 2, metric: 'Motion Deck', title: 'Cost breakdown: In-house team vs monthly studio' },
      { rank: 3, metric: 'YT Short', title: '60-second case teardown in plain English' },
    ],
    chartSubtitle: 'Illustrative Premium multi-channel coverage across 90 days.',
    chartPoints: [
      { label: 'Audit', value: 20, display: 'Benchmark' },
      { label: 'Mo 1', value: 52, display: '30 posts' },
      { label: 'Mo 2', value: 78, display: 'A/B Ads' },
      { label: 'Mo 3', value: 100, display: 'Full Funnel' },
    ],
    quote:
      '“Premium combines full-month creative velocity, motion design, A/B paid testing, and a live dashboard under one clear ₹59,999 monthly retainer.”',
    quoteAuthor: 'IDM Creative Space',
    quoteRole: 'Enterprise & B2B Playbook',
  },
];

export interface AdditionalPlaybookWin {
  id: string;
  sector: string;
  platform: PlatformKey;
  title: string;
  metric: string;
  metricLabel: string;
  tint: string;
  caseSlug?: string;
}

export const MORE_PLAYBOOKS: AdditionalPlaybookWin[] = [
  {
    id: 'w1',
    sector: 'D2C Skincare',
    platform: 'Instagram Reels',
    title: 'Bilingual Telugu/Hindi + EN product routine Reels + Meta retargeting',
    metric: '₹24,999',
    metricLabel: 'Growth · 20 posts + 4 Reels',
    tint: '#CFE8DA',
    caseSlug: 'aarohi-botanicals',
  },
  {
    id: 'w2',
    sector: 'Boutiques & Ethnic Wear',
    platform: 'Instagram Reels',
    title: 'Festive draping Reels linked straight to WhatsApp catalog & IG tags',
    metric: '2-tap',
    metricLabel: 'WhatsApp + IG Social Shop',
    tint: '#FFF6CF',
    caseSlug: 'kaveri-looms',
  },
  {
    id: 'w3',
    sector: 'Cafés & Local Retail',
    platform: 'Facebook',
    title: 'Consistent branded menu & offer posts for neighborhood discovery',
    metric: '₹9,999',
    metricLabel: 'Starter · 12 posts / month',
    tint: '#F9DCC4',
    caseSlug: 'deccan-filter-co',
  },
  {
    id: 'w4',
    sector: 'Fitness & EdTech',
    platform: 'YouTube Shorts',
    title: '60-second regional mobility & explainer Shorts for steady inbound leads',
    metric: '8 videos',
    metricLabel: 'Premium · YT Shorts + Reels',
    tint: '#DCD6F4',
  },
  {
    id: 'w5',
    sector: 'B2B & Consultants',
    platform: 'LinkedIn',
    title: 'Founder-led POV carousels, audits, and multi-channel B2B credibility',
    metric: '₹59,999',
    metricLabel: 'Premium · 3–5 platforms',
    tint: '#D3E7F2',
    caseSlug: 'kalam-advisory',
  },
  {
    id: 'w6',
    sector: 'Founder & Brand Updates',
    platform: 'X',
    title: 'Crisp threads, launch announcements, and community engagement',
    metric: '30 posts',
    metricLabel: 'Included in 3–5 channel Premium',
    tint: '#E6F0D8',
  },
];
