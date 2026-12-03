import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import type Lenis from 'lenis';
import {
  Play,
  Check,
  X,
  Heart,
  MessageCircle,
  Send,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import {
  BRAND_INFO,
  HERO_REELS,
  INDIA_CAPABILITY_PILLARS_ROW_1,
  INDIA_CAPABILITY_PILLARS_ROW_2,
  INDIA_GROWTH_DRIVERS,
  PHONE_SHOWCASE_CASES,
  COMPARISON_ALONE,
  COMPARISON_IDM,
  FEATURED_VERTICALS,
  INDIA_MARKET_NOTES,
  PRICING_PLANS,
  LAUNCH_OFFERS,
  HOME_FAQS,
  MEDIA,
  buildWhatsAppUrl,
  type PlatformKey,
} from '../data/idmData';
import type { AppRoute } from '../components/Navbar';
import {
  CountUpMetric,
  Reveal,
  ResilientImage,
  PlatformIcon,
  SmoothMarquee,
  ScrollTaglineBreak,
  IdmSpark,
  IdmMark,
  CurvedArrow,
} from '../components/MotionPrimitives';
import { IDM_EASE, IDM_SPRING } from '../data/motionTokens';
import { PhoneMockup } from '../components/PhoneMockup';
import { ServicesBento } from '../components/ServicesBento';
import { MonthlyWorkflow } from '../components/MonthlyWorkflow';
import { MonthlyReport } from '../components/MonthlyReport';
import { PackageEstimator } from '../components/PackageEstimator';
import { FaqSection } from '../components/FaqSection';

interface HomePageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
  introVisible?: boolean;
}

const PHONE_FILTERS: ('All' | PlatformKey)[] = ['All', 'Instagram Reels', 'LinkedIn'];

const HERO_FAN_ANGLES = [-9, -4.5, 0, 4.5, 9];
const HERO_FAN_OFFSETS = [28, 8, -8, 8, 28];

