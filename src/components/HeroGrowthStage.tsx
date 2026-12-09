import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, Play, Sparkles, TrendingUp, X } from 'lucide-react';
import { DivisionIcon } from './MotionSystem';
import { SERVICE_DIVISIONS, type PillarId } from '../data/catalogueData';
import founderImg from '../assets/images/reel_indian_founder.jpg';
import skincareImg from '../assets/images/reel_halcyon_skin_1796011794776.jpg';
import boutiqueImg from '../assets/images/reel_indian_boutique.jpg';
import studioImg from '../assets/images/idm_strategist_studio.jpg';
import coffeeImg from '../assets/images/reel_bramble_coffee_1796011799288.jpg';
import ugcImg from '../assets/images/reel_vela_ugc_1796011799966.jpg';
import fitnessImg from '../assets/images/reel_forma_fitness_1796011797679.jpg';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Swap each video path below once dedicated per-card loops are placed inside
 * public/videos/ (and swap STUDIO_FILM_SRC to '/videos/studio-film-full.mp4').
 */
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
  arcFactor: number; // normalized -1.0 .. +1.0 across responsive viewport width
  rotate: number;
  baseScale: number;
  zIndex: number;
  targetBentoCol: 0 | 1 | 2 | 3; // maps smoothly into Section 2's 4-column Bento Grid
}

// Sunlit daylight studio clips spanning full Hero stage cleanly
const HERO_ARC_CARDS: HeroArcCard[] = [
  {
    divisionId: 'brand-strategy',
    tag: '01 · Brand',
    title: 'Brand Strategy',
    poster: founderImg,
    videoSrc: '/flows/work-anthology.mp4',
    arcFactor: -1.0,
    rotate: -10.5,
    baseScale: 0.92,
    zIndex: 10,
    targetBentoCol: 0,
  },
  {
    divisionId: 'creative-production',
    tag: '02 · Reels',
    title: 'Commercial Film',
    poster: skincareImg,
    videoSrc: '/flows/ind-healthcare.mp4',
    arcFactor: -0.66,
    rotate: -6.5,
    baseScale: 0.96,
    zIndex: 14,
    targetBentoCol: 1,
  },
  {
    divisionId: 'graphic-design',
    tag: '03 · Packaging',
    title: 'Identity & Craft',
    poster: boutiqueImg,
    videoSrc: '/flows/ind-d2c.mp4',
    arcFactor: -0.33,
    rotate: -3,
    baseScale: 1.0,
    zIndex: 18,
    targetBentoCol: 1,
  },
  {
    divisionId: 'digital-marketing',
    tag: 'Studio Film',
    title: '16 Integrated Divisions',
    poster: studioImg,
    videoSrc: '/flows/hero-craft.mp4',
    arcFactor: 0,
    rotate: 0,
    baseScale: 1.06,
    zIndex: 24,
    targetBentoCol: 2,
  },
  {
    divisionId: 'digital-marketing',
    tag: '04 · Performance',
    title: 'Growth & Ads',
    poster: coffeeImg,
    videoSrc: '/flows/ind-realestate.mp4',
    arcFactor: 0.33,
    rotate: 3,
    baseScale: 1.0,
    zIndex: 18,
    targetBentoCol: 2,
  },
  {
    divisionId: 'ai-search',
    tag: '06 · AI Search',
    title: 'AEO & Web UI',
    poster: ugcImg,
    videoSrc: '/flows/ind-enterprise.mp4',
    arcFactor: 0.66,
    rotate: 6.5,
    baseScale: 0.96,
    zIndex: 14,
    targetBentoCol: 3,
  },
  {
    divisionId: 'crm-automation',
    tag: '11 · Systems',
    title: 'CRM & Automation',
    poster: fitnessImg,
    videoSrc: '/flows/studio-aperture.mp4',
    arcFactor: 1.0,
    rotate: 10.5,
    baseScale: 0.92,
    zIndex: 10,
    targetBentoCol: 3,
  },
];

