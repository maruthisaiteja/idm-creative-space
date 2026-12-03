import React, { useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { IDM_EASE } from '../data/motionTokens';

const VIDEO_SRC = '/idm-logo-intro.mp4';
const INTRO_PLAYBACK_SPEED = 3;
const TARGET_DURATION_FALLBACK = 7.72;

interface LogoIntroOverlayProps {
  onComplete: () => void;
}

/**
 * Full-screen hardware-accelerated 3x MP4 brand reveal opening with zero UI chrome,
 * audio enabled by default, seamless responsive framing, and clean dissolve into Hero.
 */
export function LogoIntroOverlay({ onComplete }: LogoIntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishedRef = useRef<boolean>(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete();
  }, [onComplete]);

  const applyIntroSpeed = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.defaultPlaybackRate = INTRO_PLAYBACK_SPEED;
    vid.playbackRate = INTRO_PLAYBACK_SPEED;
  }, []);

  // Lock page scroll strictly while fullscreen intro overlay is active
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

  // Keyboard Escape accessibility fallback without rendering any visible chrome
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishIntro]);

  // Attempt immediate unmuted 3x playback; if browser autoplay policy blocks sound before
  // interaction, start muted so visuals never stall and unmute seamlessly on first gesture.
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    let cancelled = false;
    let detachUnlock: (() => void) | null = null;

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
          return;
        }

        const unlockSound = () => {
          if (cancelled || !videoRef.current) return;
          videoRef.current.muted = false;
          videoRef.current.volume = 1;
        };
        window.addEventListener('pointerdown', unlockSound, { once: true, passive: true });
        window.addEventListener('keydown', unlockSound, { once: true, passive: true });
        detachUnlock = () => {
          window.removeEventListener('pointerdown', unlockSound);
          window.removeEventListener('keydown', unlockSound);
        };
      }
    };

    startPlayback();

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) finishIntro();
    }, 5500);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      detachUnlock?.();
    };
  }, [applyIntroSpeed, finishIntro]);

  // Monitor video timestamp at display refresh rate for crisp completion timing
  useEffect(() => {
    let rafId = 0;
    let exitScheduled = false;

    const watchCompletion = () => {
      const vid = videoRef.current;
      if (vid) {
        if (vid.playbackRate !== INTRO_PLAYBACK_SPEED) {
          applyIntroSpeed();
        }
        const dur =
          Number.isFinite(vid.duration) && vid.duration > 0.5
            ? Math.min(vid.duration - 0.14, TARGET_DURATION_FALLBACK)
            : TARGET_DURATION_FALLBACK;

        if (vid.currentTime >= dur && !exitScheduled) {
          exitScheduled = true;
          window.setTimeout(finishIntro, 100);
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
        scale: prefersReducedMotion ? 1 : 1.02,
        transition: { duration: 0.42, ease: IDM_EASE },
      }}
      className="fixed inset-0 z-[100] idm-intro-stage flex items-center justify-center overflow-hidden select-none"
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        preload="auto"
        autoPlay
        playsInline
        onLoadedMetadata={applyIntroSpeed}
        onPlay={applyIntroSpeed}
        onEnded={finishIntro}
        onError={finishIntro}
        className="idm-intro-video opacity-100"
      />
    </motion.div>
  );
}
