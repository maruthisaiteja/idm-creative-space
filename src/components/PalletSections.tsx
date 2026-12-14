import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  Film,
  Layers,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { DivisionIcon } from './MotionSystem';
import { FlowVideo } from './FlowVideo';
import {
  ArchitecturalKicker,
  IDM_EASE,
  RollingCounter,
  TextRollLabel,
} from './craft/CraftPrimitives';
import { SERVICE_DIVISIONS } from '../data/catalogueData';
import type { AppRoute } from './Navbar';
import skincareImg from '../assets/images/reel_halcyon_skin_1796011794776.jpg';
import boutiqueImg from '../assets/images/reel_indian_boutique.jpg';
import coffeeImg from '../assets/images/reel_bramble_coffee_1796011799288.jpg';
import founderImg from '../assets/images/reel_indian_founder.jpg';
import ugcImg from '../assets/images/reel_vela_ugc_1796011799966.jpg';
import fitnessImg from '../assets/images/reel_forma_fitness_1796011797679.jpg';
import studioImg from '../assets/images/idm_strategist_studio.jpg';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. ScrubbedManifestoBand — Parallax Vignettes + AnimMasterLib Hairline Rows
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
  'engine',
];

const PILLAR_HAIRS = [
  {
    code: '01',
    title: 'Positioning & Naming',
    spec: 'Identity systems · Brand voice · Category recall',
    icon: Compass,
  },
  {
    code: '02',
    title: 'Reels & Commercial Film',
    spec: '4K studio shoots · Telugu, Hindi, Tamil & EN hooks',
    icon: Film,
  },
  {
    code: '03',
    title: 'WhatsApp & AI Automation',
    spec: 'Official WABA flows · CRM routing under 90s',
    icon: Cpu,
  },
];

