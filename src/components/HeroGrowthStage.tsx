import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, Play, Sparkles, TrendingUp, X } from 'lucide-react';
import { DivisionIcon } from './MotionSystem';
import { ArchitecturalKicker, RollingCounter, TextRollLabel } from './craft/CraftPrimitives';
import { SERVICE_DIVISIONS, type PillarId } from '../data/catalogueData';
import studioImg from '../assets/images/idm_strategist_studio.jpg';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STUDIO_FILM_SRC = '/flows/work-anthology.mp4';

interface HeroGrowthStageProps {
  introVisible?: boolean;
  onSelectDivision: (divisionId: string) => void;
  onSelectPillar?: (pillarId: PillarId) => void;
  onStartProject: () => void;
}

interface HeroArcCard {
  divisionId: string;
  tag: string;
  title: string;
  poster: string;
  videoSrc: string;
  arcFactor: number;
  rotate: number;
  baseScale: number;
  zIndex: number;
  targetBentoCol: 0 | 1 | 2 | 3;
}

const HERO_ARC_CARDS: HeroArcCard[] = [
  {
    divisionId: 'brand-strategy',
    tag: '01 · Brand',
    title: 'Brand Strategy',
    poster: '/flows/posters/work-anthology.webp',
    videoSrc: '/flows/work-anthology.mp4',
    arcFactor: -1.0,
    rotate: -9.5,
    baseScale: 0.92,
    zIndex: 10,
    targetBentoCol: 0,
  },
  {
    divisionId: 'creative-production',
    tag: '02 · Reels',
    title: 'Commercial Film',
    poster: '/flows/posters/ind-healthcare.webp',
    videoSrc: '/flows/ind-healthcare.mp4',
    arcFactor: -0.67,
    rotate: -6,
    baseScale: 0.96,
    zIndex: 14,
    targetBentoCol: 1,
  },
  {
    divisionId: 'graphic-design',
    tag: '03 · Packaging',
    title: 'Identity & Craft',
    poster: '/flows/posters/ind-d2c.webp',
    videoSrc: '/flows/ind-d2c.mp4',
    arcFactor: -0.34,
    rotate: -2.5,
    baseScale: 1.0,
    zIndex: 18,
    targetBentoCol: 1,
  },
  {
    divisionId: 'creative-production',
    tag: 'Studio Film',
    title: '16 Integrated Divisions',
    poster: '/flows/posters/hero-craft.webp',
    videoSrc: '/flows/hero-craft.mp4',
    arcFactor: 0,
    rotate: 0,
    baseScale: 1.06,
    zIndex: 24,
    targetBentoCol: 2,
  },
  {
    divisionId: 'digital-marketing',
    tag: '04 · Growth',
    title: 'Performance Ads',
    poster: '/flows/posters/ind-realestate.webp',
    videoSrc: '/flows/ind-realestate.mp4',
    arcFactor: 0.34,
    rotate: 2.5,
    baseScale: 1.0,
    zIndex: 18,
    targetBentoCol: 2,
  },
  {
    divisionId: 'ai-search',
    tag: '06 · AI Search',
    title: 'AEO & Search',
    poster: '/flows/posters/ind-enterprise.webp',
    videoSrc: '/flows/ind-enterprise.mp4',
    arcFactor: 0.67,
    rotate: 6,
    baseScale: 0.96,
    zIndex: 14,
    targetBentoCol: 3,
  },
  {
    divisionId: 'crm-automation',
    tag: '11 · Systems',
    title: 'CRM & Flows',
    poster: '/flows/posters/studio-aperture.webp',
    videoSrc: '/flows/studio-aperture.mp4',
    arcFactor: 1.0,
    rotate: 9.5,
    baseScale: 0.92,
    zIndex: 10,
    targetBentoCol: 3,
  },
];

function getHeroMetrics() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const fanHalfSpan = Math.min(556, Math.max(395, w * 0.375));
  const bentoHalfSpan = Math.min(460, Math.max(320, w * 0.35));
  const bentoCols = [
    -bentoHalfSpan,
    -bentoHalfSpan * 0.34,
    bentoHalfSpan * 0.34,
    bentoHalfSpan,
  ];
  return { fanHalfSpan, bentoCols };
}

