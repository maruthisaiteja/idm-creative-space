import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useAnimationFrame,
  animate,
  type MotionValue,
} from 'motion/react';
import Lenis from 'lenis';
import { MEDIA, type PlatformKey } from '../data/idmData';
import { IDM_EASE, IDM_SPRING } from '../data/motionTokens';

/**
 * Provides inertial Lenis smooth scrolling + a slim brand top scroll-progress hairline.
 * Automatically disables smooth wheel hijacking when prefers-reduced-motion is active.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    (window as unknown as { __idmLenis?: Lenis }).__idmLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as unknown as { __idmLenis?: Lenis }).__idmLenis;
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {!prefersReducedMotion && (
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#FFD21E] via-[#132C68] to-[#092344] origin-left z-[60] pointer-events-none"
        />
      )}
      {children}
    </>
  );
}

/**
 * Signature 3-ray sunburst spark accent reflecting IDM's rising sun palette.
 */
export function IdmSpark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M11 3L9.8 8.2M4.5 7.2L8.6 10.2M3.5 13.5L8.2 12.6"
        stroke="#F2B705"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Delicate curved pointer arrow used beside annotations.
 */
export function CurvedArrow({
  direction = 'up',
  className = 'w-5 h-5',
}: {
  direction?: 'up' | 'right' | 'down-right' | 'left';
  className?: string;
}) {
  const paths: Record<string, string> = {
    up: 'M12 20C10 14 13 10 12 4M12 4L8.5 7.5M12 4L15.5 7.5',
    right: 'M3 14C9 9 14 9 20 12M20 12L16.5 8.5M20 12L16 15',
    'down-right': 'M4 5C11 4 16 7 18 15M18 15L14 12.5M18 15L20.5 11.2',
    left: 'M21 13C15 16 10 15 4 11M4 11L7.5 15M4 11L8.5 8.5',
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d={paths[direction]}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface CountUpMetricProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  italicSuffix?: boolean;
  duration?: number;
  className?: string;
}

export function CountUpMetric({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  italicSuffix = false,
  duration = 1.2,
  className = '',
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplayValue(value.toFixed(decimals));
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue}
      {suffix &&
        (italicSuffix ? (
          <span className="font-serif-editorial italic font-normal ml-0.5">{suffix}</span>
        ) : (
          suffix
        ))}
    </span>
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 22, className = '' }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: Math.min(y, 14) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay, ease: IDM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SmoothMarqueeProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speed?: number;
  gap?: number;
  className?: string;
}

/**
 * Seamless GPU-composited infinite ticker driven via requestAnimationFrame.
 * Decelerates smoothly on row hover instead of snapping abruptly, and avoids CSS loop seams.
 */
export function SmoothMarquee({
  children,
  direction = 'left',
  speed = 40,
  gap = 16,
  className = '',
}: SmoothMarqueeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const setRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { margin: '150px' });
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const posRef = useRef(0);
  const loopWidthRef = useRef(0);
  const velocityRef = useRef(speed);
  const initializedRef = useRef(false);

  const applyTransform = (val: number) => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${val}px, 0, 0)`;
    }
  };

  useEffect(() => {
    const el = setRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) {
        loopWidthRef.current = w;
        if (!initializedRef.current) {
          posRef.current = direction === 'right' ? -w : 0;
          initializedRef.current = true;
        } else {
          // Keep offset strictly in [-w, 0) for seamless wrapping without zeroing -w on first resize
          while (posRef.current < -w) posRef.current += w;
          while (posRef.current >= 0) posRef.current -= w;
        }
        applyTransform(posRef.current);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction]);

  useEffect(() => {
    if (prefersReducedMotion) {
      velocityRef.current = speed * 0.45;
    } else {
      velocityRef.current = speed;
    }
  }, [prefersReducedMotion, speed]);

  useAnimationFrame((_, delta) => {
    const w = loopWidthRef.current;
    if (!inView || w <= 0 || (typeof document !== 'undefined' && document.hidden)) return;

    const dt = Math.min(delta, 50) / 1000;
    const baseSpeed = prefersReducedMotion ? speed * 0.45 : speed;
    const targetVelocity = hovered ? baseSpeed * 0.2 : baseSpeed;
    velocityRef.current += (targetVelocity - velocityRef.current) * Math.min(1, dt * 6.5);

    if (direction === 'left') {
      posRef.current -= velocityRef.current * dt;
      if (posRef.current <= -w) {
        posRef.current += w;
      }
    } else {
      posRef.current += velocityRef.current * dt;
      if (posRef.current >= 0) {
        posRef.current -= w;
      }
    }

    applyTransform(posRef.current);
  });

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`overflow-hidden marquee-mask ${className}`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div
          ref={setRef}
          style={{ gap: `${gap}px`, paddingRight: `${gap}px` }}
          className="flex shrink-0 items-center"
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          style={{ gap: `${gap}px`, paddingRight: `${gap}px` }}
          className="flex shrink-0 items-center"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackBg?: string;
  fallbackLabel?: string;
  outlined?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackBg = '#F7F5EF',
  fallbackLabel,
  outlined = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{ backgroundColor: fallbackBg }}
        className={`flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <img src={MEDIA.logoMark} alt="" className="w-8 h-8 object-contain mb-2" />
        <span className="text-xs font-medium text-[#092344]/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${outlined ? 'outline outline-1 -outline-offset-1 outline-black/10' : ''} ${className}`}
    />
  );
}

export function IdmMark({
  variant = 'mark',
  className = 'w-9 h-9',
}: {
  variant?: 'mark' | 'full';
  className?: string;
}) {
  return (
    <img
      src={variant === 'full' ? MEDIA.logoFull : MEDIA.logoMark}
      alt=""
      aria-hidden="true"
      className={`object-contain select-none ${className}`}
    />
  );
}

export function ScrollTaglineBreak({
  statement,
  kicker,
}: {
  statement: string;
  kicker?: string;
}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.84', 'end 0.52'],
  });
  const words = statement.trim().split(/\s+/);

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-24 bg-[#F7F5EF]/60 border-y border-[#092344]/[0.05]"
    >
      <div className="max-w-[920px] mx-auto px-5 md:px-8 text-center">
        {kicker && (
          <p className="text-[12.5px] font-semibold tracking-tight text-[#132C68] mb-4">
            {kicker}
          </p>
        )}
        <p className="text-[28px] sm:text-[38px] md:text-[46px] font-semibold tracking-[-0.03em] leading-[1.14] text-[#092344] text-balance">
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = Math.min(1, start + 1.15 / words.length);
            return (
              <TaglineWord
                key={`${word}-${idx}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                reducedMotion={!!prefersReducedMotion}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}

function TaglineWord({
  word,
  progress,
  range,
  reducedMotion,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean;
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);

  if (reducedMotion) {
    return <span className="inline-block mr-[0.26em]">{word}</span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function PlatformIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: PlatformKey;
  className?: string;
}) {
  switch (platform) {
    case 'Instagram Reels':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'YouTube Shorts':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3.01 3.01 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.01 3.01 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3.01 3.01 0 0 0 2.12-2.13C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'X':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}