function getHeroMetrics() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const fanHalfSpan = Math.min(540, Math.max(360, w * 0.355));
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
  badge: string;
  badgeTone: 'navy' | 'gold' | 'slate' | 'gold-dark';
  darkSurface?: boolean;
  leadDivisionId: string;
  chips: string[];
}

const PARTNER_BENTO: PartnerBentoItem[] = [
  {
    pillar: 'strategy',
    badge: '01 · STRATEGY',
    badgeTone: 'navy',
    leadDivisionId: 'brand-strategy',
    chips: ['Brand Identity', 'Growth Consulting', 'PR'],
  },
  {
    pillar: 'creative',
    badge: '02 · CREATIVE',
    badgeTone: 'gold',
    leadDivisionId: 'creative-production',
    chips: ['Commercial Reels', 'Packaging', 'Motion Design'],
  },
  {
    pillar: 'marketing',
    badge: '03 · MARKETING',
    badgeTone: 'slate',
    leadDivisionId: 'digital-marketing',
    chips: ['Meta & Google Ads', 'SEO', 'AI Search GEO'],
  },
  {
    pillar: 'technology',
    badge: '04 · TECHNOLOGY',
    badgeTone: 'gold-dark',
    darkSurface: true,
    leadDivisionId: 'crm-automation',
    chips: ['Web & E-commerce', 'WhatsApp & CRM Automation'],
  },
];

