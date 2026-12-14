import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import {
  Award,
  Code2,
  Compass,
  Cpu,
  Film,
  Layers,
  Megaphone,
  MessageCircle,
  PenTool,
  PlaySquare,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { DivisionIconKey } from '../data/catalogueData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

declare global {
  interface Window {
    __idmLenis?: Lenis;
  }
}

export const SmoothScrollShell: React.FC<{
  children: React.ReactNode;
  enabled?: boolean;
  locked?: boolean;
}> = ({ children, enabled = true, locked = false }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!enabled) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.25,
      autoResize: true,
    });

    lenisRef.current = lenis;
    window.__idmLenis = lenis;

    if (locked) {
      lenis.stop();
    }

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    let lastWidth = window.innerWidth;
    let resizeTimer = 0;

    const refreshLayout = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const handleResize = () => {
      lenis.resize();
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 140);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.fonts?.ready?.then(() => {
      refreshLayout();
    });

    const refreshRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshRaf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__idmLenis;
    };
  }, [enabled]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
      requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    }
  }, [locked]);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[80] h-[2.5px] bg-[#092344]/8 pointer-events-none"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#092344] via-[#132C68] to-[#FFD21E]"
          style={{ scaleX }}
        />
      </div>
      {children}
    </>
  );
};

interface ChapterRailProps {
  activeSectionId: string;
  onJump: (anchorId: string) => void;
}

const CHAPTERS = [
  { id: 'hero-stage', label: 'Studio' },
  { id: 'partner-stage', label: 'Architecture' },
  { id: 'services-stage', label: '16 Divisions' },
  { id: 'storytelling-stage', label: 'Playbooks' },
  { id: 'industries-stage', label: 'Industries' },
  { id: 'process-stage', label: 'Process' },
  { id: 'plans-stage', label: 'Partner' },
  { id: 'brief-builder', label: 'Brief' },
];

export const ScrollChapterRail: React.FC<ChapterRailProps> = ({ activeSectionId, onJump }) => {
  return (
    <aside
      aria-label="Page section index"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end gap-2.5"
    >
      {CHAPTERS.map((chapter) => {
        const active = activeSectionId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            data-cursor-snap
            onClick={() => onJump(chapter.id)}
            aria-label={`Scroll to ${chapter.label}`}
            className="group flex cursor-pointer items-center gap-2 py-1 focus-visible:outline-2"
          >
            <span
              className={`text-[12px] font-medium transition-opacity duration-200 ${
                active
                  ? 'opacity-100 text-[#092344]'
                  : 'opacity-0 group-hover:opacity-100 text-[#526074]'
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block rounded-full transition-[height,width,background-color] duration-200 ${
                active
                  ? 'h-5 w-1.5 bg-[#092344]'
                  : 'h-1.5 w-1.5 bg-[#092344]/25 group-hover:bg-[#092344]/60'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};

interface DivisionIconProps {
  icon: DivisionIconKey;
  size?: number;
  strokeWidth?: number;
  className?: string;
  animateKey?: string;
}

const ICON_MAP: Record<DivisionIconKey, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  compass: Compass,
  film: Film,
  'pen-tool': PenTool,
  megaphone: Megaphone,
  search: Search,
  sparkles: Sparkles,
  code: Code2,
  'shopping-bag': ShoppingBag,
  share: Share2,
  'message-circle': MessageCircle,
  cpu: Cpu,
  'play-square': PlaySquare,
  award: Award,
  'trending-up': TrendingUp,
  users: Users,
  layers: Layers,
};

export const DivisionIcon: React.FC<DivisionIconProps> = ({
  icon,
  size = 20,
  strokeWidth = 1.65,
  className = '',
  animateKey,
}) => {
  const IconComp = ICON_MAP[icon] ?? Compass;

  if (!animateKey) {
    return <IconComp size={size} strokeWidth={strokeWidth} className={className} />;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={animateKey}
        initial={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.4, filter: 'blur(3px)' }}
        transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
        className="inline-flex items-center justify-center"
      >
        <IconComp size={size} strokeWidth={strokeWidth} className={className} />
      </motion.span>
    </AnimatePresence>
  );
};

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  ready?: boolean;
  className?: string;
}

export const MaskedReveal: React.FC<MaskedRevealProps> = ({
  children,
  delay = 0,
  ready = true,
  className = '',
}) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.56, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