interface PartnerBentoItem {
  pillar: PillarId;
  code: string;
  badge: string;
  title: string;
  badgeTone: 'navy' | 'gold' | 'soft' | 'gold-dark';
  darkSurface?: boolean;
  leadDivisionId: string;
  chips: string[];
}

const PARTNER_BENTO: PartnerBentoItem[] = [
  {
    pillar: 'strategy',
    code: '01',
    badge: 'Strategy',
    title: 'Brand & Revenue Blueprints',
    badgeTone: 'navy',
    leadDivisionId: 'brand-strategy',
    chips: ['Brand Identity', 'Growth Consulting', 'PR'],
  },
  {
    pillar: 'creative',
    code: '02',
    badge: 'Creative',
    title: 'Commercial Film & Packaging',
    badgeTone: 'gold',
    leadDivisionId: 'creative-production',
    chips: ['Commercial Reels', 'Packaging', 'Design'],
  },
  {
    pillar: 'marketing',
    code: '03',
    badge: 'Marketing',
    title: 'Paid Growth & AI Discovery',
    badgeTone: 'soft',
    leadDivisionId: 'digital-marketing',
    chips: ['Meta & Google', 'Technical SEO', 'AEO & GEO'],
  },
  {
    pillar: 'technology',
    code: '04',
    badge: 'Technology',
    title: 'Storefronts & Automated CRM',
    badgeTone: 'gold-dark',
    darkSurface: true,
    leadDivisionId: 'crm-automation',
    chips: ['Web & Storefronts', 'WhatsApp & CRM Flows'],
  },
];