/** Clean visual miniature rendered inside each Section 2 Bento card. */
const BentoPreviewVisual: React.FC<{ pillar: PillarId }> = ({ pillar }) => {
  if (pillar === 'strategy') {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-[#092344]/8 bg-[#F7F5EF] p-3">
        <div className="grid h-full grid-cols-12 gap-2">
          <div className="col-span-5 flex flex-col justify-between rounded-xl bg-white p-2 shadow-2xs">
            <div className="flex gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#092344]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFD21E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CFE8DA]" />
            </div>
            <span className="font-mono-tabular text-[9px] text-[#526074]">IDENTITY SYSTEM</span>
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded-xl bg-white p-2.5 shadow-2xs">
            <span className="font-editorial italic text-2xl leading-none text-[#092344]">Aa</span>
            <div className="space-y-1">
              <div className="h-1.5 w-4/5 rounded-full bg-[#092344]/15" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#FFD21E]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pillar === 'creative') {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-[#092344]/10 bg-[#092344]">
        <img
          src={studioImg}
          alt="IDM commercial studio set"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092344]/60 via-transparent to-transparent" />
        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2 py-0.5 font-mono-tabular text-[9.5px] font-medium text-[#092344]">
          <Play size={8} fill="currentColor" />
          <span>4K Studio Shoot</span>
        </span>
      </div>
    );
  }

  if (pillar === 'marketing') {
    return (
      <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#092344]/8 bg-[#F8FAFC] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white px-2.5 py-0.5 font-mono-tabular text-[9.5px] text-[#092344] border border-[#092344]/10">
            Search Growth · AEO
          </span>
          <span className="inline-flex items-center gap-0.5 font-mono-tabular text-[10px] font-semibold text-[#132C68]">
            <TrendingUp size={11} />
            <span>+184%</span>
          </span>
        </div>
        <svg viewBox="0 0 200 54" className="h-16 w-full" aria-hidden="true">
          <path
            d="M4 46 C 36 44, 52 30, 82 32 C 110 34, 128 18, 156 16 C 174 14, 186 8, 196 5"
            fill="none"
            stroke="#092344"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="192" cy="7" r="4.5" fill="#FFD21E" stroke="#092344" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#FFD21E]/22 bg-[#06172E] p-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFD21E]" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        </div>
        <span className="inline-flex items-center gap-1 font-mono-tabular text-[9px] text-[#FFD21E]">
          <Sparkles size={10} />
          <span>LIVE FLOWS</span>
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="rounded-lg border border-white/15 bg-white/6 px-2.5 py-1.5 font-mono-tabular text-[9.5px] text-white/90">
          Lead Trigger
        </div>
        <div className="h-[1.5px] flex-1 bg-gradient-to-r from-[#FFD21E] to-white/35" />
        <div className="rounded-lg border border-[#FFD21E]/55 bg-[#FFD21E]/15 px-2.5 py-1.5 font-mono-tabular text-[9.5px] text-[#FFD21E]">
          WhatsApp + CRM
        </div>
      </div>
    </div>
  );
};

/**
 * GSAP + ScrollTrigger stage mirroring both the staged UI entrance motion
 * showcase (headline -> center stack rise -> 7-card crescent fan -> bubbles/CTAs ->
 * ambient float) and the scrubbed ScrollTrigger morph into Section 2 Bento Grid.
 */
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
  const bubbleLeftRef = useRef<HTMLDivElement | null>(null);
  const bubbleRightRef = useRef<HTMLDivElement | null>(null);
  const bubbleLeftExitRef = useRef<HTMLDivElement | null>(null);
  const bubbleRightExitRef = useRef<HTMLDivElement | null>(null);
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
          .catch(() => {
            /* silent autoplay fallback; poster renders cleanly */
          });
      } else {
        vid.dataset.state = 'playing';
      }
    });
  };

  const pauseCardVideos = () => {
    isStageVisibleRef.current = false;
    videoRefs.current.forEach((vid) => {
      if (!vid) return;
      if (!vid.paused) {
        vid.pause();
      }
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
    if (!ready) return;
    if (isStageVisibleRef.current) {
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
      const floats = cardFloatRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
      const bentoCards = bentoRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));

      const { fanHalfSpan, bentoCols } = getHeroMetrics();
      const getArcXY = (card: HeroArcCard) => ({
        x: card.arcFactor * fanHalfSpan,
        y: card.arcFactor * card.arcFactor * 30 - 10,
      });

      // Outer slot centered symmetrically via xPercent/yPercent (-50%) and owned solely by scrollTl
      gsap.set(slots, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        autoAlpha: 1,
      });
      gsap.set([bubbleLeftExitRef.current, bubbleRightExitRef.current], {
        y: 0,
        scale: 1,
        autoAlpha: 1,
      });

      // 1. Staged Hero Entrance Choreography matching the UI motion showcase (plays cleanly AFTER intro overlay unmounts)
      if (!ready) {
        gsap.set(['.hero-line-1', '.hero-line-2', '.hero-footer-stagger'], {
          opacity: 0,
          y: 34,
        });
        gsap.set(fans, {
          opacity: 0,
          x: 0,
          y: 200,
          rotation: 0,
          scale: 0.72,
        });
        gsap.set([bubbleLeftRef.current, bubbleRightRef.current], {
          opacity: 0,
          scale: 0.4,
          y: 18,
        });
      } else {
        // Initial stacked pose beneath center fold (f_0 -> f_3 -> f_4 -> f_5 -> f_6 -> f_7)
        gsap.set(['.hero-line-1', '.hero-line-2', '.hero-footer-stagger'], {
          opacity: 0,
          y: 34,
        });
        gsap.set(fans, {
          opacity: 0,
          x: 0,
          y: 200,
          rotation: 0,
          scale: 0.74,
        });
        gsap.set([bubbleLeftRef.current, bubbleRightRef.current], {
          opacity: 0,
          scale: 0.4,
          y: 18,
        });

        // Play immediately after Navbar starts constructing on AnimatePresence onExitComplete
        const introTl = gsap.timeline({
          delay: 0.14,
          defaults: { ease: 'power3.out' },
        });
        introTlRef.current = introTl;

        // f_2: Line 1 ("Beyond Marketing.")
        introTl.to('.hero-line-1', { opacity: 1, y: 0, duration: 0.48 }, 0);

        // f_3: Line 2 ("Building Businesses.")
        introTl.to('.hero-line-2', { opacity: 1, y: 0, duration: 0.5 }, 0.22);

        // f_4: Center 7-card deck rises vertically together dead-center before fanning out
        fans.forEach((fan, idx) => {
          introTl.to(
            fan,
            {
              opacity: 1,
              y: 8,
              rotation: (idx - 3) * 1.2,
              scale: 0.96,
              duration: 0.48,
              ease: 'power3.out',
            },
            0.46 + Math.abs(idx - 3) * 0.018
          );
        });

        // f_5 -> f_6: Cards sweep wide into full-stage crescent arc
        fans.forEach((fan, idx) => {
          const card = HERO_ARC_CARDS[idx];
          const { x, y } = getArcXY(card);
          introTl.to(
            fan,
            {
              x,
              y,
              rotation: card.rotate,
              scale: card.baseScale,
              duration: 0.88,
              ease: 'power3.out',
            },
            0.98 + Math.abs(idx - 3) * 0.05
          );
        });

        // f_6: Speech bubbles pop cleanly above arc shoulders
        introTl.to(
          [bubbleLeftRef.current, bubbleRightRef.current],
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.08,
            ease: 'back.out(1.8)',
          },
          1.18
        );

        // f_7: Subtitle + dual CTAs slide cleanly into place
        introTl.to(
          '.hero-footer-stagger',
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.46 },
          1.28
        );

        // Continuous smooth breathing motion so Hero stays visibly alive after settling
        floats.forEach((flt, idx) => {
          gsap.to(flt, {
            y: idx % 2 === 0 ? -5.5 : 5.5,
            duration: 2.6 + (idx % 3) * 0.35,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2.05 + idx * 0.16,
          });
        });

        if (bubbleLeftRef.current) {
          gsap.to(bubbleLeftRef.current, {
            y: -7,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2.1,
          });
        }
        if (bubbleRightRef.current) {
          gsap.to(bubbleRightRef.current, {
            y: 7,
            duration: 3.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2.25,
          });
        }
      }

      // 2. Desktop Pin & Continuous Card-to-Bento Morph Transition (min-width: 1024px)
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (!ready) return;

        gsap.set(partnerLayer, { autoAlpha: 0 });
        gsap.set(heroLayer, { autoAlpha: 1 });

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: '+=135%',
            pin: true,
            scrub: 0.2,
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

        // Lift & clear Hero headline + subtitle + buttons cleanly upward before Section 2 settles
        scrollTl.to(
          '.hero-scroll-exit',
          {
            y: -48,
            autoAlpha: 0,
            stagger: 0.015,
            duration: 0.22,
            ease: 'power2.inOut',
          },
          0
        );

        scrollTl.to(
          [bubbleLeftExitRef.current, bubbleRightExitRef.current],
          {
            y: -60,
            scale: 0.8,
            autoAlpha: 0,
            duration: 0.28,
            ease: 'power2.inOut',
          },
          0
        );

        // Physically glide & un-rotate each Hero card toward its exact target Bento column!
        scrollTl.to(
          slots,
          {
            x: (i: number) => {
              const card = HERO_ARC_CARDS[i];
              return bentoCols[card.targetBentoCol] - card.arcFactor * fanHalfSpan;
            },
            y: 26,
            rotation: (i: number) => -HERO_ARC_CARDS[i].rotate,
            scale: 0.9,
            duration: 0.38,
            ease: 'power2.inOut',
          },
          0.04
        );

        // Cross-dissolve Hero morphed cards directly into expanded Bento card frames
        scrollTl.to(
          slots,
          {
            autoAlpha: 0,
            scale: 0.98,
            duration: 0.22,
            ease: 'power1.out',
          },
          0.26
        );

        scrollTl.set(heroLayer, { autoAlpha: 0 }, 0.38);
        scrollTl.set(partnerLayer, { autoAlpha: 1 }, 0.12);

        scrollTl.fromTo(
          partnerHeaderRef.current,
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.34, ease: 'power2.out' },
          0.12
        );

        scrollTl.fromTo(
          bentoCards,
          {
            y: 22,
            scale: 0.92,
            rotation: (i: number) => (i - 1.5) * 3.5,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            autoAlpha: 1,
            stagger: 0.03,
            duration: 0.32,
            ease: 'power2.out',
          },
          0.14
        );

        scrollTl.fromTo(
          partnerTaglineRef.current,
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power2.out' },
          0.34
        );

        scrollTl.to({}, { duration: 0.32 });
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
      className="relative w-full lg:h-[100svh] lg:min-h-[660px] lg:max-h-[960px] lg:overflow-hidden idm-hero-backdrop"
    >
      {/* Shared Soft Sunlit Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="h-[520px] w-[520px] md:h-[700px] md:w-[700px] rounded-full idm-solar-halo opacity-85" />
      </div>

      {/* ──────────────── LAYER 1: HERO CRESCENT ARC ──────────────── */}
      <section
        ref={heroLayerRef}
        aria-label="Hero showcase"
        className="relative lg:absolute lg:inset-0 z-20 flex min-h-[100svh] lg:min-h-0 flex-col justify-between pt-[86px] pb-6 md:pb-8 px-5 md:px-10"
      >
        {/* Top Centered Display Lockup */}
        <div className="hero-scroll-exit relative z-20 mx-auto max-w-4xl text-center shrink-0">
          <h1
            className="font-display font-semibold text-[#092344] tracking-[-0.036em] leading-[1.02]"
            style={{ fontSize: 'clamp(2.2rem, 4.7vw, 4.15rem)' }}
          >
            <span className="hero-line-1 block will-change-transform">Beyond Marketing.</span>
            <span className="hero-line-2 mt-0.5 block font-editorial italic font-normal text-[#092344] will-change-transform">
              Building Businesses.
            </span>
          </h1>
        </div>

        {/* Desktop 7-Card Fanned Crescent Arc Sized to Fill Stage */}
        <div className="relative z-10 mx-auto hidden lg:flex w-full max-w-[1320px] flex-1 min-h-0 items-center justify-center">
          <div className="relative flex h-[280px] xl:h-[310px] 2xl:h-[340px] w-full items-center justify-center">
            {/* Left Floating Attribution Bubble (@strategy) — isolated exit vs entrance */}
            <div
              ref={bubbleLeftExitRef}
              className="pointer-events-none absolute left-[16%] xl:left-[18%] -top-1 z-30"
            >
              <div
                ref={bubbleLeftRef}
                className="relative -rotate-3 rounded-full bg-[#1A2138] px-4 py-1.5 text-[12.5px] font-medium text-white shadow-[0_10px_24px_-8px_rgba(9,35,68,0.45)]"
              >
                <span>@strategy</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 right-4 h-2.5 w-2.5 rotate-45 bg-[#1A2138]"
                />
              </div>
            </div>

            {/* Right Floating Attribution Bubble (@idm.studio) — isolated exit vs entrance */}
            <div
              ref={bubbleRightExitRef}
              className="pointer-events-none absolute right-[16%] xl:right-[18%] top-0 z-30"
            >
              <div
                ref={bubbleRightRef}
                className="relative rotate-3 rounded-full bg-[#F2CE46] px-4 py-1.5 text-[12.5px] font-semibold text-[#092344] shadow-[0_10px_24px_-8px_rgba(242,183,5,0.5)]"
              >
                <span>@idm.studio</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-4 h-2.5 w-2.5 rotate-45 bg-[#F2CE46]"
                />
              </div>
            </div>

            {HERO_ARC_CARDS.map((card, idx) => {
              const hovered = hoveredIdx === idx;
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
                        className={`group relative block h-[190px] w-[184px] xl:h-[214px] xl:w-[206px] 2xl:h-[234px] 2xl:w-[224px] cursor-pointer overflow-hidden rounded-[26px] bg-[#092344] text-left transition-all duration-300 ease-out focus-visible:outline-2 ${
                          hovered
                            ? '-translate-y-4 scale-105 ring-2 ring-[#FFD21E] shadow-[0_30px_58px_-16px_rgba(9,35,68,0.52)]'
                            : 'ring-2 ring-white shadow-[0_20px_42px_-14px_rgba(9,35,68,0.32)]'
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
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092344]/82 via-[#092344]/12 to-transparent" />

                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-mono-tabular font-medium text-[#092344] shadow-xs">
                          <DivisionIcon icon={division.icon} size={10} />
                          <span>{card.tag}</span>
                        </div>

                        <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-1">
                          <span className="font-display text-[12px] font-semibold leading-tight text-white">
                            {card.title}
                          </span>
                          <ArrowUpRight
                            size={13}
                            className="shrink-0 text-[#FFD21E] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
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

        {/* Tablet & Mobile (< 1024px) Natural Card Row with Live Videos */}
        <div className="relative z-10 mx-auto my-4 w-full max-w-md lg:hidden">
          <div className="grid grid-cols-3 gap-2.5">
            {[HERO_ARC_CARDS[1], HERO_ARC_CARDS[3], HERO_ARC_CARDS[6]].map((card, i) => {
              const division =
                SERVICE_DIVISIONS.find((d) => d.id === card.divisionId) ?? SERVICE_DIVISIONS[0];
              return (
                <button
                  key={card.tag}
                  type="button"
                  onClick={() => onSelectDivision(card.divisionId)}
                  className={`relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[18px] bg-[#092344] text-left ring-1 ring-white shadow-lg transition-transform active:scale-[0.97] ${
                    i === 1 ? '-translate-y-2' : 'translate-y-1'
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
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092344]/82 via-transparent to-transparent" />
                  <div className="absolute inset-x-2 bottom-2 flex items-center gap-1 text-white">
                    <DivisionIcon
                      icon={division.icon}
                      size={11}
                      className="text-[#FFD21E] shrink-0"
                    />
                    <span className="truncate text-[10px] font-semibold leading-tight">
                      {i === 2 ? '11 · Systems' : i === 1 ? 'Studio Film' : division.shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Caption & Dual Action Pills */}
        <div className="hero-scroll-exit relative z-20 mx-auto max-w-xl text-center shrink-0">
          <div className="hero-footer-stagger min-h-[42px] flex items-center justify-center will-change-transform">
            {activeDivision ? (
              <p className="text-[13.5px] md:text-[14.5px] text-[#092344] font-medium">
                <span className="font-mono-tabular text-[#132C68] mr-1.5">
                  Division {activeDivision.code}:
                </span>
                {activeDivision.tagline}
              </p>
            ) : (
              <p className="text-[13.5px] md:text-[15px] text-[#526074] leading-relaxed">
                Strategy, commercial reels, AI search, web &amp; automation unified across 16 integrated divisions.
              </p>
            )}
          </div>

          <div className="hero-footer-stagger mt-4 flex flex-wrap items-center justify-center gap-3 will-change-transform">
            <button
              type="button"
              data-cursor-snap
              onClick={onStartProject}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-3 text-[13.5px] font-semibold"
            >
              <span>Start a project</span>
              <ArrowRight size={14} strokeWidth={1.9} />
            </button>

            <button
              type="button"
              data-cursor-snap
              onClick={() => setReelOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#092344]/12 bg-[#F4F5F7]/90 px-5 py-3 text-[13.5px] font-semibold text-[#092344] hover:bg-[#EAECEF] active:scale-[0.97] transition-all"
            >
              <Play size={13} fill="currentColor" className="text-[#132C68]" />
              <span>Watch studio film</span>
            </button>
          </div>
        </div>
      </section>

      {/* ────────── LAYER 2: SECTION 2 "Your Complete Business Growth Partner." ────────── */}
      <section
        ref={partnerLayerRef}
        id="partner-stage"
        aria-label="Your Complete Business Growth Partner"
        className="relative lg:absolute lg:inset-0 z-10 flex flex-col justify-between py-16 lg:pt-[86px] lg:pb-8 px-5 md:px-10 border-t border-[#092344]/8 lg:border-t-0"
      >
        <div ref={partnerHeaderRef} className="mx-auto max-w-3xl text-center shrink-0">
          <span className="inline-flex items-center rounded-full bg-[#F2CE46] px-4 py-1 font-mono-tabular text-[11px] font-bold uppercase tracking-[0.14em] text-[#092344]">
            16 INTEGRATED DIVISIONS
          </span>
          <h2
            className="mt-3 font-display font-semibold text-[#1A2138] tracking-[-0.032em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.35rem)' }}
          >
            Your Complete
            <span className="block font-editorial italic font-normal text-[#092344]">
              Business Growth Partner.
            </span>
          </h2>
        </div>

        {/* 4-Column Interactive Bento Grid */}
        <div className="mx-auto my-8 lg:my-2 w-full max-w-[1280px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5 items-stretch">
          {PARTNER_BENTO.map((item, idx) => {
            const dark = Boolean(item.darkSurface);
            const badgeClass =
              item.badgeTone === 'navy'
                ? 'bg-[#1A2138] text-white'
                : item.badgeTone === 'gold' || item.badgeTone === 'gold-dark'
                ? 'bg-[#F2CE46] text-[#092344]'
                : 'bg-[#EEF1F6] text-[#092344]';

            return (
              <button
                key={item.pillar}
                ref={(el) => {
                  bentoRefs.current[idx] = el;
                }}
                type="button"
                data-cursor-snap
                onClick={() => handleBentoClick(item)}
                className={`group flex cursor-pointer flex-col justify-between gap-4 rounded-[26px] p-4 sm:p-5 text-left transition-[box-shadow,border-color,background-color] duration-200 focus-visible:outline-2 ${
                  dark
                    ? 'idm-navy-panel hover:border-[#FFD21E]/60 hover:shadow-[0_28px_60px_-20px_rgba(9,35,68,0.6)]'
                    : 'bg-white border border-[#092344]/8 shadow-[0_2px_6px_rgba(9,35,68,0.04),0_20px_44px_-22px_rgba(9,35,68,0.16)] hover:border-[#092344]/20 hover:shadow-[0_24px_50px_-20px_rgba(9,35,68,0.22)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 font-mono-tabular text-[10.5px] font-semibold tracking-[0.06em] ${badgeClass}`}
                  >
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      dark ? 'text-[#F2CE46]' : 'text-[#092344]/60 group-hover:text-[#092344]'
                    }`}
                  />
                </div>

                <BentoPreviewVisual pillar={item.pillar} />

                <div className="flex flex-wrap gap-1.5">
                  {item.chips.map((chip) => (
                    <span
                      key={chip}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        dark
                          ? 'border border-white/15 bg-white/8 text-white/90'
                          : 'border border-[#092344]/10 bg-[#F7F8FA] text-[#092344]'
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Tagline */}
        <div ref={partnerTaglineRef} className="text-center shrink-0">
          <p className="font-display text-sm sm:text-base font-medium tracking-[-0.01em] text-[#1A2138]">
            We Build. We Grow. We Scale.
          </p>
        </div>
      </section>

      {/* ──────────────── STUDIO FILM LIGHTBOX MODAL ──────────────── */}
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
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#FFD21E]/25 bg-[#092344] p-3 shadow-2xl"
          >
            <div className="flex items-center justify-between px-3 pb-3">
              <p className="font-display text-sm font-medium text-white">
                IDM Creative Space — Studio Film Showcase
              </p>
              <button
                type="button"
                onClick={closeStudioModal}
                aria-label="Close studio film modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22"
              >
                <X size={16} />
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl bg-black">
              <video
                ref={modalVideoRef}
                src={STUDIO_FILM_SRC}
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