const ScrubbedWord: React.FC<{
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}> = ({ word, index, total, progress }) => {
  const start = (index / total) * 0.7;
  const end = Math.min(1, start + 0.24);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const highlight =
    word === 'IDM' || word === 'strategy,' || word === 'craft,' || word === 'automation';

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${
        highlight ? 'font-editorial italic font-normal text-[#132C68]' : 'text-[#092344]'
      }`}
    >
      {word}
    </motion.span>
  );
};

export const ScrubbedManifestoBand: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [hoveredHair, setHoveredHair] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.3'],
  });

  const leftFrameY = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const rightFrameY = useTransform(scrollYProgress, [0, 1], [-24, 28]);

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-28 px-5 sm:px-8 md:px-10 bg-white border-t border-[#092344]/8 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Parallax Studio Photograph */}
        <motion.div
          style={{ y: leftFrameY }}
          className="hidden lg:block lg:col-span-2 will-change-transform"
        >
          <div className="overflow-hidden rounded-[18px] outline outline-1 -outline-offset-1 outline-black/10 aspect-[3/4] bg-[#F7F5EF]">
            <img
              src={boutiqueImg}
              alt="Brand identity packaging craft"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-2 font-mono-tabular text-[11.5px] text-[#526074]">
            01 · Identity craft
          </p>
        </motion.div>

        {/* Center Manifesto Scrub + AnimMasterLib Hairline Spec Rows */}
        <div className="lg:col-span-8 text-center">
          <ArchitecturalKicker
            index="Unified Architecture"
            label="One brief · End-to-end fulfillment"
            className="mb-6"
          />

          <p
            className="font-display font-medium tracking-[-0.028em] leading-[1.22]"
            style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.75rem)' }}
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

          {/* Hairline Interactive Spec Strips */}
          <div className="mt-10 mx-auto max-w-2xl border-t border-[#092344]/12 text-left">
            {PILLAR_HAIRS.map((row, idx) => {
              const Icon = row.icon;
              const active = hoveredHair === idx;
              return (
                <div
                  key={row.code}
                  onMouseEnter={() => setHoveredHair(idx)}
                  onMouseLeave={() => setHoveredHair(null)}
                  className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3.5 px-3 border-b border-[#092344]/12 transition-colors duration-200 hover:bg-[#F7F5EF] rounded-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tabular text-[12px] font-semibold text-[#132C68]">
                      {row.code}
                    </span>
                    <Icon size={16} strokeWidth={1.65} className="text-[#092344]" />
                    <span className="font-display text-[15px] font-medium text-[#092344]">
                      {row.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono-tabular text-[12px] transition-[color,transform] duration-200 ${
                      active ? 'text-[#092344] translate-x-0' : 'text-[#526074] sm:-translate-x-1'
                    }`}
                  >
                    {row.spec}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Counter-Parallax Studio Frame */}
        <motion.div
          style={{ y: rightFrameY }}
          className="hidden lg:block lg:col-span-2 will-change-transform"
        >
          <div className="overflow-hidden rounded-[18px] outline outline-1 -outline-offset-1 outline-black/10 aspect-[3/4] bg-[#04132B]">
            <img
              src={studioImg}
              alt="Commercial video production set"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-2 font-mono-tabular text-[11.5px] text-[#526074] text-right">
            02 · Studio production
          </p>
        </motion.div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. StorytellingAndDockBand — Skiper HoverExpand + Scroll-Revealed ClipPath
 * ─────────────────────────────────────────────────────────────────────────── */

interface StudioBlade {
  code: string;
  label: string;
  shortTab: string;
  title: string;
  detail: string;
  image: string;
  divisionId: string;
}

const STUDIO_BLADES: StudioBlade[] = [
  {
    code: '01',
    label: 'Strategy',
    shortTab: 'Brand',
    title: 'Brand Positioning & Identity',
    detail: 'Messaging matrices, category systems & launch playbooks.',
    image: founderImg,
    divisionId: 'brand-strategy',
  },
  {
    code: '02',
    label: 'Creative',
    shortTab: 'Film',
    title: 'Studio Reels & Packaging Craft',
    detail: 'Commercial film shoots in Telugu, Hindi, Tamil & English.',
    image: skincareImg,
    divisionId: 'creative-production',
  },
  {
    code: '06',
    label: 'Search · AEO',
    shortTab: 'Search',
    title: 'SEO & AI Search Visibility',
    detail: 'Structured entity schema engineered for generative citations.',
    image: boutiqueImg,
    divisionId: 'ai-search',
  },
  {
    code: '11',
    label: 'Automation',
    shortTab: 'Flows',
    title: 'CRM & WhatsApp API Flows',
    detail: 'Sub-90s automated lead qualification and booking bots.',
    image: fitnessImg,
    divisionId: 'crm-automation',
  },
];

interface PlaybookCard {
  id: string;
  title: string;
  tag: string;
  metric: string;
  summary: string;
  image: string;
  divisionId: string;
}

const WORK_CAROUSEL_ITEMS: PlaybookCard[] = [
  {
    id: 'skincare',
    title: 'D2C Skincare Reels',
    tag: '02 · Creative',
    metric: '184K reach/mo',
    summary: 'Studio Reels, texture close-ups & regional hook scripts built for repeat orders.',
    image: skincareImg,
    divisionId: 'creative-production',
  },
  {
    id: 'cafe',
    title: 'QSR & Hospitality Launch',
    tag: '04 · Performance',
    metric: '4.1x paid ROAS',
    summary: 'Geo-fenced Meta acquisition synced directly with menu photography & reservations.',
    image: coffeeImg,
    divisionId: 'digital-marketing',
  },
  {
    id: 'boutique',
    title: 'Heritage Boutique Identity',
    tag: '03 · Packaging',
    metric: 'Complete rebrand',
    summary: 'Foil-stamped box craft, typography system, and flagship e-commerce launch.',
    image: boutiqueImg,
    divisionId: 'graphic-design',
  },
  {
    id: 'founder',
    title: 'Founder B2B Authority',
    tag: '13 · Executive PR',
    metric: '32 calls/qtr',
    summary: 'LinkedIn thought leadership, executive video notes & organic search positioning.',
    image: founderImg,
    divisionId: 'pr-reputation',
  },
  {
    id: 'fitness',
    title: 'WhatsApp Retention Loop',
    tag: '10 · WhatsApp API',
    metric: '< 90s response',
    summary: 'Verified WhatsApp Business flows booking demos and syncing CRM pipelines 24/7.',
    image: fitnessImg,
    divisionId: 'whatsapp-automation',
  },
  {
    id: 'ugc',
    title: 'Creator & AEO Growth',
    tag: '06 · AI Search',
    metric: 'Multi-engine',
    summary: 'Creator product trials structured alongside entity schema for generative answers.',
    image: ugcImg,
    divisionId: 'ai-search',
  },
];

const DOCK_DIVISIONS = [
  SERVICE_DIVISIONS[0],
  SERVICE_DIVISIONS[1],
  SERVICE_DIVISIONS[2],
  SERVICE_DIVISIONS[3],
  SERVICE_DIVISIONS[5],
  SERVICE_DIVISIONS[6],
  SERVICE_DIVISIONS[9],
];

interface StorytellingAndDockBandProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
  onSelectDivision: (divisionId: string) => void;
}

