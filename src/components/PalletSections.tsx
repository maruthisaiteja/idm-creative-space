import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Cpu,
  Film,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { DivisionIcon, RevealBlock } from './MotionSystem';
import { FlowVideo } from './FlowVideo';
import { PILLARS, SERVICE_DIVISIONS, type PillarId } from '../data/catalogueData';
import type { AppRoute } from './Navbar';
import studioImg from '../assets/images/idm_strategist_studio.jpg';
import skincareImg from '../assets/images/reel_halcyon_skin_1796011794776.jpg';
import boutiqueImg from '../assets/images/reel_indian_boutique.jpg';
import coffeeImg from '../assets/images/reel_bramble_coffee_1796011799288.jpg';
import founderImg from '../assets/images/reel_indian_founder.jpg';
import ugcImg from '../assets/images/reel_vela_ugc_1796011799966.jpg';
import fitnessImg from '../assets/images/reel_forma_fitness_1796011797679.jpg';

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. EditorialSplitBand — Pallet Ross E-Commerce Split + studio-aperture.mp4
 * ─────────────────────────────────────────────────────────────────────────── */

interface DeckSlide {
  pillar: PillarId;
  code: string;
  label: string;
  headline: string;
  metric: string;
  divisionId: string;
  thumb: string;
}

const DECK_SLIDES: DeckSlide[] = [
  {
    pillar: 'strategy',
    code: '01 · 14',
    label: 'Strategy & Positioning',
    headline: 'Category blueprints & revenue roadmaps',
    metric: '16 Divisions',
    divisionId: 'brand-strategy',
    thumb: founderImg,
  },
  {
    pillar: 'creative',
    code: '02 · 03',
    label: 'Commercial Film & Craft',
    headline: 'Studio reels, packaging & campaign shoots',
    metric: '4+ Languages',
    divisionId: 'creative-production',
    thumb: skincareImg,
  },
  {
    pillar: 'marketing',
    code: '04 · 06',
    label: 'Search, AI & Paid Growth',
    headline: 'Technical SEO, AEO/GEO & Meta funnels',
    metric: 'Full-Funnel',
    divisionId: 'ai-search',
    thumb: coffeeImg,
  },
  {
    pillar: 'technology',
    code: '07 · 11',
    label: 'Web, Storefronts & Automation',
    headline: 'Custom platforms, WhatsApp API & CRM agents',
    metric: '24/7 Flows',
    divisionId: 'whatsapp-automation',
    thumb: fitnessImg,
  },
];

interface EditorialSplitBandProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
  onSelectDivision: (divisionId: string) => void;
}

/**
 * Pallet Ross-inspired asymmetric split band pairing editorial copy and a
 * vertical pillar stepper with a diagonal overlapping deck and studio aperture film.
 */