/** Concise real-product miniature inside each Section 2 Bento card (no empty dead space, all type >= 11px). */
const BentoPreviewVisual: React.FC<{ pillar: PillarId }> = ({ pillar }) => {
  if (pillar === 'strategy') {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-[12px] border border-[#092344]/8 bg-[#F7F5EF] p-3">
        <div className="grid h-full grid-cols-12 gap-2">
          <div className="col-span-5 flex flex-col justify-between rounded-[8px] bg-white p-2.5 border border-[#092344]/6">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#092344]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFD21E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#092344]/20" />
            </div>
            <span className="font-mono-tabular text-[11px] font-medium text-[#526074]">
              Identity
            </span>
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded-[8px] bg-white p-2.5 border border-[#092344]/6">
            <span className="font-editorial italic text-2xl leading-none text-[#092344]">Aa</span>
            <div className="space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-[#092344]/16" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#FFD21E]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pillar === 'creative') {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-[12px] border border-[#092344]/10 bg-[#092344]">
        <img
          src={studioImg}
          alt="IDM commercial studio set"
          className="h-full w-full object-cover opacity-92"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092344]/72 via-transparent to-transparent" />
        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[#092344]">
          <Play size={10} fill="currentColor" />
          <span>4K Studio Shoot</span>
        </span>
      </div>
    );
  }

  if (pillar === 'marketing') {
    return (
      <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[#092344]/8 bg-[#F7F8FA] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white px-2.5 py-0.5 font-mono-tabular text-[11px] text-[#092344] border border-[#092344]/10">
            Search · AEO
          </span>
          <span className="inline-flex items-center gap-1 font-mono-tabular text-[12px] font-semibold text-[#132C68]">
            <TrendingUp size={12} />
            <RollingCounter value="+184%" />
          </span>
        </div>
        <svg viewBox="0 0 200 48" className="h-14 w-full" aria-hidden="true">
          <line x1="0" y1="42" x2="200" y2="42" stroke="rgba(9,35,68,0.08)" strokeDasharray="3 3" />
          <line x1="0" y1="22" x2="200" y2="22" stroke="rgba(9,35,68,0.06)" strokeDasharray="3 3" />
          <path
            d="M4 42 C 38 40, 56 28, 86 30 C 114 32, 130 16, 158 14 C 174 12, 186 7, 194 5"
            fill="none"
            stroke="#092344"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="192" cy="6" r="4" fill="#FFD21E" stroke="#092344" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-[12px] border border-white/14 bg-[#04132b] p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono-tabular text-[11px] text-white/75">Lead pipeline</span>
        <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[#FFD21E]">
          <Sparkles size={11} />
          <span>Active SLA</span>
        </span>
      </div>

      <div className="flex items-center justify-between gap-1.5 text-[11px] font-mono-tabular">
        <span className="rounded-[8px] border border-white/15 bg-white/8 px-2 py-1 text-white/90">
          Ad Lead
        </span>
        <span className="h-px flex-1 bg-white/25" />
        <span className="rounded-[8px] border border-white/15 bg-white/8 px-2 py-1 text-white/90">
          n8n Route
        </span>
        <span className="h-px flex-1 bg-[#FFD21E]/60" />
        <span className="rounded-[8px] border border-[#FFD21E]/50 bg-[#FFD21E]/15 px-2 py-1 text-[#FFD21E]">
          CRM + WA
        </span>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-white/60">
        <span>Auto-response &lt; 90s</span>
        <span className="text-[#FFD21E]">24/7 Sync</span>
      </div>
    </div>
  );
};

export const HeroGrowthStage: React.FC<HeroGrowthStageProps> = ({
  introVisible = false,
  onSelectDivision,
  onSelectPillar,
  onStartProject,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [reelOpen, setReelOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroLayerRef = useRef<HTMLDivElement | null>(null);
  const partnerLayerRef = useRef<HTMLDivElement | null>(null);
  const partnerHeaderRef = useRef<HTMLDivElement | null>(null);
  const partnerTaglineRef = useRef<HTMLDivElement | null>(null);

  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardFanRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardFloatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const bentoRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);

  const ready = !introVisible;
  const isStageVisibleRef = useRef(true);

  const playCardVideos = () => {
    isStageVisibleRef.current = true;
    videoRefs.current.forEach((vid) => {
      if (!vid) return;
      vid.defaultMuted = true;
      vid.muted = true;
      if (vid.paused) {
        vid.play()
          .then(() => {
            vid.dataset.state = 'playing';
          })
          .catch(() => {});
      } else {
        vid.dataset.state = 'playing';
      }
    });
  };

  const pauseCardVideos = () => {
    isStageVisibleRef.current = false;
    videoRefs.current.forEach((vid) => {
      if (!vid) return;
      if (!vid.paused) vid.pause();
      vid.dataset.state = 'paused';
    });
  };

  const closeStudioModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
      modalVideoRef.current.currentTime = 0;
    }
    setReelOpen(false);
  };

  useEffect(() => {
    if (!reelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeStudioModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reelOpen]);

  useEffect(() => {
    if (ready && isStageVisibleRef.current) {
      playCardVideos();
    }
  }, [ready]);

  useEffect(() => {
    const heroEl = heroLayerRef.current;
    if (!heroEl) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const desktopPinned = window.matchMedia('(min-width: 1024px)').matches;
        if (desktopPinned) return;
        if (entry.isIntersecting) {
          if (ready) playCardVideos();
        } else {
          pauseCardVideos();
        }
      },
      { threshold: 0.05 }
    );

    io.observe(heroEl);
    return () => io.disconnect();
  }, [ready]);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const heroLayer = heroLayerRef.current;
      const partnerLayer = partnerLayerRef.current;
      if (!wrapper || !heroLayer || !partnerLayer) return;

      const slots = cardSlotRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
      const fans = cardFanRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
      const bentoCards = bentoRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));

      const { fanHalfSpan, bentoCols } = getHeroMetrics();
      const getArcXY = (card: HeroArcCard) => ({
        x: card.arcFactor * fanHalfSpan,
        y: card.arcFactor * card.arcFactor * 26 - 8,
      });

      gsap.set(slots, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        autoAlpha: 1,
      });

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. AnimMasterLib Masked-Up Editorial Entrance + Smooth Crescent Fan
      if (!ready) {
        gsap.set(['.hero-line-1', '.hero-line-2', '.hero-footer-stagger'], {
          opacity: 0,
          yPercent: 100,
        });
        gsap.set(fans, {
          opacity: 0,
          x: 0,
          y: 120,
          rotation: 0,
          scale: 0.78,
        });
      } else if (reduced) {
        gsap.set(['.hero-line-1', '.hero-line-2', '.hero-footer-stagger'], {
          opacity: 1,
          yPercent: 0,
          y: 0,
        });
        gsap.set(fans, {
          opacity: 1,
          x: (i: number) => getArcXY(HERO_ARC_CARDS[i]).x,
          y: (i: number) => getArcXY(HERO_ARC_CARDS[i]).y,
          rotation: (i: number) => HERO_ARC_CARDS[i].rotate,
          scale: (i: number) => HERO_ARC_CARDS[i].baseScale,
        });
      } else {
        gsap.set(['.hero-line-1', '.hero-line-2'], { opacity: 0, yPercent: 100 });
        gsap.set('.hero-footer-stagger', { opacity: 0, y: 18 });
        gsap.set(fans, {
          opacity: 0,
          x: 0,
          y: 110,
          rotation: 0,
          scale: 0.78,
        });

        const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        introTlRef.current = introTl;

        introTl.to('.hero-line-1', { opacity: 1, yPercent: 0, duration: 0.62 }, 0.04);
        introTl.to('.hero-line-2', { opacity: 1, yPercent: 0, duration: 0.66 }, 0.14);

        introTl.to(
          fans,
          {
            opacity: 1,
            y: -6,
            scale: 0.92,
            stagger: { amount: 0.22, from: 'center' },
            duration: 0.56,
            ease: 'power3.out',
          },
          0.16
        );

        introTl.to(
          fans,
          {
            x: (i: number) => getArcXY(HERO_ARC_CARDS[i]).x,
            y: (i: number) => getArcXY(HERO_ARC_CARDS[i]).y,
            rotation: (i: number) => HERO_ARC_CARDS[i].rotate,
            scale: (i: number) => HERO_ARC_CARDS[i].baseScale,
            duration: 0.78,
            ease: 'power3.inOut',
          },
          0.56
        );

        introTl.to(
          '.hero-footer-stagger',
          { opacity: 1, y: 0, stagger: 0.07, duration: 0.44 },
          0.76
        );
      }

      // 2. Desktop Pin & Continuous Zero-Dead-Zone Crossfade to Architectural Bento
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (reduced) {
          gsap.set(wrapper, { height: 'auto', overflow: 'visible' });
          gsap.set([heroLayer, partnerLayer], {
            position: 'relative',
            inset: 'auto',
            autoAlpha: 1,
            pointerEvents: 'auto',
          });
          gsap.set(bentoCards, { autoAlpha: 1, clearProps: 'transform' });
          return;
        }

        gsap.set(partnerLayer, { autoAlpha: 0, pointerEvents: 'none' });
        gsap.set(heroLayer, { autoAlpha: 1, pointerEvents: 'auto' });

        if (!ready) return;

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: '+=92%',
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onEnter: playCardVideos,
            onEnterBack: playCardVideos,
            onLeave: pauseCardVideos,
            onUpdate: (self) => {
              if (self.progress > 0.03 && introTlRef.current && introTlRef.current.progress() < 1) {
                introTlRef.current.progress(1);
              }
            },
          },
        });

        // Lift Hero headline & CTAs early
        scrollTl.to(
          '.hero-scroll-exit',
          {
            y: -40,
            autoAlpha: 0,
            stagger: 0.02,
            duration: 0.26,
            ease: 'power2.inOut',
          },
          0
        );

        // Glide & align Hero cards horizontally into the 4 Bento column centers
        scrollTl.to(
          slots,
          {
            x: (i: number) => {
              const card = HERO_ARC_CARDS[i];
              return bentoCols[card.targetBentoCol] - card.arcFactor * fanHalfSpan;
            },
            y: 16,
            rotation: (i: number) => -HERO_ARC_CARDS[i].rotate,
            scale: 0.9,
            duration: 0.42,
            ease: 'power2.inOut',
          },
          0.02
        );

        // Overlap Bento fade-in (0.14 -> 0.46) directly WITH Hero card fade-out (0.24 -> 0.48) so canvas NEVER blanks out
        scrollTl.set(partnerLayer, { autoAlpha: 1, pointerEvents: 'auto' }, 0.14);

        scrollTl.fromTo(
          partnerHeaderRef.current,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power2.out' },
          0.14
        );

        scrollTl.fromTo(
          bentoCards,
          {
            y: 26,
            scale: 0.94,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            stagger: 0.035,
            duration: 0.32,
            ease: 'power2.out',
          },
          0.18
        );

        scrollTl.to(
          slots,
          {
            autoAlpha: 0,
            scale: 0.96,
            duration: 0.24,
            ease: 'power1.inOut',
          },
          0.26
        );

        scrollTl.set(heroLayer, { autoAlpha: 0, pointerEvents: 'none' }, 0.44);

        scrollTl.fromTo(
          partnerTaglineRef.current,
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power2.out' },
          0.36
        );

        // Short settled hold so Bento stays crisp before releasing pin
        scrollTl.to({}, { duration: 0.28 });
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.set([heroLayer, partnerLayer], { clearProps: 'all' });
        gsap.set(bentoCards, { clearProps: 'all' });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [ready] }
  );

  const activeHoverCard = hoveredIdx !== null ? HERO_ARC_CARDS[hoveredIdx] : null;
  const activeDivision = activeHoverCard
    ? SERVICE_DIVISIONS.find((d) => d.id === activeHoverCard.divisionId) ?? SERVICE_DIVISIONS[0]
    : null;

  const handleBentoClick = (item: PartnerBentoItem) => {
    if (onSelectPillar) {
      onSelectPillar(item.pillar);
    }
    onSelectDivision(item.leadDivisionId);
  };

  return (
    <div
      ref={wrapperRef}
      id="hero-stage"
      className="relative w-full overflow-hidden idm-hero-backdrop lg:h-screen"
    >
      {/* ──────────────── LAYER 1: HERO CRESCENT ARC ──────────────── */}
      <section
        ref={heroLayerRef}
        aria-label="Hero showcase"
        className="relative lg:absolute lg:inset-0 z-20 flex flex-col justify-between gap-7 lg:gap-0 pt-24 pb-12 lg:pt-[88px] lg:pb-8 px-5 md:px-10"
      >
        {/* Top Display Lockup with AnimMasterLib Masked-Up Lines */}
        <div className="hero-scroll-exit relative z-20 mx-auto max-w-4xl text-center shrink-0">
          <ArchitecturalKicker
            index="16 Divisions"
            label="Brand, Film, Search & Systems"
            className="mb-3"
          />

          <h1
            className="font-display font-medium text-[#092344] tracking-[-0.036em] leading-[1.03]"
            style={{ fontSize: 'clamp(2.25rem, 4.7vw, 4.2rem)' }}
          >
            <span className="block overflow-hidden">
              <span className="hero-line-1 block will-change-transform">Beyond Marketing.</span>
            </span>
            <span className="block overflow-hidden mt-0.5">
              <span className="hero-line-2 block font-editorial italic font-normal text-[#092344] will-change-transform">
                Building Businesses.
              </span>
            </span>
          </h1>
        </div>

        {/* Desktop 7-Card Crescent Arc with Outer-Side Label Alignment (Zero Text Clipping) */}
        <div className="relative z-10 mx-auto hidden lg:flex w-full max-w-[1320px] flex-1 min-h-0 items-center justify-center">
          <div className="relative flex h-[270px] xl:h-[300px] 2xl:h-[324px] w-full items-center justify-center">
            {HERO_ARC_CARDS.map((card, idx) => {
              const hovered = hoveredIdx === idx;
              const isRightCard = card.arcFactor > 0;
              const division =
                SERVICE_DIVISIONS.find((d) => d.id === card.divisionId) ?? SERVICE_DIVISIONS[0];

              return (
                <div
                  key={`${card.tag}-${idx}`}
                  ref={(el) => {
                    cardSlotRefs.current[idx] = el;
                  }}
                  style={{ zIndex: hovered ? 45 : card.zIndex }}
                  className="hero-arc-card absolute left-1/2 top-1/2 will-change-transform"
                >
                  <div
                    ref={(el) => {
                      cardFanRefs.current[idx] = el;
                    }}
                    className="hero-fan-card will-change-transform"
                  >
                    <div
                      ref={(el) => {
                        cardFloatRefs.current[idx] = el;
                      }}
                      className="will-change-transform"
                    >
                      <button
                        type="button"
                        data-cursor-snap
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                        onFocus={() => setHoveredIdx(idx)}
                        onBlur={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                        onClick={() => onSelectDivision(card.divisionId)}
                        aria-label={`${card.title} — Open ${division.title}`}
                        className={`group relative block h-[188px] w-[180px] xl:h-[212px] xl:w-[202px] 2xl:h-[228px] 2xl:w-[218px] cursor-pointer overflow-hidden rounded-[22px] bg-[#092344] text-left transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 ${
                          hovered
                            ? '-translate-y-3 scale-[1.04] ring-2 ring-[#FFD21E] shadow-[0_26px_52px_-16px_rgba(9,35,68,0.48)]'
                            : 'ring-2 ring-white shadow-[0_18px_36px_-14px_rgba(9,35,68,0.28)]'
                        }`}
                      >
                        <video
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          src={card.videoSrc}
                          poster={card.poster}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          data-state="loading"
                          onPlay={(e) => {
                            e.currentTarget.dataset.state = 'playing';
                          }}
                          onPause={(e) => {
                            e.currentTarget.dataset.state = 'paused';
                          }}
                          aria-label={card.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092344]/85 via-[#092344]/15 to-transparent" />

                        {/* Tag pill aligned toward the exposed outer edge so neighbors never clip it */}
                        <div
                          className={`absolute top-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-mono-tabular font-medium text-[#092344] shadow-xs ${
                            isRightCard ? 'right-2.5' : 'left-2.5'
                          }`}
                        >
                          <DivisionIcon icon={division.icon} size={11} />
                          <span>{card.tag}</span>
                        </div>

                        <div
                          className={`absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-1.5 ${
                            isRightCard ? 'flex-row-reverse text-right' : 'text-left'
                          }`}
                        >
                          <span className="font-display text-[13px] font-medium leading-tight text-white">
                            {card.title}
                          </span>
                          <ArrowUpRight
                            size={13}
                            className="shrink-0 text-[#FFD21E] opacity-0 transition-[opacity,transform] duration-200 group-hover:opacity-100"
                          />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablet & Mobile (< 1024px) Balanced Card Row with Matched WebP Posters */}
        <div className="relative z-10 mx-auto w-full max-w-md lg:hidden">
          <div className="grid grid-cols-3 gap-2.5">
            {[HERO_ARC_CARDS[1], HERO_ARC_CARDS[3], HERO_ARC_CARDS[6]].map((card, i) => {
              const division =
                SERVICE_DIVISIONS.find((d) => d.id === card.divisionId) ?? SERVICE_DIVISIONS[0];
              return (
                <button
                  key={card.tag}
                  type="button"
                  onClick={() => onSelectDivision(card.divisionId)}
                  className={`relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[16px] bg-[#092344] text-left ring-1 ring-white shadow-md transition-transform duration-150 active:scale-[0.96] ${
                    i === 1 ? '-translate-y-1.5' : ''
                  }`}
                >
                  <video
                    src={card.videoSrc}
                    poster={card.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={card.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092344]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-2 bottom-2 flex items-center gap-1 text-white">
                    <DivisionIcon
                      icon={division.icon}
                      size={12}
                      className="text-[#FFD21E] shrink-0"
                    />
                    <span className="truncate text-[11px] font-medium leading-tight">
                      {i === 2 ? 'Systems' : i === 1 ? 'Studio Film' : division.shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Caption & Dual Action Pills */}
        <div className="hero-scroll-exit relative z-20 mx-auto max-w-xl text-center shrink-0">
          <div className="hero-footer-stagger min-h-[40px] flex items-center justify-center will-change-transform">
            {activeDivision ? (
              <p className="text-[14px] text-[#092344] font-medium">
                <span className="font-mono-tabular text-[#132C68] mr-1.5">
                  Division {activeDivision.code}
                </span>
                {activeDivision.tagline}
              </p>
            ) : (
              <p className="text-[14px] md:text-[15px] text-[#526074] leading-relaxed">
                Strategy, commercial film, AI search readiness, and automation unified under one studio team.
              </p>
            )}
          </div>

          <div className="hero-footer-stagger mt-4 flex flex-wrap items-center justify-center gap-3 will-change-transform">
            <button
              type="button"
              data-cursor-snap
              onClick={onStartProject}
              className="idm-corner-cta inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-3 text-[14px] font-medium"
            >
              <TextRollLabel>Start a project</TextRollLabel>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              data-cursor-snap
              onClick={() => setReelOpen(true)}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full idm-btn-secondary px-5 py-3 text-[14px] font-medium"
            >
              <Play size={13} fill="currentColor" className="text-[#132C68]" />
              <TextRollLabel>Watch studio film</TextRollLabel>
            </button>
          </div>
        </div>
      </section>

      {/* ────────── LAYER 2: VENGEANCE UI ARCHITECTURAL DRAFTING BENTO ────────── */}
      <section
        ref={partnerLayerRef}
        id="partner-stage"
        aria-label="Architectural Growth System"
        className="relative lg:absolute lg:inset-0 z-10 lg:opacity-0 lg:invisible lg:pointer-events-none flex flex-col justify-between py-16 lg:pt-[88px] lg:pb-8 px-5 md:px-10 border-t border-[#092344]/8 lg:border-t-0"
      >
        <div ref={partnerHeaderRef} className="mx-auto max-w-3xl text-center shrink-0">
          <ArchitecturalKicker
            index="01–16"
            label="Four connected pillars, one brief"
            className="mb-2.5"
          />
          <h2
            className="font-display font-medium text-[#092344] tracking-[-0.032em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.15rem)' }}
          >
            Your complete
            <span className="block font-editorial italic font-normal text-[#092344]">
              business growth partner
            </span>
          </h2>
        </div>

        {/* 4-Column Architectural Drafting Bento Grid (Zero muddy corner shadows) */}
        <div className="mx-auto my-8 lg:my-2 w-full max-w-[1280px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5 items-stretch">
          {PARTNER_BENTO.map((item, idx) => {
            const dark = Boolean(item.darkSurface);
            const badgeClass =
              item.badgeTone === 'navy'
                ? 'bg-[#092344] text-white'
                : item.badgeTone === 'gold' || item.badgeTone === 'gold-dark'
                ? 'bg-[#FFD21E] text-[#092344]'
                : 'bg-[#F7F5EF] text-[#092344] border border-[#092344]/10';

            return (
              <button
                key={item.pillar}
                ref={(el) => {
                  bentoRefs.current[idx] = el;
                }}
                type="button"
                data-cursor-snap
                onClick={() => handleBentoClick(item)}
                className={`group flex cursor-pointer flex-col justify-between gap-4 rounded-[24px] p-4 sm:p-5 text-left transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-2 ${
                  dark
                    ? 'idm-navy-panel hover:border-[#FFD21E]/55'
                    : 'idm-card-surface hover:border-[#092344]/24 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-mono-tabular text-[11px] font-medium ${badgeClass}`}
                    >
                      {item.code} · {item.badge}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      dark ? 'text-[#FFD21E]' : 'text-[#092344]/55 group-hover:text-[#092344]'
                    }`}
                  />
                </div>

                <BentoPreviewVisual pillar={item.pillar} />

                <div>
                  <p
                    className={`font-display text-[15px] font-medium leading-snug mb-2.5 ${
                      dark ? 'text-white' : 'text-[#092344]'
                    }`}
                  >
                    {item.title}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${
                          dark
                            ? 'border border-white/15 bg-white/8 text-white/90'
                            : 'border border-[#092344]/10 bg-[#F7F8FA] text-[#092344]'
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div ref={partnerTaglineRef} className="text-center shrink-0">
          <p className="font-mono-tabular text-[13px] text-[#526074]">
            We build · We grow · We scale — select any pillar to inspect capabilities
          </p>
        </div>
      </section>

      {/* ────────── STUDIO FILM LIGHTBOX MODAL (Concentric 24px -> p-3 -> 12px) ────────── */}
      {reelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="IDM Creative Space Studio Film"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#092344]/85 backdrop-blur-md p-4"
          onClick={closeStudioModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[24px] border border-[#FFD21E]/25 bg-[#092344] p-3 shadow-2xl"
          >
            <div className="flex items-center justify-between px-3 pb-3">
              <p className="font-display text-sm font-medium text-white">
                IDM Creative Space — Studio Film Showcase
              </p>
              <button
                type="button"
                onClick={closeStudioModal}
                aria-label="Close studio film modal"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-[background-color,transform] duration-150 hover:bg-white/22 active:scale-[0.95]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="overflow-hidden rounded-[12px] bg-[#04132b]">
              <video
                ref={modalVideoRef}
                src={STUDIO_FILM_SRC}
                poster="/flows/posters/work-anthology.webp"
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
