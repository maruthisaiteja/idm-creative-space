import React, { useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

const VIDEO_SRC = '/idm-logo-intro.mp4';
const INTRO_PLAYBACK_SPEED = 3;
const TARGET_DURATION_FALLBACK = 2.7;
const INTRO_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const INTRO_SESSION_KEY = 'idm_intro_seen_v1';

interface LogoIntroOverlayProps {
  onComplete: () => void;
}

/**
 * First-visit-per-session 3x MP4 brand reveal with crisp bottom-right skip control
 * (>= 44x44px mobile touch area), Escape dismiss, and automatic safety release.
 */
export function LogoIntroOverlay({ onComplete }: LogoIntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishedRef = useRef<boolean>(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      /* ignore private mode storage limits */
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      finishIntro();
    }
  }, [prefersReducedMotion, finishIntro]);

  const applyIntroSpeed = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.defaultPlaybackRate = INTRO_PLAYBACK_SPEED;
    vid.playbackRate = INTRO_PLAYBACK_SPEED;
  }, []);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishIntro]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    let cancelled = false;

    const startPlayback = async () => {
      applyIntroSpeed();
      vid.muted = false;
      vid.volume = 1;

      try {
        await vid.play();
        if (!cancelled) applyIntroSpeed();
      } catch {
        if (cancelled) return;
        vid.muted = true;
        try {
          await vid.play();
          if (!cancelled) applyIntroSpeed();
        } catch {
          finishIntro();
        }
      }
    };

    startPlayback();

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) finishIntro();
    }, 3400);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [applyIntroSpeed, finishIntro]);

  useEffect(() => {
    let rafId = 0;
    let exitScheduled = false;

    const watchCompletion = () => {
      const vid = videoRef.current;
      if (vid) {
        if (vid.playbackRate !== INTRO_PLAYBACK_SPEED) {
          applyIntroSpeed();
        }
        const rawDur =
          Number.isFinite(vid.duration) && vid.duration > 0.5 ? vid.duration - 0.14 : 7.7;

        if (vid.currentTime >= Math.min(rawDur, 7.7) && !exitScheduled) {
          exitScheduled = true;
          window.setTimeout(finishIntro, 80);
          return;
        }
      }
      rafId = window.requestAnimationFrame(watchCompletion);
    };

    rafId = window.requestAnimationFrame(watchCompletion);
    return () => window.cancelAnimationFrame(rafId);
  }, [applyIntroSpeed, finishIntro]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="IDM Creative Space logo reveal animation"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.015,
        transition: { duration: 0.36, ease: INTRO_EASE },
      }}
      className="fixed inset-0 z-[100] idm-intro-stage flex items-center justify-center overflow-hidden select-none"
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        preload="auto"
        autoPlay
        muted
        playsInline
        onLoadedMetadata={applyIntroSpeed}
        onPlay={applyIntroSpeed}
        onEnded={finishIntro}
        onError={finishIntro}
        className="idm-intro-video opacity-100"
      />

      <button
        type="button"
        onClick={finishIntro}
        aria-label="Skip opening studio reveal"
        className="fixed bottom-6 right-6 z-20 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#092344]/18 bg-white/92 px-4 py-2 text-[13px] font-medium text-[#092344] shadow-sm backdrop-blur-md transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.96]"
      >
        <span>Skip intro</span>
        <X size={14} strokeWidth={1.75} />
      </button>

      <span className="sr-only">Playback completes in {TARGET_DURATION_FALLBACK} seconds.</span>
    </motion.div>
  );
}