export const StorytellingAndDockBand: React.FC<StorytellingAndDockBandProps> = ({
  onNavigate,
  onSelectDivision,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bladesCardRef = useRef<HTMLDivElement | null>(null);
  const filmCardRef = useRef<HTMLDivElement | null>(null);

  const [activeBladeIdx, setActiveBladeIdx] = useState(1);
  const [carouselPage, setCarouselPage] = useState(0);
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const blades = bladesCardRef.current;
      const film = filmCardRef.current;
      if (!section || !blades || !film) return;

      gsap.fromTo(
        blades,
        { y: 36, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: blades,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        film,
        { y: 54, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: film,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.playbook-reveal-card',
        { clipPath: 'inset(10% 0 10% 0 round 20px)', y: 26, opacity: 0.2 },
        {
          clipPath: 'inset(0% 0 0% 0 round 20px)',
          y: 0,
          opacity: 1,
          stagger: 0.075,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: '.playbook-grid-anchor',
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  // Pair of 3-up featured rows across 2 curated shutter pages
  const pageItems =
    carouselPage === 0 ? WORK_CAROUSEL_ITEMS.slice(0, 3) : WORK_CAROUSEL_ITEMS.slice(3, 6);
  const leadPlaybook = pageItems[0];
  const secondaryPlaybooks = pageItems.slice(1);
  const progressWidth = `${((carouselPage + 1) / 2) * 100}%`;

  return (
    <section
      ref={sectionRef}
      id="storytelling-stage"
      className="relative overflow-x-clip py-20 md:py-24 px-5 sm:px-8 md:px-10 bg-white border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="text-center max-w-2xl mx-auto">
          <ArchitecturalKicker index="Studio Craft" label="Storytelling & Playbooks" className="mb-3" />
          <h2
            className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
          >
            Every campaign tells{' '}
            <span className="font-editorial italic font-normal">a measurable story</span>
          </h2>
        </div>

        {/* Dual Architectural Pair: Left = Skiper HoverExpand Blades | Right = Navy Film Anthology */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div
            ref={bladesCardRef}
            className="lg:col-span-6 min-w-0 flex flex-col justify-between rounded-[26px] border border-[#092344]/10 bg-[#F7F5EF] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-mono-tabular text-[12px] font-medium text-[#092344]">
                Four Core Disciplines
              </span>
              <span className="font-mono-tabular text-[12px] text-[#526074]">
                Hover or tap to inspect
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:h-[340px] w-full">
              {STUDIO_BLADES.map((blade, idx) => {
                const expanded = activeBladeIdx === idx;
                return (
                  <button
                    key={blade.code}
                    type="button"
                    data-cursor-snap
                    onMouseEnter={() => setActiveBladeIdx(idx)}
                    onFocus={() => setActiveBladeIdx(idx)}
                    onClick={() => onSelectDivision(blade.divisionId)}
                    style={{ flexGrow: expanded ? 3.4 : 1 }}
                    className={`group relative overflow-hidden rounded-[18px] bg-[#092344] text-left transition-[flex-grow,border-color,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.985] cursor-pointer min-h-[84px] sm:min-h-0 ${
                      expanded
                        ? 'ring-2 ring-[#FFD21E]'
                        : 'border border-[#092344]/15 opacity-92 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={blade.image}
                      alt={blade.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 transition-colors duration-300 ${
                        expanded
                          ? 'bg-gradient-to-t from-[#04132b]/92 via-[#092344]/35 to-transparent'
                          : 'bg-[#092344]/68'
                      }`}
                    />

                    <div className="relative z-10 flex h-full flex-col justify-between p-3.5 text-white">
                      <span
                        className={`font-mono-tabular text-[12px] font-medium ${
                          expanded ? 'text-[#FFD21E]' : 'text-white/80'
                        }`}
                      >
                        {blade.code}
                      </span>

                      <div>
                        {expanded ? (
                          <div>
                            <p className="font-mono-tabular text-[11px] text-[#FFD21E]">
                              {blade.label}
                            </p>
                            <p className="mt-1 font-display text-[17px] font-medium leading-tight text-white">
                              {blade.title}
                            </p>
                            <p className="mt-1 text-[12.5px] text-white/80 leading-snug">
                              {blade.detail}
                            </p>
                          </div>
                        ) : (
                          <p className="font-display text-[13px] font-medium leading-tight text-white/95">
                            {blade.shortTab}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#092344]">
                  Connect, Create, Convert
                </h3>
                <p className="mt-1 text-[14px] text-[#526074]">
                  Scripting, studio lighting, regional hooks, and CRM routing built as one pipeline.
                </p>
              </div>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onSelectDivision(STUDIO_BLADES[activeBladeIdx].divisionId)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full idm-btn-secondary px-5 py-2.5 text-[13.5px] font-semibold"
              >
                <span>Open scope</span>
                <ArrowUpRight size={14} strokeWidth={1.65} />
              </button>
            </div>
          </div>

          <div
            ref={filmCardRef}
            className="lg:col-span-6 min-w-0 flex flex-col justify-between overflow-hidden rounded-[26px] idm-navy-panel p-3 sm:p-4"
          >
            <div className="overflow-hidden rounded-[16px] aspect-[16/10] w-full bg-[#04132b] border border-white/10">
              <FlowVideo
                src="/flows/work-anthology.mp4"
                ariaLabel="IDM commercial showcase anthology reel"
                className="h-full w-full"
              />
            </div>

            <div className="p-3 sm:p-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                  Where Craft Meets Commerce
                </h3>
                <p className="mt-1.5 max-w-md text-[14px] text-white/75 leading-relaxed">
                  Multi-sector creative production synced directly into paid testing and WhatsApp conversion funnels.
                </p>
              </div>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'work' })}
                className="idm-corner-cta inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full idm-btn-gold px-5 py-2.5 text-[13.5px] font-semibold"
              >
                <TextRollLabel>Open portfolio</TextRollLabel>
                <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric 1+2 Skiper ClipPath Shutter Feature Stage (Replaces uniform 4-square row) */}
        <div className="mt-20 playbook-grid-anchor">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-tabular text-[12px] text-[#526074]">
                Work &amp; Sector Playbooks · Batch 0{carouselPage + 1} / 02
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#092344]">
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
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] disabled:opacity-40 transition-[background-color,color,transform] duration-150 hover:bg-[#092344] hover:text-white active:scale-[0.95]"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                data-cursor-snap
                aria-label="Next playbook batch"
                onClick={() => setCarouselPage(1)}
                disabled={carouselPage === 1}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] disabled:opacity-40 transition-[background-color,color,transform] duration-150 hover:bg-[#092344] hover:text-white active:scale-[0.95]"
              >
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'work' })}
                className="ml-1 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full idm-btn-primary px-5 py-2.5 text-[13px] font-medium"
              >
                <span>View all</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={carouselPage}
              initial={{ opacity: 0, clipPath: 'inset(6% 0 6% 0 round 22px)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0 0% 0 round 22px)' }}
              exit={{ opacity: 0, clipPath: 'inset(6% 0 6% 0 round 22px)' }}
              transition={{ duration: 0.36, ease: IDM_EASE }}
              className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5"
            >
              {/* Featured Widescreen Shutter Hero Card (7 cols) */}
              <button
                type="button"
                data-cursor-snap
                onClick={() => onSelectDivision(leadPlaybook.divisionId)}
                className="playbook-reveal-card lg:col-span-7 group relative min-h-[340px] sm:min-h-[390px] cursor-pointer overflow-hidden rounded-[22px] bg-[#04132B] text-left outline outline-1 -outline-offset-1 outline-black/10 active:scale-[0.99] transition-transform duration-150"
              >
                <img
                  src={leadPlaybook.image}
                  alt={leadPlaybook.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04132B]/92 via-[#092344]/35 to-transparent" />

                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 font-mono-tabular text-[11.5px] font-medium text-[#092344]">
                      {leadPlaybook.tag}
                    </span>
                    <span className="rounded-full bg-[#FFD21E] px-3 py-1 font-mono-tabular text-[12px] font-semibold text-[#092344]">
                      <RollingCounter value={leadPlaybook.metric} />
                    </span>
                  </div>

                  <div className="max-w-lg">
                    <h4 className="font-display text-2xl sm:text-3xl font-medium text-white">
                      {leadPlaybook.title}
                    </h4>
                    <p className="mt-2 text-[14px] text-white/82 leading-relaxed">
                      {leadPlaybook.summary}
                    </p>
                  </div>
                </div>
              </button>

              {/* Stacked Pair of Editorial Sector Cards (5 cols) */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                {secondaryPlaybooks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-cursor-snap
                    onClick={() => onSelectDivision(item.divisionId)}
                    className="playbook-reveal-card group grid grid-cols-12 overflow-hidden rounded-[20px] border border-[#092344]/10 bg-[#F7F5EF] p-3 text-left transition-[border-color,transform] duration-200 hover:border-[#092344]/28 active:scale-[0.985] cursor-pointer"
                  >
                    <div className="col-span-5 relative overflow-hidden rounded-[12px] aspect-square sm:aspect-[4/3] bg-[#04132B]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-7 flex flex-col justify-between pl-4 py-1 min-w-0">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="font-mono-tabular text-[11px] text-[#526074]">
                            {item.tag}
                          </span>
                          <span className="font-mono-tabular text-[11.5px] font-semibold text-[#132C68]">
                            {item.metric}
                          </span>
                        </div>
                        <p className="mt-1.5 font-display text-[16px] font-semibold text-[#092344] group-hover:text-[#132C68] leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[12.5px] text-[#526074] leading-snug line-clamp-2">
                          {item.summary}
                        </p>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 font-mono-tabular text-[11.5px] font-medium text-[#092344]">
                        <span>Inspect division</span>
                        <ArrowUpRight size={13} className="text-[#132C68]" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 h-[3px] w-full max-w-md rounded-full bg-[#092344]/10 overflow-hidden">
            <motion.div
              animate={{ width: progressWidth }}
              transition={{ duration: 0.36, ease: IDM_EASE }}
              className="h-full rounded-full bg-[#092344]"
            />
          </div>
        </div>

        {/* OriginKit Magnetic Dock */}
        <div className="mt-14 flex flex-col items-center">
          <div
            onMouseLeave={() => setHoveredDockIdx(null)}
            className="inline-flex max-w-full flex-wrap justify-center sm:flex-nowrap items-end gap-2 sm:gap-2.5 rounded-[22px] border border-[#092344]/12 bg-[#F7F5EF] px-3 py-2.5"
          >
            {DOCK_DIVISIONS.map((div, idx) => {
              const distance = hoveredDockIdx === null ? 99 : Math.abs(hoveredDockIdx - idx);
              const scale = distance === 0 ? 1.18 : distance === 1 ? 1.07 : 1;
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
                    scale: isCenterDefault ? 1.08 : scale,
                    y: distance === 0 || isCenterDefault ? -3 : 0,
                  }}
                  transition={{ duration: 0.24, ease: IDM_EASE }}
                  className={`relative flex h-11 w-11 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-2xl border transition-[background-color,border-color] duration-150 ${
                    distance === 0 || isCenterDefault
                      ? 'border-[#FFD21E] bg-[#092344] text-[#FFD21E]'
                      : 'border-[#092344]/10 bg-white text-[#092344] hover:border-[#092344]/30'
                  }`}
                >
                  <DivisionIcon icon={div.icon} size={18} strokeWidth={1.65} />
                  {hoveredDockIdx === idx && (
                    <span className="pointer-events-none hidden sm:block absolute -top-9 whitespace-nowrap rounded-full bg-[#092344] px-2.5 py-1 text-[11px] font-medium text-white shadow-sm">
                      {div.shortTitle}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
          <span className="mt-2.5 font-mono-tabular text-[12px] text-[#5D6C80]">
            Quick-jump across signature IDM divisions
          </span>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. SunburstMarqueeBanner — Velocity-Responsive Brand Gold Ribbon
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

export const SunburstMarqueeBanner: React.FC<SunburstMarqueeBannerProps> = ({
  onSelectDivision,
}) => {
  const bannerRef = useRef<HTMLElement | null>(null);
  const trackWrapRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      const wrap = trackWrapRef.current;
      if (!wrap) return;
      gsap.fromTo(
        wrap,
        { scale: 0.96, y: 26, opacity: 0.3 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: bannerRef }
  );

  return (
    <section ref={bannerRef} className="px-5 sm:px-8 md:px-10 py-8 bg-white">
      <div
        ref={trackWrapRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#FFD21E] text-[#092344] border border-[#092344]/10"
      >
        <div className="relative flex overflow-hidden pt-9 pb-6">
          <motion.div
            animate={paused ? undefined : { x: ['0%', '-50%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex shrink-0 items-center gap-6 whitespace-nowrap"
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div key={`${item.text}-${idx}`} className="flex items-center gap-5">
                <span
                  className="font-display font-medium tracking-[-0.03em] text-[#092344]"
                  style={{ fontSize: 'clamp(1.65rem, 3.1vw, 2.65rem)' }}
                >
                  {item.text}
                </span>
                <span className="h-12 w-10 sm:h-14 sm:w-12 overflow-hidden rounded-xl border border-[#092344]/20 shrink-0">
                  <img src={item.thumb} alt="" className="h-full w-full object-cover" />
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="px-6 sm:px-10 pb-8 pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#092344]/12">
          <div className="flex flex-wrap items-center gap-2.5">
            {CRAFT_TOKENS.map((tok, i) => {
              const targetDiv = SERVICE_DIVISIONS[i] ?? SERVICE_DIVISIONS[0];
              return (
                <button
                  key={tok.label}
                  type="button"
                  data-cursor-snap
                  onClick={() => onSelectDivision(targetDiv.id)}
                  title={targetDiv.title}
                  aria-label={targetDiv.title}
                  className="flex h-11 w-11 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-full bg-white text-[#092344] border border-[#092344]/12 transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#092344] hover:text-[#FFD21E] active:scale-[0.95]"
                >
                  <DivisionIcon icon={tok.icon} size={18} strokeWidth={1.65} />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#092344]">
            <Layers size={16} strokeWidth={1.65} />
            <span>16 Integrated Divisions · One Accountable Team</span>
          </div>
        </div>
      </div>
    </section>
  );
};