export const EditorialSplitBand: React.FC<EditorialSplitBandProps> = ({
  onNavigate,
  onSelectDivision,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const stageRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });
  const deckScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const deckY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  const current = DECK_SLIDES[slideIdx];
  const cycleSlide = (dir: -1 | 1) => {
    setSlideIdx((prev) => (prev + dir + DECK_SLIDES.length) % DECK_SLIDES.length);
  };

  return (
    <section
      ref={stageRef}
      id="about-band"
      className="relative py-20 md:py-24 px-5 md:px-10 bg-gradient-to-b from-[#FFFDF2]/75 via-white to-white"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Lockup */}
        <RevealBlock className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono-tabular text-[11.5px] uppercase tracking-[0.14em] text-[#526074]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD21E]" />
            <span>Studio Architecture</span>
          </div>

          <h2
            className="font-display font-semibold text-[#092344] tracking-[-0.032em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 3.15rem)' }}
          >
            Your complete growth partner.{' '}
            <span className="font-editorial italic font-normal text-[#132C68]">
              We Build. We Grow. We Scale.
            </span>
          </h2>

          <p className="text-[15.5px] text-[#526074] leading-relaxed">
            We unite brand strategy, commercial film, search &amp; AI discovery, custom storefronts, and business automation under one accountable team.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              data-cursor-snap
              onClick={() => onNavigate({ page: 'work' })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-2.5 text-[13.5px] font-semibold"
            >
              <span>Explore showcase</span>
              <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              data-cursor-snap
              onClick={() => onNavigate({ page: 'about' })}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#092344]/12 bg-[#F4F5F7] px-5 py-2.5 text-[13.5px] font-semibold text-[#092344] hover:bg-[#EAECEF] transition-colors"
            >
              <span>About IDM</span>
            </button>
          </div>
        </RevealBlock>

        {/* Right Diagonal Fanned Deck + studio-aperture.mp4 Showcase */}
        <div className="lg:col-span-7 relative">
          <motion.div style={{ scale: deckScale, y: deckY }} className="relative">
            {/* Floating Speech Bubbles echoing Pallet Ross @howard / @robin */}
            <div className="hidden sm:flex pointer-events-none absolute -top-5 left-8 z-30">
              <div className="relative -rotate-2 rounded-full bg-[#092344] px-3.5 py-1.5 text-[11.5px] font-medium text-white shadow-lg">
                <span>@strategy · core</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 right-4 h-2.5 w-2.5 rotate-45 bg-[#092344]"
                />
              </div>
            </div>
            <div className="hidden sm:flex pointer-events-none absolute top-4 right-14 z-30">
              <div className="relative rotate-3 rounded-full bg-[#FFD21E] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#092344] shadow-lg">
                <span>@{current.pillar}</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-4 h-2.5 w-2.5 rotate-45 bg-[#FFD21E]"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Primary Aperture Motion Card */}
              <div className="relative flex-1 overflow-hidden rounded-[26px] idm-navy-panel p-2.5 sm:p-3">
                <div className="relative overflow-hidden rounded-[18px] aspect-[16/10] w-full bg-[#eef2f5]">
                  <FlowVideo
                    src="/flows/studio-aperture.mp4"
                    ariaLabel="Four integrated studio pillars monolith transformation sequence"
                    className="h-full w-full"
                  />

                  {/* Subtle Bottom Overlay Strip synced to active DeckSlide */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#04132B]/90 via-[#04132B]/40 to-transparent" />
                </div>

                <div className="px-2 sm:px-3 pt-3 pb-1 flex flex-wrap items-center justify-between gap-3">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.pillar}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="font-mono-tabular text-[11px] text-[#FFD21E]">
                        {current.code} · {current.label}
                      </span>
                      <p className="font-display text-sm sm:text-base font-medium text-white">
                        {current.headline}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    data-cursor-snap
                    onClick={() => onSelectDivision(current.divisionId)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full idm-btn-gold px-4 py-1.5 text-[12px] font-semibold"
                  >
                    <span>Open pillar</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>

              {/* Pallet Ross Vertical Stepper Arrows (^ / v) */}
              <div className="hidden sm:flex flex-col items-center gap-2 shrink-0">
                <button
                  type="button"
                  data-cursor-snap
                  aria-label="Previous pillar slide"
                  onClick={() => cycleSlide(-1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#092344]/12 bg-white text-[#092344] shadow-xs hover:bg-[#092344] hover:text-white transition-colors"
                >
                  <ChevronUp size={15} />
                </button>
                <div className="flex flex-col gap-1.5 py-1">
                  {DECK_SLIDES.map((s, idx) => (
                    <button
                      key={s.pillar}
                      type="button"
                      aria-label={`Show ${s.label}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`h-2 w-2 cursor-pointer rounded-full transition-all ${
                        idx === slideIdx ? 'bg-[#092344] scale-125' : 'bg-[#092344]/20'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  data-cursor-snap
                  aria-label="Next pillar slide"
                  onClick={() => cycleSlide(1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#092344]/12 bg-white text-[#092344] shadow-xs hover:bg-[#092344] hover:text-white transition-colors"
                >
                  <ChevronDown size={15} />
                </button>
              </div>
            </div>

            {/* Overlapping Mini Pillar Selector Cards (bottom-right layered cascade) */}
            <div className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-3">
              {DECK_SLIDES.map((slide, idx) => {
                const selected = idx === slideIdx;
                return (
                  <button
                    key={slide.pillar}
                    type="button"
                    data-cursor-snap
                    onClick={() => setSlideIdx(idx)}
                    className={`group flex cursor-pointer items-center gap-2.5 rounded-2xl border p-2 text-left transition-all ${
                      selected
                        ? 'border-[#092344] bg-[#092344] text-white shadow-md -translate-y-0.5'
                        : 'border-[#092344]/10 bg-[#F7F8FA] text-[#092344] hover:bg-white'
                    }`}
                  >
                    <img
                      src={slide.thumb}
                      alt={slide.label}
                      className="h-9 w-9 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 hidden sm:block">
                      <p
                        className={`truncate font-mono-tabular text-[10px] ${
                          selected ? 'text-[#FFD21E]' : 'text-[#64748B]'
                        }`}
                      >
                        {PILLARS.find((p) => p.id === slide.pillar)?.label}
                      </p>
                      <p className="truncate text-[11.5px] font-semibold">{slide.metric}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. ScrubbedManifestoBand — Pallet Ross Progressively Sharpening Reveal
 * ─────────────────────────────────────────────────────────────────────────── */

const MANIFESTO_WORDS = [
  'Whether',
  'you',
  'are',
  'launching',
  'a',
  'category',
  'brand',
  'or',
  'scaling',
  'multi-city',
  'revenue,',
  'IDM',
  'connects',
  'strategy,',
  'craft,',
  'and',
  'automation',
  'into',
  'one',
  'engine.',
];

interface ScrubbedWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const ScrubbedWord: React.FC<ScrubbedWordProps> = ({ word, index, total, progress }) => {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const highlight =
    word === 'IDM' || word === 'strategy,' || word === 'craft,' || word === 'automation';

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.28em] transition-colors ${
        highlight ? 'font-editorial italic font-normal text-[#132C68]' : 'text-[#092344]'
      }`}
    >
      {word}
    </motion.span>
  );
};

/**
 * Scroll-scrubbed statement section modeled after Pallet Ross's progressive
 * text-focus reveal topped by a compact fanned card triad and speech tags.
 */
export const ScrubbedManifestoBand: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.86', 'center 0.45'],
  });

  const leftFanX = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const leftFanRot = useTransform(scrollYProgress, [0, 1], [-2, -11]);
  const rightFanX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const rightFanRot = useTransform(scrollYProgress, [0, 1], [2, 11]);

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-24 px-5 md:px-10 idm-hero-backdrop border-t border-[#092344]/8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1040px] text-center">
        {/* Central Mini Fanned Triad with Floating Bubbles */}
        <div className="relative mx-auto mb-10 flex h-[116px] w-[260px] items-center justify-center">
          <div className="pointer-events-none absolute -left-8 top-1 z-30">
            <span className="inline-block -rotate-3 rounded-full bg-[#132C68] px-3 py-1 text-[11px] font-medium text-white shadow-md">
              @brand
            </span>
          </div>
          <div className="pointer-events-none absolute -right-8 top-2 z-30">
            <span className="inline-block rotate-3 rounded-full bg-[#FFD21E] px-3 py-1 text-[11px] font-semibold text-[#092344] shadow-md">
              @systems
            </span>
          </div>

          <motion.div
            style={{ x: leftFanX, rotate: leftFanRot }}
            className="absolute h-20 w-20 overflow-hidden rounded-2xl border-2 border-white bg-[#092344] shadow-lg"
          >
            <img src={boutiqueImg} alt="Packaging craft" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div
            style={{ x: rightFanX, rotate: rightFanRot }}
            className="absolute h-20 w-20 overflow-hidden rounded-2xl border-2 border-white bg-[#092344] shadow-lg"
          >
            <img src={ugcImg} alt="Digital campaigns" className="h-full w-full object-cover" />
          </motion.div>
          <div className="relative z-10 h-22 w-22 overflow-hidden rounded-2xl border-2 border-[#FFD21E] bg-[#092344] shadow-xl">
            <img src={studioImg} alt="IDM Studio lead" className="h-full w-full object-cover" />
          </div>
        </div>

        <p
          className="font-display font-semibold tracking-[-0.028em] leading-[1.22]"
          style={{ fontSize: 'clamp(1.55rem, 3.1vw, 2.55rem)' }}
        >
          {MANIFESTO_WORDS.map((word, idx) => (
            <ScrubbedWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={MANIFESTO_WORDS.length}
              progress={scrollYProgress}
            />
          ))}
        </p>

        {/* Three Tactile Studio Badges Underneath */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-2xl border border-[#092344]/10 bg-white px-4 py-2 text-[12.5px] font-medium text-[#092344] shadow-xs">
            <Compass size={14} className="text-[#132C68]" />
            <span>Positioning &amp; Naming</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-2xl border border-[#092344]/10 bg-white px-4 py-2 text-[12.5px] font-medium text-[#092344] shadow-xs">
            <Film size={14} className="text-[#F2B705]" />
            <span>Reels &amp; Commercial Film</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-2xl border border-[#092344]/10 bg-white px-4 py-2 text-[12.5px] font-medium text-[#092344] shadow-xs">
            <Cpu size={14} className="text-[#132C68]" />
            <span>WhatsApp &amp; AI Automation</span>
          </span>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. StorytellingAndDockBand — Split Story Cards + 4-Card Carousel + App Dock
 * ─────────────────────────────────────────────────────────────────────────── */

interface PlaybookCard {
  id: string;
  title: string;
  tag: string;
  metric: string;
  image: string;
  divisionId: string;
}

const WORK_CAROUSEL_ITEMS: PlaybookCard[] = [
  {
    id: 'skincare',
    title: 'D2C Skincare Reels',
    tag: '02 · Creative',
    metric: '184K reach / mo',
    image: skincareImg,
    divisionId: 'creative-production',
  },
  {
    id: 'cafe',
    title: 'QSR & Hospitality Launch',
    tag: '04 · Performance',
    metric: '4.1x paid ROAS',
    image: coffeeImg,
    divisionId: 'digital-marketing',
  },
  {
    id: 'boutique',
    title: 'Heritage Boutique Identity',
    tag: '03 · Packaging',
    metric: 'Complete rebrand',
    image: boutiqueImg,
    divisionId: 'graphic-design',
  },
  {
    id: 'founder',
    title: 'Founder B2B Authority',
    tag: '16 · Personal Brand',
    metric: '32 qualified calls/qtr',
    image: founderImg,
    divisionId: 'influencer-marketing',
  },
  {
    id: 'fitness',
    title: 'WhatsApp Retention Loop',
    tag: '10 · Automation',
    metric: '< 90s response SLA',
    image: fitnessImg,
    divisionId: 'whatsapp-automation',
  },
  {
    id: 'ugc',
    title: 'Creator & AEO Growth',
    tag: '06 · AI Search',
    metric: 'Multi-engine visibility',
    image: ugcImg,
    divisionId: 'ai-search',
  },
];

const DOCK_DIVISIONS = [
  SERVICE_DIVISIONS[0],
  SERVICE_DIVISIONS[1],
  SERVICE_DIVISIONS[2],
  SERVICE_DIVISIONS[3], // Center highlighted
  SERVICE_DIVISIONS[5],
  SERVICE_DIVISIONS[6],
  SERVICE_DIVISIONS[9],
];

interface StorytellingAndDockBandProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
  onSelectDivision: (divisionId: string) => void;
}

/**
 * Pallet Ross dual storytelling cards, 4-card segmented work carousel,
 * and floating glassmorphic division quick-dock.
 */
export const StorytellingAndDockBand: React.FC<StorytellingAndDockBandProps> = ({
  onNavigate,
  onSelectDivision,
}) => {
  const [carouselPage, setCarouselPage] = useState(0);
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);

  const visibleItems = WORK_CAROUSEL_ITEMS.slice(carouselPage * 2, carouselPage * 2 + 4);
  const progressWidth = `${((carouselPage + 1) / 2) * 100}%`;

  return (
    <section className="relative py-20 md:py-24 px-5 md:px-10 bg-white border-t border-[#092344]/8">
      <div className="mx-auto max-w-[1360px]">
        {/* Header echoing "YOUR STORY TELLING · Every brand tells a story" */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-tabular text-[11.5px] uppercase tracking-[0.14em] text-[#132C68]">
            Studio Craft &amp; Storytelling
          </span>
          <h2
            className="mt-2 font-display font-semibold text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
          >
            Every campaign tells{' '}
            <span className="font-editorial italic font-normal">a measurable story.</span>
          </h2>
        </div>

        {/* Dual Split Storytelling Cards (Left light deck card · Right dark cinema anthology card) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Light Split Card with Fanned Micro Stack & @reels tag */}
          <div className="lg:col-span-6 relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#092344]/10 bg-[#F7F8FA] p-7 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'work' })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#092344] shadow-xs hover:bg-[#FFD21E] transition-colors"
              >
                <Play size={11} fill="currentColor" />
                <span>Studio reels</span>
              </button>
              <span className="relative rotate-3 rounded-full bg-[#132C68] px-3 py-1 text-[11px] font-medium text-white shadow-sm">
                @production
              </span>
            </div>

            {/* Fanned 3-Card Showcase Fan */}
            <div className="relative mx-auto my-8 flex h-[210px] w-full max-w-[360px] items-center justify-center">
              <motion.div
                whileHover={{ x: -16, rotate: -11 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="absolute left-6 h-40 w-32 -rotate-8 overflow-hidden rounded-2xl border-2 border-white bg-[#092344] shadow-lg"
              >
                <img src={boutiqueImg} alt="Lookbook reel" className="h-full w-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ x: 16, rotate: 11 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="absolute right-6 h-40 w-32 rotate-8 overflow-hidden rounded-2xl border-2 border-white bg-[#092344] shadow-lg"
              >
                <img src={coffeeImg} alt="Hospitality reel" className="h-full w-full object-cover" />
              </motion.div>
              <motion.div
                whileHover={{ y: -8, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="relative z-10 h-44 w-36 overflow-hidden rounded-2xl border-2 border-[#FFD21E] bg-[#092344] shadow-2xl"
              >
                <img
                  src={skincareImg}
                  alt="Flagship D2C production"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#092344]/88 px-2.5 py-0.5 font-mono-tabular text-[10px] text-[#FFD21E] backdrop-blur-sm">
                  02 · Film &amp; Reels
                </span>
              </motion.div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#092344]">
                  Connect, Create, Convert
                </h3>
                <p className="mt-1.5 max-w-sm text-[14px] text-[#526074]">
                  End-to-end scripting, studio lighting, regional hooks, and ad edits delivered monthly.
                </p>
              </div>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onSelectDivision('creative-production')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#092344]/12 bg-white px-4 py-2 text-[13px] font-semibold text-[#092344] hover:bg-[#092344] hover:text-white transition-colors"
              >
                <span>See scope</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>

          {/* Right Live Motion Anthology Card (/flows/work-anthology.mp4) */}
          <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-[28px] idm-navy-panel p-4 sm:p-5">
            <div className="overflow-hidden rounded-[20px] aspect-[16/10] w-full bg-[#06172E]">
              <FlowVideo
                src="/flows/work-anthology.mp4"
                ariaLabel="IDM commercial showcase anthology reel"
                className="h-full w-full"
              />
            </div>

            <div className="p-3 sm:p-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  Where Craft Meets Commerce
                </h3>
                <p className="mt-1.5 max-w-md text-[14px] text-white/75">
                  Multi-sector creative production synced straight into paid media testing and conversion funnels.
                </p>
              </div>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'work' })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full idm-btn-gold px-4 py-2 text-[13px] font-semibold"
              >
                <span>Open portfolio</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Card Work & Playbook Carousel + Segmented Bar */}
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-tabular text-[11.5px] uppercase tracking-[0.14em] text-[#132C68]">
                Work &amp; Sector Playbooks
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#092344]">
                Built for measurable traction
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                data-cursor-snap
                aria-label="Previous playbook batch"
                onClick={() => setCarouselPage(0)}
                disabled={carouselPage === 0}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#092344]/12 bg-[#F4F5F7] text-[#092344] disabled:opacity-40 hover:bg-[#092344] hover:text-white transition-colors"
              >
                <ArrowLeft size={14} />
              </button>
              <button
                type="button"
                data-cursor-snap
                aria-label="Next playbook batch"
                onClick={() => setCarouselPage(1)}
                disabled={carouselPage === 1}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#092344]/12 bg-[#F4F5F7] text-[#092344] disabled:opacity-40 hover:bg-[#092344] hover:text-white transition-colors"
              >
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'work' })}
                className="ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-full idm-btn-primary px-4 py-2 text-[12.5px] font-semibold"
              >
                <span>View all</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={carouselPage}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {visibleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-cursor-snap
                  onClick={() => onSelectDivision(item.divisionId)}
                  className="group cursor-pointer text-left"
                >
                  <div className="relative aspect-square overflow-hidden rounded-[22px] border border-[#092344]/8 bg-[#092344]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/92 px-2.5 py-0.5 font-mono-tabular text-[10.5px] font-medium text-[#092344]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                    <span className="font-display text-[15px] font-semibold text-[#092344] group-hover:text-[#132C68]">
                      {item.title}
                    </span>
                    <span className="font-mono-tabular text-[11.5px] text-[#526074]">
                      {item.metric}
                    </span>
                  </div>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Segmented Progress Track */}
          <div className="mt-6 h-[3px] w-full max-w-md rounded-full bg-[#092344]/10 overflow-hidden">
            <motion.div
              animate={{ width: progressWidth }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="h-full rounded-full bg-gradient-to-r from-[#092344] to-[#FFD21E]"
            />
          </div>
        </div>

        {/* Pallet Ross Floating Glassmorphic App-Dock for Instant Division Jump */}
        <div className="mt-14 flex flex-col items-center">
          <div
            onMouseLeave={() => setHoveredDockIdx(null)}
            className="inline-flex items-end gap-2 sm:gap-2.5 rounded-[22px] border border-[#092344]/10 bg-[#F7F8FA]/90 px-3.5 py-2.5 backdrop-blur-md shadow-[0_18px_40px_-18px_rgba(9,35,68,0.22)]"
          >
            {DOCK_DIVISIONS.map((div, idx) => {
              const distance =
                hoveredDockIdx === null ? 99 : Math.abs(hoveredDockIdx - idx);
              const scale = distance === 0 ? 1.24 : distance === 1 ? 1.1 : 1;
              const isCenterDefault = hoveredDockIdx === null && idx === 3;

              return (
                <motion.button
                  key={div.id}
                  type="button"
                  data-cursor-snap
                  onMouseEnter={() => setHoveredDockIdx(idx)}
                  onClick={() => onSelectDivision(div.id)}
                  aria-label={`Jump to ${div.title}`}
                  animate={{
                    scale: isCenterDefault ? 1.12 : scale,
                    y: distance === 0 || isCenterDefault ? -4 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className={`relative flex h-11 w-11 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-2xl border transition-colors ${
                    distance === 0 || isCenterDefault
                      ? 'border-[#FFD21E] bg-[#092344] text-[#FFD21E] shadow-md'
                      : 'border-[#092344]/10 bg-white text-[#092344] hover:border-[#092344]/30'
                  }`}
                >
                  <DivisionIcon icon={div.icon} size={18} strokeWidth={1.75} />
                  {hoveredDockIdx === idx && (
                    <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-full bg-[#092344] px-2.5 py-1 text-[10.5px] font-medium text-white shadow-sm">
                      {div.shortTitle}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
          <span className="mt-2.5 font-mono-tabular text-[11px] text-[#64748B]">
            Quick-jump across signature IDM divisions
          </span>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 4. SunburstMarqueeBanner — Pallet Ross Yellow Ticker & Craft Token Drop
 * ─────────────────────────────────────────────────────────────────────────── */

const TICKER_ITEMS = [
  { text: 'Brand Strategy', thumb: founderImg },
  { text: 'Studio Reels & Film', thumb: skincareImg },
  { text: 'AI Search Readiness', thumb: ugcImg },
  { text: 'Performance Ads', thumb: coffeeImg },
  { text: 'Custom Web & CRM', thumb: fitnessImg },
  { text: 'Packaging Craft', thumb: boutiqueImg },
];

const CRAFT_TOKENS = [
  { label: 'Strategy', icon: 'compass' as const },
  { label: 'Video', icon: 'film' as const },
  { label: 'Design', icon: 'pen-tool' as const },
  { label: 'Ads', icon: 'megaphone' as const },
  { label: 'AEO', icon: 'sparkles' as const },
  { label: 'Code', icon: 'code' as const },
  { label: 'CRM', icon: 'cpu' as const },
];

interface SunburstMarqueeBannerProps {
  onSelectDivision: (divisionId: string) => void;
}

/**
 * Kinetic IDM Sunburst Gold marquee banner with inline studio thumbnails and
 * scroll-settled circular craft tokens modeled after Pallet Ross's yellow band.
 */
export const SunburstMarqueeBanner: React.FC<SunburstMarqueeBannerProps> = ({
  onSelectDivision,
}) => {
  return (
    <section className="px-5 md:px-10 py-6 bg-white">
      <div className="mx-auto max-w-[1360px] overflow-hidden rounded-[30px] bg-gradient-to-br from-[#FFE055] via-[#FFD21E] to-[#F2B705] text-[#092344] shadow-[0_24px_54px_-24px_rgba(242,183,5,0.55)]">
        {/* Continuous Horizontal Ticker */}
        <div className="relative flex overflow-hidden pt-9 pb-6">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex shrink-0 items-center gap-6 whitespace-nowrap"
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div key={`${item.text}-${idx}`} className="flex items-center gap-5">
                <span
                  className="font-display font-semibold tracking-[-0.03em] text-[#092344]"
                  style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.75rem)' }}
                >
                  {item.text}
                </span>
                <span className="h-12 w-10 sm:h-14 sm:w-12 overflow-hidden rounded-xl border-2 border-[#092344]/20 shadow-sm shrink-0">
                  <img src={item.thumb} alt="" className="h-full w-full object-cover" />
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Settled Circular Capability Tokens Row */}
        <div className="px-6 sm:px-10 pb-8 pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#092344]/10">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {CRAFT_TOKENS.map((tok, i) => {
              const targetDiv = SERVICE_DIVISIONS[i] ?? SERVICE_DIVISIONS[0];
              return (
                <motion.button
                  key={tok.label}
                  type="button"
                  data-cursor-snap
                  onClick={() => onSelectDivision(targetDiv.id)}
                  initial={{ y: -18, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  whileHover={{ y: -5, scale: 1.08 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 18,
                    delay: i * 0.045,
                  }}
                  title={targetDiv.title}
                  className="flex h-11 w-11 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-full bg-white text-[#092344] shadow-[0_6px_14px_rgba(9,35,68,0.16)]"
                >
                  <DivisionIcon icon={tok.icon} size={18} strokeWidth={1.85} />
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#092344]">
            <Layers size={15} />
            <span>16 Integrated Divisions · One Accountable Team</span>
            <Sparkles size={14} />
          </div>
        </div>
      </div>
    </section>
  );
};