export function HomePage({
  onNavigate,
  introVisible = false,
}: HomePageProps) {
  const [phoneFilter, setPhoneFilter] = useState<'All' | PlatformKey>('All');
  const [activeVertical, setActiveVertical] = useState(0);
  const [deckDirection, setDeckDirection] = useState<1 | -1>(1);
  const [deckPaused, setDeckPaused] = useState(false);
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Audit Form State
  const [auditHandle, setAuditHandle] = useState('');
  const [auditContact, setAuditContact] = useState('');
  const [auditPlatform, setAuditPlatform] = useState('Instagram Reels');
  const [auditLang, setAuditLang] = useState('English + Telugu');
  const [auditError, setAuditError] = useState('');
  const [auditSubmitted, setAuditSubmitted] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const { scrollYProgress: showcaseScroll } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });
  const heroSpread = useTransform(showcaseScroll, [0, 1], [0, 26]);
  const heroFloatLeft = useTransform(heroScroll, [0, 1], [0, -24]);
  const heroFloatRight = useTransform(heroScroll, [0, 1], [0, -30]);

  const scrollToTarget = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    const lenis = (window as unknown as { __idmLenis?: Lenis }).__idmLenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const podiumRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: podiumScroll } = useScroll({
    target: podiumRef,
    offset: ['start end', 'end start'],
  });
  // Bounded 16px max parallax so the center phone never climbs into the filter tabs above
  const centerPhoneLift = useTransform(podiumScroll, [0, 1], [8, -8]);
  const sidePhoneLift = useTransform(podiumScroll, [0, 1], [16, 2]);

  useEffect(() => {
    if (deckPaused || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setDeckDirection(1);
      setActiveVertical((prev) => (prev + 1) % FEATURED_VERTICALS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [deckPaused, prefersReducedMotion]);

  const goToVertical = (nextIdx: number, dir?: 1 | -1) => {
    const resolvedDir: 1 | -1 = dir ?? (nextIdx > activeVertical ? 1 : -1);
    setDeckDirection(resolvedDir);
    setActiveVertical(nextIdx);
  };

  const visiblePhones =
    phoneFilter === 'All'
      ? PHONE_SHOWCASE_CASES
      : PHONE_SHOWCASE_CASES.filter((c) => c.platform === phoneFilter);

  const growthPlan = PRICING_PLANS.find((p) => p.id === 'growth')!;
  const starterPlan = PRICING_PLANS.find((p) => p.id === 'starter')!;
  const premiumPlan = PRICING_PLANS.find((p) => p.id === 'premium')!;

  const currentCard = FEATURED_VERTICALS[activeVertical];
  const nextCardIdx = (activeVertical + 1) % FEATURED_VERTICALS.length;
  const thirdCardIdx = (activeVertical + 2) % FEATURED_VERTICALS.length;
  const nextCard = FEATURED_VERTICALS[nextCardIdx];
  const thirdCard = FEATURED_VERTICALS[thirdCardIdx];

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditHandle.trim()) {
      setAuditError('Please enter your Instagram, YouTube, or business handle.');
      return;
    }
    const contactVal = auditContact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const isValidPhone = /^[+\d][\d\s-]{8,}$/.test(contactVal);
    if (!contactVal || (!isValidEmail && !isValidPhone)) {
      setAuditError('Please enter a valid WhatsApp number or work email.');
      return;
    }
    setAuditError('');
    setAuditSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION — LUMINOUS STUDIO EDITORIAL STAGE + FLANKING OBJECTIVE CARDS + OBJECTIVE BAR */}
      <section
        ref={heroRef}
        className="relative min-h-[calc(100svh-70px)] idm-hero-backdrop flex flex-col justify-between pt-5 pb-4 md:pt-8 md:pb-6 overflow-x-clip"
      >
        {/* Subtle Architectural Orbit Backdrop Guide (pure decorative context) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
        >
          <div className="w-[760px] h-[760px] md:w-[980px] md:h-[980px] rounded-full border border-[#092344]/[0.045]" />
          <div className="absolute w-[520px] h-[520px] md:w-[680px] md:h-[680px] rounded-full border border-dashed border-[#092344]/[0.05]" />
        </div>

        <div className="relative max-w-[1340px] mx-auto px-5 md:px-8 w-full my-auto py-2">
          <div className="grid grid-cols-1 xl:grid-cols-[256px_minmax(0,1fr)_256px] items-center gap-6 xl:gap-7">
            {/* LEFT WING: Creative Production & Regional Content Objective Cards (Desktop xl+) */}
            <motion.div
              style={{ y: heroFloatLeft }}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              animate={
                introVisible && !prefersReducedMotion
                  ? { opacity: 0, x: -24 }
                  : { opacity: 1, x: 0 }
              }
              transition={{ duration: 0.75, delay: 0.2, ease: IDM_EASE }}
              className="hidden xl:flex flex-col items-end gap-4"
            >
              <div className="self-start inline-flex items-center gap-2 rounded-full bg-[#FFF6CF] border border-[#092344]/10 shadow-[0_12px_28px_-14px_rgba(9,35,68,0.18)] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#092344] -rotate-2">
                <Sparkles className="w-3.5 h-3.5 text-[#F2B705]" />
                <span>Free audit · First 10 clients</span>
              </div>

              <button
                type="button"
                onClick={() => scrollToTarget('playbooks')}
                className="group w-full rounded-[24px] p-3.5 bg-white/95 border border-[#092344]/[0.09] shadow-[0_24px_54px_-22px_rgba(9,35,68,0.2)] hover:border-[#092344]/25 active:scale-[0.98] -rotate-2 hover:rotate-0 transition-[transform,border-color,box-shadow] duration-200 text-left cursor-pointer"
                aria-label="Inspect Reels and Regional Hooks objective"
              >
                <div className="relative aspect-[16/10] rounded-[10px] overflow-hidden bg-[#092344]">
                  <ResilientImage
                    src={MEDIA.boutique}
                    alt="IDM Creative Space sample boutique Reel"
                    outlined
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFD21E] text-[#092344] text-[9.5px] font-mono-tabular font-semibold">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                    <span>4–8 Reels / mo</span>
                  </span>
                  <span className="absolute bottom-2 left-2.5 text-[10.5px] font-semibold text-white">
                    @kaverilooms · Social Shop
                  </span>
                </div>
                <div className="mt-3 px-0.5">
                  <p className="text-[13px] font-semibold text-[#092344] flex items-center justify-between">
                    <span>Creative + Regional Hooks</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#526074] group-hover:text-[#092344] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#526074] leading-snug">
                    Monthly calendars locked by Day 25 with 2 revision rounds.
                  </p>
                </div>
              </button>

              <div className="self-center inline-flex items-center gap-1.5 rounded-full bg-[#CFE8DA]/80 border border-[#092344]/[0.08] px-3.5 py-1.5 text-[11px] font-semibold text-[#092344] rotate-1">
                <Check className="w-3 h-3 text-[#20593B] stroke-[2.5]" />
                <span>Full content ownership</span>
              </div>
            </motion.div>

            {/* CENTER FOCAL COLUMN: Platform Strip · Display Headline · Value Prop · Primary CTA */}
            <div className="max-w-[700px] mx-auto text-center">
              {/* Indian Platform Strip */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={
                  introVisible && !prefersReducedMotion
                    ? { opacity: 0, y: 10 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.5, ease: IDM_EASE }}
                className="flex justify-center"
              >
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white/90 border border-[#092344]/[0.08] shadow-2xs px-3 sm:px-4 py-1.5 text-[11.5px] sm:text-[12.5px] font-medium text-[#526074] whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 text-[#092344]">
                    <PlatformIcon platform="Instagram Reels" className="w-3.5 h-3.5" />
                    <PlatformIcon platform="YouTube Shorts" className="w-3.5 h-3.5" />
                    <PlatformIcon platform="Facebook" className="w-3.5 h-3.5" />
                    <PlatformIcon platform="LinkedIn" className="w-3.5 h-3.5" />
                    <PlatformIcon platform="X" className="w-3.5 h-3.5" />
                  </span>
                  <span className="sm:hidden">Reels · Shorts · FB · LinkedIn · X</span>
                  <span className="hidden sm:inline">Instagram Reels · YouTube Shorts · Facebook · LinkedIn · X</span>
                </div>
              </motion.div>

              {/* Tablet / Small Desktop Pill Strip (only shown below xl where wings collapse) */}
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 xl:hidden">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6CF] border border-[#092344]/10 px-3 py-1 text-[11.5px] font-semibold text-[#092344]">
                  <Sparkles className="w-3 h-3 text-[#F2B705]" />
                  <span>Free audit · First 10 clients</span>
                </span>
                <span className="inline-flex items-center rounded-full bg-white/90 border border-[#092344]/[0.1] px-3 py-1 text-[11.5px] font-semibold text-[#092344]">
                  English · తెలుగు · हिन्दी · தமிழ்
                </span>
              </div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={
                  introVisible && !prefersReducedMotion
                    ? { opacity: 0, y: 18 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.65, delay: 0.06, ease: IDM_EASE }}
                className="relative inline-block mt-4 sm:mt-5 text-[36px] sm:text-[58px] md:text-[66px] xl:text-[72px] font-semibold tracking-[-0.035em] leading-[1.04] sm:leading-[1.03] text-[#092344]"
              >
                <IdmSpark className="w-5 h-5 sm:w-6 sm:h-6 -mt-8 sm:-mt-10 mr-1.5" />
                Social media growth
                <br />
                built for{' '}
                <span className="font-serif-editorial italic font-normal">Indian brands</span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={
                  introVisible && !prefersReducedMotion
                    ? { opacity: 0, y: 14 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.65, delay: 0.14, ease: IDM_EASE }}
                className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17px] md:text-[18px] text-[#526074] leading-[1.6] max-w-[590px] mx-auto"
              >
                IDM Creative Space turns your social media into a steady source of customers, handling Reels, branded graphics, regional hooks, community replies, paid ads, and monthly analytics from ₹9,999/month.
              </motion.p>

              {/* Single Primary CTA Above the Fold */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={
                  introVisible && !prefersReducedMotion
                    ? { opacity: 0, y: 14 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.65, delay: 0.2, ease: IDM_EASE }}
                className="mt-6 flex items-center justify-center"
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="inline-flex items-center justify-center px-8 py-3.5 sm:py-4 rounded-full idm-btn-navy text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book discovery call
                </button>
              </motion.div>
            </div>

            {/* RIGHT WING: Performance, Multilingual Reach & Direct Ad Spend Objective Cards (Desktop xl+) */}
            <motion.div
              style={{ y: heroFloatRight }}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              animate={
                introVisible && !prefersReducedMotion
                  ? { opacity: 0, x: 24 }
                  : { opacity: 1, x: 0 }
              }
              transition={{ duration: 0.75, delay: 0.25, ease: IDM_EASE }}
              className="hidden xl:flex flex-col items-start gap-4"
            >
              <div className="self-end inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#092344]/[0.1] shadow-[0_14px_30px_-14px_rgba(9,35,68,0.18)] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#092344] rotate-2">
                <span>English · తెలుగు · हिन्दी · தமிழ்</span>
              </div>

              <button
                type="button"
                onClick={() => scrollToTarget('packages')}
                className="group w-full rounded-[24px] p-4 bg-[#092344] text-white border border-white/10 shadow-[0_26px_54px_-20px_rgba(9,35,68,0.42)] hover:bg-[#0D2E57] active:scale-[0.98] rotate-2 hover:rotate-0 transition-[transform,background-color] duration-200 text-left cursor-pointer"
                aria-label="Compare IDM Creative Space INR packages and ROI tracking"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75">
                    <TrendingUp className="w-3.5 h-3.5 text-[#FFD21E]" />
                    <span>Sample D2C Trajectory</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFD21E] text-[#092344] text-[9.5px] font-mono-tabular font-semibold">
                    0% Markup
                  </span>
                </div>

                <div className="mt-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[28px] font-semibold font-mono-tabular tracking-tight leading-none text-white">
                      184K
                    </p>
                    <p className="mt-1 text-[10.5px] text-white/70">
                      Reach / mo · ₹68/lead
                    </p>
                  </div>

                  {/* Miniature Gold Trajectory Sparkline */}
                  <svg viewBox="0 0 88 34" className="w-20 h-9 shrink-0" aria-hidden="true">
                    <polyline
                      fill="none"
                      stroke="rgba(255,210,30,0.28)"
                      strokeWidth="2"
                      points="4,28 24,24 44,19 64,11 82,6"
                    />
                    <polyline
                      fill="none"
                      stroke="#FFD21E"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="4,28 24,24 44,19 64,11 82,6"
                    />
                    <circle cx="82" cy="6" r="3.5" fill="#FFD21E" />
                  </svg>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/12 flex items-center justify-between text-[10.5px]">
                  <span className="text-white/80">Direct ad spend</span>
                  <span className="font-mono-tabular font-semibold text-[#FFD21E]">
                    From ₹9,999/mo
                  </span>
                </div>
              </button>

              <div className="self-center inline-flex items-center gap-1.5 rounded-full bg-[#F9DCC4]/75 border border-[#092344]/[0.08] px-3.5 py-1.5 text-[11px] font-semibold text-[#092344] -rotate-1">
                <span>WhatsApp + IG Social Commerce</span>
              </div>
            </motion.div>
          </div>

          {/* Grounded Studio Objective Anchor Bar inside the opening fold (visible across Mobile & Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              introVisible && !prefersReducedMotion
                ? { opacity: 0, y: 16 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.65, delay: 0.28, ease: IDM_EASE }}
            className="mt-5 md:mt-8 max-w-[920px] mx-auto"
          >
            <div className="rounded-[22px] bg-white/90 backdrop-blur-md border border-[#092344]/[0.08] shadow-[0_14px_38px_-20px_rgba(9,35,68,0.14)] grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#092344]/[0.07] overflow-hidden">
              {[
                { label: 'Weekly output', value: '12–30 posts', sub: 'Reels, Shorts & carousels' },
                { label: 'Regional hooks', value: '4+ languages', sub: 'Telugu · Hindi · Tamil · EN' },
                { label: 'INR retainers', value: '₹9,999/mo+', sub: 'Ad spend direct to Meta' },
                { label: 'Calm workflow', value: 'Day 25 lock', sub: '2 revisions per month' },
              ].map((pillar) => (
                <div key={pillar.label} className="px-3 sm:px-4 py-2.5 md:py-3.5 text-center md:text-left">
                  <p className="text-[10.5px] font-semibold text-[#132C68]">{pillar.label}</p>
                  <p className="mt-0.5 text-[15px] sm:text-[16px] font-semibold font-mono-tabular text-[#092344]">
                    {pillar.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#526074] truncate">{pillar.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Anchored Bottom Fold Scroll Cue into Section 2 */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={introVisible && !prefersReducedMotion ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35, ease: IDM_EASE }}
          className="relative flex justify-center pt-1"
        >
          <button
            type="button"
            onClick={() => scrollToTarget('showcase-stage')}
            className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-[12.5px] font-medium text-[#526074] hover:text-[#092344] active:scale-[0.96] transition-[color,transform] duration-150 cursor-pointer"
          >
            <span className="font-serif-editorial italic text-[14.5px]">
              Scroll for Reel showcase &amp; formats
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#F2B705] group-hover:translate-y-0.5 transition-transform duration-200" />
          </button>
        </motion.div>
      </section>

      {/* 2. DEDICATED 5-PHONE ARCHED REEL SHOWCASE + INDIA CAPABILITIES MARQUEE */}
      <section
        id="showcase-stage"
        ref={showcaseRef}
        className="scroll-mt-20 py-16 md:py-24 border-t border-[#092344]/[0.05] overflow-x-clip"
      >
        <div className="max-w-[1160px] mx-auto px-5 md:px-8">
          <Reveal className="max-w-xl mx-auto text-center mb-10">
            <p className="text-[12.5px] font-semibold tracking-tight text-[#132C68]">
              Live feed craftsmanship
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#092344]">
              Short-form formats built for{' '}
              <span className="font-serif-editorial italic font-normal">Indian feeds</span>
            </h2>
          </Reveal>

          {/* 5-Card Arched Fanned Phone Showcase Over Soft Sun-Pastel Aura */}
          <div className="relative pt-8 pb-6 idm-aura-hero rounded-[44px]">
            <motion.div
              style={{ gap: heroSpread }}
              className="flex items-center justify-center -space-x-5 sm:-space-x-3 md:space-x-0 px-2"
            >
              {HERO_REELS.map((reel, idx) => {
                const angle = HERO_FAN_ANGLES[idx];
                const yOffset = HERO_FAN_OFFSETS[idx];

                return (
                  <motion.button
                    key={reel.id}
                    type="button"
                    initial={{ opacity: 0, y: yOffset + 34, rotate: angle * 0.6 }}
                    whileInView={{ opacity: 1, y: yOffset, rotate: angle }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.08 + idx * 0.06,
                      ease: IDM_EASE,
                    }}
                    whileHover={{
                      y: yOffset - 18,
                      rotate: 0,
                      scale: 1.05,
                      zIndex: 40,
                      transition: IDM_SPRING,
                    }}
                    onClick={() =>
                      reel.caseSlug
                        ? onNavigate({ page: 'case-study', slug: reel.caseSlug })
                        : onNavigate({ page: 'results' })
                    }
                    aria-label={`Open ${reel.brand} sample playbook`}
                    className={`group relative w-[140px] sm:w-[172px] md:w-[196px] aspect-[9/15.2] rounded-[26px] overflow-hidden border-[3.5px] border-[#092344] bg-[#092344] shadow-[0_26px_54px_-22px_rgba(9,35,68,0.42)] cursor-pointer shrink-0 text-left ${
                      idx === 2 ? 'z-30' : idx === 1 || idx === 3 ? 'z-20' : 'z-10 hidden sm:block'
                    }`}
                  >
                    <ResilientImage
                      src={reel.image}
                      alt={`${reel.brand} ${reel.platform} sample playbook`}
                      fallbackBg={reel.tint}
                      fallbackLabel={reel.handle}
                      outlined
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/85" />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-mono-tabular font-semibold shadow-xs ${
                          reel.isHighlight
                            ? 'bg-[#FFD21E] text-[#092344]'
                            : 'bg-white/95 text-[#092344]'
                        }`}
                      >
                        <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                        <span>{reel.badgeLabel}</span>
                      </span>
                    </div>

                    {/* Bottom Handle & Format Subtitle */}
                    <div className="absolute bottom-3.5 inset-x-3.5 text-left text-white">
                      <p className="text-[12.5px] font-semibold leading-tight truncate">
                        {reel.handle}
                      </p>
                      <p className="text-[10.5px] font-mono-tabular text-white/85 mt-0.5 truncate">
                        {reel.formatSubtitle}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Centered Curved Arrow + "Explore sample playbooks" Link */}
            <div className="mt-12 flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'results' })}
                className="group min-h-[44px] px-4 py-1.5 inline-flex flex-col items-center justify-center gap-1 text-[#526074] hover:text-[#092344] active:scale-[0.96] transition-[color,transform] duration-150 cursor-pointer"
              >
                <CurvedArrow
                  direction="up"
                  className="w-5 h-5 text-[#F2B705] group-hover:-translate-y-0.5 transition-transform"
                />
                <span className="font-serif-editorial italic text-[16px]">
                  Explore sample playbooks
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Smooth Dual-Row Capability & Sector Marquee */}
        <div className="mt-10 space-y-3.5 py-3">
          <SmoothMarquee direction="left" speed={42} gap={14}>
            {[...INDIA_CAPABILITY_PILLARS_ROW_1, ...INDIA_CAPABILITY_PILLARS_ROW_1].map(
              (item, idx) => (
                <span
                  key={`r1-${item}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F7F5EF] border border-[#092344]/[0.08] px-4 py-2 text-[13.5px] font-semibold tracking-tight text-[#092344]/80 hover:text-[#092344] hover:border-[#092344]/20 hover:bg-[#FFF6CF]/60 transition-colors duration-200 whitespace-nowrap shrink-0 select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F2B705]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              )
            )}
          </SmoothMarquee>

          <SmoothMarquee direction="right" speed={34} gap={14}>
            {[...INDIA_CAPABILITY_PILLARS_ROW_2, ...INDIA_CAPABILITY_PILLARS_ROW_2].map(
              (item, idx) => (
                <span
                  key={`r2-${item}-${idx}`}
                  className="inline-flex items-center rounded-full bg-white border border-[#092344]/[0.08] px-4 py-1.5 font-serif-editorial italic text-[16px] text-[#526074] hover:text-[#092344] hover:border-[#092344]/20 transition-colors duration-200 whitespace-nowrap shrink-0 select-none"
                >
                  {item}
                </span>
              )
            )}
          </SmoothMarquee>
        </div>
      </section>

      {/* 2. BUILT FOR INDIA 2026 — 4-COLUMN DELIVERABLE & GROWTH LEVER STRIP */}
      <section className="py-12 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-8">
          <Reveal>
            <div className="rounded-[36px] idm-aura-growth border border-[#092344]/[0.08] px-6 py-14 md:px-14 md:py-18 text-center">
              <h2 className="relative inline-block text-[32px] sm:text-[42px] md:text-[50px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
                <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
                Consistent growth,
                <br />
                <span className="font-serif-editorial italic font-normal">
                  zero guesswork
                </span>
              </h2>
              <p className="mt-4 text-[15.5px] text-[#526074] max-w-lg mx-auto leading-relaxed">
                Short-form video, regional-language hooks, small monthly ad budgets, and social commerce built around how Indian audiences actually buy.
              </p>

              {/* 4-Column Hairline-Divided Strip */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#092344]/[0.08]">
                {INDIA_GROWTH_DRIVERS.map((stat, idx) => (
                  <div key={stat.id} className="py-6 sm:py-2 px-5 flex flex-col items-center">
                    <span className="text-[11.5px] font-semibold text-[#132C68] mb-3">
                      {stat.eyebrow}
                    </span>
                    <p className="text-[40px] md:text-[46px] font-semibold font-mono-tabular tracking-[-0.03em] leading-none text-[#092344]">
                      <CountUpMetric
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        italicSuffix={idx === 1 || idx === 2}
                      />
                    </p>
                    <p className="mt-3 text-[14px] font-semibold text-[#092344]">{stat.label}</p>
                    <p className="mt-0.5 text-[12.5px] text-[#526074]">{stat.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'pricing' })}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full idm-btn-navy text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Compare INR packages
                </button>
                <span className="inline-flex items-center gap-1.5 font-serif-editorial italic text-[15px] text-[#526074]">
                  <CurvedArrow direction="left" className="w-4 h-4 text-[#092344]/60" />
                  ad spend paid directly by you, never marked up
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SAMPLE PLAYBOOKS PODIUM — 3 INTERACTIVE PHONES WITH SCROLL PARALLAX */}
      <section ref={podiumRef} id="playbooks" className="py-16 md:py-24 scroll-mt-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-8">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
              <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
              Formats built to convert,
              <br />
              <span className="font-serif-editorial italic font-normal">feed by feed</span>
            </h2>
            <p className="mt-4 text-[16px] text-[#526074] leading-relaxed max-w-lg mx-auto">
              Preview our sample campaign formats across Indian retail, D2C, and B2B—tap any phone to inspect the monthly playbook.
            </p>

            {/* Interactive Segmented Platform Filter */}
            <div className="mt-7 flex justify-center">
              <div
                role="tablist"
                aria-label="Filter playbooks by platform"
                className="inline-flex items-center p-1 rounded-full bg-[#F7F5EF] border border-[#092344]/[0.08]"
              >
                {PHONE_FILTERS.map((platform) => {
                  const active = phoneFilter === platform;
                  return (
                    <button
                      key={platform}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPhoneFilter(platform)}
                      className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active ? 'text-[#FFD21E] font-semibold' : 'text-[#526074] hover:text-[#092344]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="podium-filter-pill"
                          className="absolute inset-0 rounded-full bg-[#092344] shadow-xs"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{platform}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* 3-Phone Podium Layout — Generous Clear Space Below Filter Bar */}
          <div
            className={`mt-14 md:mt-16 pt-6 grid items-end gap-10 lg:gap-8 ${
              visiblePhones.length === 1
                ? 'grid-cols-1 max-w-sm mx-auto'
                : visiblePhones.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto'
                : 'grid-cols-1 lg:grid-cols-3'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {visiblePhones.map((item, idx) => {
                const isCenterPodium = visiblePhones.length === 3 && idx === 1;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: IDM_EASE }}
                    style={{ y: isCenterPodium ? centerPhoneLift : sidePhoneLift }}
                    className={`flex flex-col items-center group/phone ${
                      isCenterPodium ? 'lg:pb-4' : ''
                    }`}
                  >
                    <div
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/phone:-translate-y-2 ${
                        isCenterPodium ? 'lg:scale-[1.04] origin-center' : ''
                      }`}
                    >
                      <PhoneMockup
                        handle={item.handle}
                        platform={item.platform}
                        feedTab={item.feedTab}
                        image={item.image}
                        caption={item.caption}
                        viewsBadge={item.viewsBadge}
                        likes={item.likes}
                        comments={item.comments}
                        shares={item.shares}
                        saves={item.saves}
                        compact={!isCenterPodium}
                        onInspect={() => onNavigate({ page: 'case-study', slug: item.slug })}
                      />
                    </div>

                    {/* Typographic Footer Below Each Phone */}
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'case-study', slug: item.slug })}
                      className="group mt-7 text-center cursor-pointer rounded-xl px-4 py-2"
                    >
                      <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#526074] group-hover:text-[#092344] transition-colors">
                        <PlatformIcon platform={item.platform} className="w-3.5 h-3.5 text-[#092344]" />
                        <span>
                          {item.platform} · {item.brand}
                        </span>
                      </p>
                      <p className="mt-1.5 text-[36px] md:text-[42px] font-semibold font-mono-tabular tracking-[-0.03em] leading-none text-[#092344]">
                        {item.statDisplay}
                      </p>
                      <p className="mt-1.5 text-[13.5px] text-[#526074] inline-flex items-center gap-1 group-hover:text-[#092344] transition-colors">
                        <span>{item.statLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-150" />
                      </p>
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. MANDATORY EDITORIAL TAGLINE SCROLL REVEAL */}
      <ScrollTaglineBreak
        kicker="One cohesive system"
        statement="Clear content calendars, regional hooks, social commerce, and transparent monthly analytics aligned to real Indian customer growth."
      />

      {/* 5. SERVICES BENTO GRID */}
      <ServicesBento onBookCall={() => onNavigate({ page: 'contact' })} />

      {/* 6. ONBOARDING & MONTHLY WORKFLOW STAIRCASE */}
      <MonthlyWorkflow onBookCall={() => onNavigate({ page: 'contact' })} />

      {/* 7. MONTH-END REPORT & APPROVAL DASHBOARD */}
      <MonthlyReport onBookCall={() => onNavigate({ page: 'contact' })} />

      {/* 8. WHY BRANDS SWITCH TO IDM CREATIVE SPACE — VS SPLIT */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8">
          <Reveal className="max-w-xl mx-auto text-center mb-14">
            <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
              <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
              Why brands switch to
              <br />
              <span className="font-serif-editorial italic font-normal">IDM Creative Space</span>
            </h2>
            <p className="mt-4 text-[16px] text-[#526074] leading-relaxed">
              Consistent Reels, regional hooks, weekday DM care, and transparent INR billing—without the cost of building an internal media team.
            </p>
          </Reveal>

          <Reveal>
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {/* Centered Overlapping Dark Navy VS Medallion */}
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-[#092344] text-[#FFD21E] font-serif-editorial italic text-[17px] shadow-[0_12px_28px_-8px_rgba(9,35,68,0.45)] ring-4 ring-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
              >
                vs
              </div>

              {/* Left Card: Doing it alone */}
              <div className="rounded-[30px] bg-[#F7F5EF] border border-[#092344]/[0.07] p-7 md:p-9 flex flex-col justify-between gap-10">
                <div>
                  <h3 className="text-[22px] font-semibold tracking-tight text-[#092344]">
                    Managing it ad hoc
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#526074]">
                    In-house overload or scattered freelancers
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {COMPARISON_ALONE.map((point) => (
                      <div
                        key={point}
                        className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#092344]/[0.07] px-3.5 py-2.5 text-[13px] text-[#526074] shadow-2xs"
                      >
                        <X className="w-3.5 h-3.5 text-[#9A9A9A] shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="font-serif-editorial italic text-[16px] text-[#526074]">
                  Sound familiar?
                </p>
              </div>

              {/* Right Card: With IDM Creative Space */}
              <div className="rounded-[30px] idm-aura-peach-lavender border border-[#092344]/[0.08] p-7 md:p-9 flex flex-col justify-between gap-6 overflow-hidden">
                <div>
                  <div className="flex items-center gap-2.5">
                    <IdmMark variant="mark" className="w-8 h-8 shrink-0" />
                    <h3 className="text-[22px] font-semibold tracking-tight text-[#092344]">
                      With IDM Creative Space
                    </h3>
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#526074]">
                    From ₹9,999/month (+ GST) · Recommended 3-month sprint
                  </p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
                    <ul className="sm:col-span-7 space-y-2.5">
                      {COMPARISON_IDM.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 rounded-xl bg-white/95 border border-[#092344]/[0.07] px-3.5 py-2.5 text-[13px] font-medium text-[#092344] shadow-2xs"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Embedded Mini Sample Post Card */}
                    <div className="sm:col-span-5 relative">
                      <div className="rounded-2xl bg-white p-2.5 border border-[#092344]/[0.08] shadow-[0_18px_36px_-18px_rgba(9,35,68,0.22)]">
                        <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#092344] px-1 mb-1.5">
                          <span>@kaverilooms</span>
                        </div>
                        <div className="aspect-[4/4.4] rounded-xl overflow-hidden bg-[#092344]">
                          <ResilientImage
                            src={MEDIA.boutique}
                            alt="@kaverilooms Indian boutique social commerce sample"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="mt-2 px-1 flex items-center justify-between text-[10px] font-mono-tabular text-[#526074]">
                          <span className="inline-flex items-center gap-1 text-[#092344] font-semibold">
                            <Heart className="w-2.5 h-2.5 fill-[#092344]" /> Reels
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageCircle className="w-2.5 h-2.5" /> DMs
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Send className="w-2.5 h-2.5" /> Shop
                          </span>
                        </div>
                      </div>
                      <div className="absolute -top-3 -left-4 rounded-full bg-[#FFD21E] border border-white shadow-sm px-2.5 py-1 text-[10.5px] font-semibold text-[#092344] whitespace-nowrap">
                        WhatsApp + IG Shop
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full idm-btn-navy text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Week 0 discovery call
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. INDIAN SECTORS & PLAYBOOK DECK + DUAL-ROW INDIA MARKET NOTES */}
      <section id="sectors" className="py-16 md:py-24 scroll-mt-20 overflow-x-clip">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8">
          <Reveal className="max-w-xl mx-auto text-center mb-12">
            <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
              <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
              Tailored to your{' '}
              <span className="font-serif-editorial italic font-normal">Indian market</span>
            </h2>
          </Reveal>

          {/* Interactive Layered 3D Card Deck (Peeks Cleanly Downward + Auto-Advances + Swipeable) */}
          <div
            onMouseEnter={() => setDeckPaused(true)}
            onMouseLeave={() => setDeckPaused(false)}
            onFocusCapture={() => setDeckPaused(true)}
            onBlurCapture={() => setDeckPaused(false)}
            className="max-w-[720px] mx-auto relative pt-2 pb-12"
          >
            <div className="relative">
              {/* Layer 3 (Bottom-most depth card peeking cleanly below) */}
              <div
                aria-hidden="true"
                style={{ backgroundColor: `${thirdCard.accent}90` }}
                className="hidden sm:block absolute inset-0 rounded-[30px] border border-[#092344]/[0.06] translate-y-6 scale-[0.92] origin-bottom opacity-60 pointer-events-none transition-colors duration-300"
              />

              {/* Layer 2 (Next card peeking cleanly below front card — click advances) */}
              <div
                aria-hidden="true"
                onClick={() => goToVertical(nextCardIdx, 1)}
                style={{ backgroundColor: `${nextCard.accent}c8` }}
                className="hidden sm:block absolute inset-0 rounded-[30px] border border-[#092344]/[0.07] translate-y-3 scale-[0.96] origin-bottom opacity-85 shadow-sm cursor-pointer transition-colors duration-300"
              />

              {/* Layer 1 (Active Interactive Front Card) */}
              <div className="relative z-20">
                <AnimatePresence mode="wait" custom={deckDirection}>
                  <motion.article
                    key={currentCard.id}
                    custom={deckDirection}
                    initial={{
                      opacity: 0,
                      x: deckDirection * 36,
                      rotate: deckDirection * 1.4,
                      scale: 0.98,
                    }}
                    animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      x: -deckDirection * 36,
                      rotate: -deckDirection * 1.4,
                      scale: 0.98,
                    }}
                    transition={{ duration: 0.38, ease: IDM_EASE }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55) {
                        goToVertical(nextCardIdx, 1);
                      } else if (info.offset.x > 55) {
                        goToVertical(
                          (activeVertical - 1 + FEATURED_VERTICALS.length) %
                            FEATURED_VERTICALS.length,
                          -1
                        );
                      }
                    }}
                    style={{ backgroundColor: `${currentCard.accent}eb` }}
                    className="rounded-[30px] border border-[#092344]/[0.09] p-5 sm:p-6 md:p-7 shadow-[0_28px_64px_-32px_rgba(9,35,68,0.28)] backdrop-blur-md grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch cursor-grab active:cursor-grabbing touch-pan-y"
                  >
                    <div className="sm:col-span-5 rounded-[20px] overflow-hidden aspect-[4/4.6] bg-[#092344]">
                      <ResilientImage
                        src={currentCard.image}
                        alt={`${currentCard.sector} creative direction`}
                        outlined
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>

                    <div className="sm:col-span-7 flex flex-col justify-between py-1">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#092344]/80">
                          <PlatformIcon platform={currentCard.platform} className="w-3.5 h-3.5" />
                          <span>
                            {currentCard.platform} · {currentCard.sector}
                          </span>
                        </p>

                        <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                          <span className="text-[36px] md:text-[42px] font-semibold font-mono-tabular tracking-tight leading-none text-[#092344]">
                            {currentCard.highlight}
                          </span>
                          <span className="font-serif-editorial italic text-[19px] text-[#092344]/85">
                            {currentCard.highlightSub}
                          </span>
                        </div>

                        <p className="mt-5 text-[15.5px] md:text-[16.5px] font-medium text-[#092344] leading-relaxed">
                          {currentCard.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#092344]/[0.1] flex flex-wrap items-center justify-between gap-2 text-[12px]">
                        <span className="font-semibold text-[#092344]">{currentCard.tagLeft}</span>
                        <span className="px-2.5 py-1 rounded-full bg-white/85 font-medium text-[#092344]">
                          {currentCard.tagRight}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>

            {/* Deck Navigation Controls with Live Auto-Advance Progress Indicator */}
            <div className="mt-9 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous industry playbook"
                onClick={() =>
                  goToVertical(
                    (activeVertical - 1 + FEATURED_VERTICALS.length) % FEATURED_VERTICALS.length,
                    -1
                  )
                }
                className="w-11 h-11 rounded-full bg-white border border-[#092344]/15 flex items-center justify-center text-[#092344] hover:bg-[#092344] hover:text-white active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-0.5" role="tablist" aria-label="Select industry playbook">
                {FEATURED_VERTICALS.map((item, idx) => {
                  const isActive = idx === activeVertical;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={item.sector}
                      onClick={() => goToVertical(idx)}
                      className="min-h-[40px] px-1 inline-flex items-center justify-center cursor-pointer group"
                    >
                      <span
                        className={`relative block h-2.5 rounded-full overflow-hidden transition-[width,background-color] duration-250 ${
                          isActive
                            ? 'w-9 bg-[#092344]/18'
                            : 'w-2.5 bg-[#092344]/20 group-hover:bg-[#092344]/40'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            key={`progress-${activeVertical}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: deckPaused || prefersReducedMotion ? 0.35 : 5.2,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 bg-[#092344] origin-left rounded-full"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label="Next industry playbook"
                onClick={() => goToVertical(nextCardIdx, 1)}
                className="w-11 h-11 rounded-full bg-white border border-[#092344]/15 flex items-center justify-center text-[#092344] hover:bg-[#092344] hover:text-white active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Smooth Dual-Row India Growth Principles Marquee */}
        <div className="mt-10">
          <p className="text-center text-[12px] font-semibold text-[#526074] mb-4">
            How IDM Creative Space operates
          </p>

          <div className="space-y-3 py-1">
            <SmoothMarquee direction="left" speed={38} gap={16}>
              {INDIA_MARKET_NOTES.map((item, idx) => (
                <div key={`note1-${item.headline}-${idx}`} className="w-[314px] shrink-0 py-1.5 group">
                  <div className="h-full rounded-[20px] bg-white border border-[#092344]/[0.08] p-5 flex flex-col justify-between gap-4 shadow-2xs transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:border-[#092344]/20 group-hover:shadow-[0_14px_28px_-14px_rgba(9,35,68,0.18)]">
                    <div>
                      <p className="text-[12.5px] font-semibold font-mono-tabular text-[#092344]">
                        {item.headline}
                      </p>
                      <p className="mt-2 text-[13.5px] text-[#526074] leading-relaxed">
                        {item.quote}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-semibold text-[#092344]">{item.tag}</span>
                      <span className="text-[#526074]">{item.sub}</span>
                    </div>
                  </div>
                </div>
              ))}
            </SmoothMarquee>

            <SmoothMarquee direction="right" speed={32} gap={16}>
              {[...INDIA_MARKET_NOTES.slice(4), ...INDIA_MARKET_NOTES.slice(0, 4)].map(
                (item, idx) => (
                  <div key={`note2-${item.headline}-${idx}`} className="w-[314px] shrink-0 py-1.5 group">
                    <div className="h-full rounded-[20px] bg-white border border-[#092344]/[0.08] p-5 flex flex-col justify-between gap-4 shadow-2xs transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:border-[#092344]/20 group-hover:shadow-[0_14px_28px_-14px_rgba(9,35,68,0.18)]">
                      <div>
                        <p className="text-[12.5px] font-semibold font-mono-tabular text-[#092344]">
                          {item.headline}
                        </p>
                        <p className="mt-2 text-[13.5px] text-[#526074] leading-relaxed">
                          {item.quote}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-semibold text-[#092344]">{item.tag}</span>
                        <span className="text-[#526074]">{item.sub}</span>
                      </div>
                    </div>
                  </div>
                )
              )}
            </SmoothMarquee>
          </div>
        </div>
      </section>

      {/* 10. SIMPLE MONTHLY PLANS — ASYMMETRIC GROWTH + STACKED STARTER/PREMIUM + ESTIMATOR TOGGLE */}
      <section id="packages" className="py-16 md:py-24 scroll-mt-20">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8">
          <Reveal className="max-w-xl mx-auto text-center mb-14">
            <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
              <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
              Simple monthly{' '}
              <span className="font-serif-editorial italic font-normal">packages</span>
            </h2>
            <p className="mt-4 text-[16px] text-[#526074] leading-relaxed">
              Transparent INR pricing (+ GST extra). Start with Starter, grow into Growth, and scale to Premium—ad spend always stays separate.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* LEFT 7 COLS: Featured Growth Plan */}
            <Reveal className="lg:col-span-7">
              <div className="relative h-full rounded-[32px] idm-aura-peach-lavender border border-[#092344]/[0.1] p-8 md:p-10 flex flex-col justify-between gap-8 overflow-hidden">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-serif-editorial italic text-[16px] text-[#092344]">
                      <IdmSpark className="w-3.5 h-3.5" />
                      Recommended
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD21E] text-[#092344] text-[11.5px] font-semibold">
                      20% off Month 1 · 3-mo plan
                    </span>
                  </div>

                  <h3 className="mt-4 text-[26px] font-semibold tracking-tight text-[#092344]">
                    {growthPlan.name}
                  </h3>
                  <p className="mt-1 text-[14.5px] text-[#526074]">{growthPlan.tagline}</p>

                  <div className="mt-6 pb-6 border-b border-[#092344]/[0.08] flex items-baseline gap-2">
                    <span className="text-[46px] md:text-[54px] font-semibold font-mono-tabular tracking-tight leading-none text-[#092344]">
                      {growthPlan.price}
                    </span>
                    <span className="font-serif-editorial italic text-[19px] text-[#526074]">
                      {growthPlan.period}
                    </span>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                    {growthPlan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[13.5px] text-[#092344]">
                        <span className="w-5 h-5 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.6]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 sm:pr-32">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'contact', selectedPlan: growthPlan.name })}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full idm-btn-navy text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {growthPlan.ctaLabel}
                  </button>
                  <span className="font-serif-editorial italic text-[14.5px] leading-snug text-[#526074] max-w-[220px]">
                    {growthPlan.footnote}
                  </span>
                </div>

                {/* Tilted Mini Reel Preview */}
                <motion.div
                  whileHover={{ rotate: 0, y: -6 }}
                  transition={IDM_SPRING}
                  className="hidden sm:block absolute -bottom-3 right-6 w-[110px] aspect-[3/4.3] rounded-[18px] overflow-hidden border-[3px] border-[#092344] shadow-xl rotate-[6deg] bg-[#092344]"
                >
                  <ResilientImage
                    src={MEDIA.skincare}
                    alt="4 Reels per month in Growth"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-full bg-[#FFD21E] text-[#092344] text-[9px] font-mono-tabular font-semibold">
                    4 Reels/mo
                  </span>
                  <span className="absolute bottom-2 left-2 text-[9.5px] font-semibold text-white">
                    20 posts total
                  </span>
                </motion.div>
              </div>
            </Reveal>

            {/* RIGHT 5 COLS: Stacked Starter + Premium Cards */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {[starterPlan, premiumPlan].map((plan, idx) => (
                <Reveal key={plan.id} delay={0.07 * (idx + 1)} className="flex-1">
                  <div className="h-full rounded-[28px] bg-white border border-[#092344]/[0.08] p-7 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[20px] font-semibold tracking-tight text-[#092344]">
                            {plan.name}
                          </h3>
                          <p className="mt-0.5 text-[13.5px] text-[#526074]">{plan.tagline}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-[25px] font-semibold font-mono-tabular tracking-tight text-[#092344]">
                            {plan.price}
                          </span>
                          <span className="font-serif-editorial italic text-[14px] text-[#526074]">
                            /mo
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {plan.features.map((feat) => (
                          <span
                            key={feat}
                            className="inline-flex items-center gap-1.5 text-[12px] text-[#092344]/90 bg-[#F7F5EF] border border-[#092344]/[0.06] rounded-lg px-2.5 py-1"
                          >
                            <Check className="w-3 h-3 text-[#20593B] shrink-0" />
                            <span>{feat}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'contact', selectedPlan: plan.name })}
                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-full idm-btn-navy text-[13px] font-semibold whitespace-nowrap cursor-pointer"
                      >
                        {plan.ctaLabel}
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Honest Commitment + Interactive Add-On & Ad Budget Estimator Drawer */}
          <Reveal delay={0.14} className="mt-9 text-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-[13px] text-[#526074]">
              <span className="font-serif-editorial italic text-[15px] text-[#092344] mr-1">
                Built cleanly:
              </span>
              <span>3-month sprint recommended (1-mo trial available)</span>
              <span aria-hidden="true">·</span>
              <span>GST extra as applicable</span>
              <span aria-hidden="true">·</span>
              <span>Content ownership transfers on full payment</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setEstimatorOpen((prev) => !prev)}
                aria-expanded={estimatorOpen}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF6CF] border border-[#092344]/15 text-[#092344] text-[13px] font-semibold hover:bg-[#FFD21E]/60 active:scale-[0.96] transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>
                  {estimatorOpen
                    ? 'Hide add-on & ad spend estimator'
                    : 'Customize add-ons & ad spend (₹500+)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'pricing' })}
                className="text-[13px] font-semibold text-[#092344] underline underline-offset-4 hover:text-[#132C68] transition-colors cursor-pointer"
              >
                Compare all 10 features &amp; terms
              </button>
            </div>
          </Reveal>

          <AnimatePresence initial={false}>
            {estimatorOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25, ease: IDM_EASE }}
                className="mt-8"
              >
                <PackageEstimator
                  onProceedToContact={({ planName, details }) =>
                    onNavigate({
                      page: 'contact',
                      selectedPlan: planName,
                      selectedAddons: details,
                    })
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 10. LAUNCH OFFERS & FREE SOCIAL MEDIA AUDIT */}
      <section className="py-12 md:py-20">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8">
          <Reveal>
            <div className="relative rounded-[36px] idm-aura-audit border border-[#092344]/[0.08] p-7 md:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Copy + Launch Offers */}
                <div className="lg:col-span-6">
                  <div className="mb-2">
                    <IdmSpark className="w-4 h-4" />
                  </div>
                  <h2 className="text-[34px] md:text-[46px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
                    Claim a free{' '}
                    <span className="font-serif-editorial italic font-normal">social audit</span>
                  </h2>
                  <p className="mt-4 text-[15.5px] text-[#526074] leading-relaxed max-w-md">
                    Available for our first 10 new clients—share your handle and our Hyderabad studio will review your feed, regional hooks, and quick wins.
                  </p>

                  {/* 3 PDF Launch Offers */}
                  <div className="mt-6 space-y-2.5">
                    {LAUNCH_OFFERS.map((offer) => (
                      <div
                        key={offer.id}
                        className="rounded-2xl bg-white/85 border border-[#092344]/[0.07] px-4 py-3 flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.6]" />
                        </span>
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#092344]">
                            {offer.title}{' '}
                            <span className="ml-1.5 text-[11px] font-mono-tabular px-2 py-0.5 rounded-full bg-[#FFF6CF] text-[#092344]">
                              {offer.badge}
                            </span>
                          </p>
                          <p className="text-[12.5px] text-[#526074] mt-0.5">{offer.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Elevated White Form Card + Studio Photo Thumb */}
                <div className="lg:col-span-6 relative">
                  <motion.div
                    whileHover={{ rotate: 0, scale: 1.05 }}
                    transition={IDM_SPRING}
                    className="hidden sm:block absolute -top-10 -right-4 z-20 w-[108px] aspect-[4/3.6] rounded-[18px] overflow-hidden border-[3px] border-[#092344] shadow-[0_18px_36px_-14px_rgba(9,35,68,0.38)] rotate-[6deg] bg-[#092344]"
                  >
                    <ResilientImage
                      src={MEDIA.studio}
                      alt="IDM Creative Space Hyderabad studio audit"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                    <span className="absolute bottom-2 left-2 text-[9.5px] font-semibold text-[#FFD21E]">
                      Hyderabad studio
                    </span>
                  </motion.div>

                  <div className="rounded-[26px] bg-white border border-[#092344]/[0.08] p-6 md:p-8 shadow-[0_24px_56px_-28px_rgba(9,35,68,0.16)]">
                    {auditSubmitted ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-6 text-center"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center mx-auto">
                          <Check className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        <h3 className="mt-4 text-[21px] font-semibold text-[#092344]">
                          Audit request received
                        </h3>
                        <p className="mt-2 text-[14px] text-[#526074] max-w-sm mx-auto leading-relaxed">
                          IDM Creative Space will review <strong className="text-[#092344]">{auditHandle}</strong> ({auditPlatform} · {auditLang}) and reach out via <strong className="text-[#092344]">{auditContact}</strong>.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                          <a
                            href={buildWhatsAppUrl(
                              `Hi IDM Creative Space, I just requested a free social audit for ${auditHandle} (${auditPlatform}, ${auditLang}). My contact: ${auditContact}`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full idm-btn-gold text-[13px] font-semibold"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Fast-track on WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setAuditSubmitted(false);
                              setAuditHandle('');
                              setAuditContact('');
                            }}
                            className="px-4 py-2.5 rounded-full border border-[#092344]/15 text-[13px] font-semibold text-[#092344] hover:bg-[#092344] hover:text-white transition-colors cursor-pointer"
                          >
                            Submit another
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleAuditSubmit} noValidate className="space-y-4">
                        <div className="sm:pr-24">
                          <h3 className="text-[17px] font-semibold text-[#092344]">
                            Request your free audit
                          </h3>
                          <span className="mt-1 inline-block text-[11.5px] font-mono-tabular text-[#20593B] font-semibold">
                            Free · First 10 clients
                          </span>
                        </div>

                        <div>
                          <label
                            htmlFor="audit-handle"
                            className="block text-[12px] font-medium text-[#526074] mb-1.5"
                          >
                            Instagram, YouTube, or business handle
                          </label>
                          <input
                            id="audit-handle"
                            type="text"
                            value={auditHandle}
                            onChange={(e) => {
                              setAuditHandle(e.target.value);
                              if (auditError) setAuditError('');
                            }}
                            placeholder="@yourbrand.in"
                            className="w-full h-11 px-4 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none focus:bg-white focus:border-[#092344]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="audit-contact"
                            className="block text-[12px] font-medium text-[#526074] mb-1.5"
                          >
                            WhatsApp number or work email
                          </label>
                          <input
                            id="audit-contact"
                            type="text"
                            value={auditContact}
                            onChange={(e) => {
                              setAuditContact(e.target.value);
                              if (auditError) setAuditError('');
                            }}
                            placeholder="+91 98XXXXXXXX or you@brand.in"
                            className="w-full h-11 px-4 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none focus:bg-white focus:border-[#092344]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="audit-platform"
                              className="block text-[12px] font-medium text-[#526074] mb-1.5"
                            >
                              Primary platform
                            </label>
                            <select
                              id="audit-platform"
                              value={auditPlatform}
                              onChange={(e) => setAuditPlatform(e.target.value)}
                              className="w-full h-11 px-3 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[13.5px] text-[#092344] focus:outline-none focus:bg-white focus:border-[#092344]"
                            >
                              <option value="Instagram Reels">Instagram Reels</option>
                              <option value="YouTube Shorts">YouTube Shorts</option>
                              <option value="Facebook">Facebook</option>
                              <option value="LinkedIn">LinkedIn</option>
                              <option value="Multiple Platforms">Multiple Platforms</option>
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="audit-lang"
                              className="block text-[12px] font-medium text-[#526074] mb-1.5"
                            >
                              Preferred language
                            </label>
                            <select
                              id="audit-lang"
                              value={auditLang}
                              onChange={(e) => setAuditLang(e.target.value)}
                              className="w-full h-11 px-3 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[13.5px] text-[#092344] focus:outline-none focus:bg-white focus:border-[#092344]"
                            >
                              <option value="English + Telugu">English + Telugu</option>
                              <option value="English + Hindi">English + Hindi</option>
                              <option value="English + Tamil">English + Tamil</option>
                              <option value="English only">English only</option>
                              <option value="Other regional">Other regional language</option>
                            </select>
                          </div>
                        </div>

                        {auditError && (
                          <p role="alert" className="text-[12.5px] font-medium text-[#991B1B]">
                            {auditError}
                          </p>
                        )}

                        <button
                          type="submit"
                          className="w-full py-3.5 px-6 rounded-full idm-btn-navy text-[14px] font-semibold cursor-pointer"
                        >
                          Request free social audit
                        </button>

                        <p className="text-center text-[11.5px] text-[#526074]">
                          Or WhatsApp directly at {BRAND_INFO.phoneDisplay} · {BRAND_INFO.email}
                        </p>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. QUESTIONS, ANSWERED */}
      <FaqSection
        title="Questions,"
        italicWord="answered"
        subtitle="Everything Indian brands ask before kicking off Week 0."
        faqs={HOME_FAQS}
        onBookCall={() => onNavigate({ page: 'contact' })}
      />
    </div>
  );
}
