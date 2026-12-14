import React, { useEffect, useRef } from 'react';

const CURSOR_EASING = 0.2;
const CURSOR_DEFAULT_RADIUS = 7;

/**
 * Lightweight GPU-only architectural crosshair cursor on fine-pointer desktops.
 * Zero React per-move re-renders, zero idle rAF drain, and transform-only scaling.
 */
export const PrecisionCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let rafId = 0;
    let active = false;
    let isVisible = false;
    let currentScale = 1;
    let targetScale = 1;
    let snapped = false;

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pointer.x, y: pointer.y };

    const setOpacity = (opacity: string) => {
      if (ringRef.current) ringRef.current.style.opacity = opacity;
      if (dotRef.current) dotRef.current.style.opacity = opacity;
    };

    const tick = () => {
      ring.x += (pointer.x - ring.x) * CURSOR_EASING;
      ring.y += (pointer.y - ring.y) * CURSOR_EASING;
      currentScale += (targetScale - currentScale) * CURSOR_EASING;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${currentScale})`;
        ringRef.current.style.borderColor = snapped ? '#FFD21E' : 'rgba(9, 35, 68, 0.36)';
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = snapped ? '0' : isVisible ? '1' : '0';
      }

      const settled =
        Math.abs(pointer.x - ring.x) < 0.15 &&
        Math.abs(pointer.y - ring.y) < 0.15 &&
        Math.abs(targetScale - currentScale) < 0.01;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const scheduleTick = () => {
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!isVisible) {
        isVisible = true;
        ring.x = e.clientX;
        ring.y = e.clientY;
        setOpacity('1');
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;

      const targetEl = e.target as HTMLElement | null;
      const snapTarget = targetEl?.closest?.('[data-cursor-snap]') as HTMLElement | null;
      if (snapTarget) {
        snapped = true;
        targetScale = 2.1;
      } else {
        snapped = false;
        targetScale = 1;
      }
      scheduleTick();
    };

    const onLeave = () => {
      isVisible = false;
      setOpacity('0');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border border-[#092344]/36 will-change-transform"
        style={{
          width: CURSOR_DEFAULT_RADIUS * 2,
          height: CURSOR_DEFAULT_RADIUS * 2,
          opacity: 0,
          transitionProperty: 'border-color, opacity',
          transitionDuration: '160ms',
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#092344] will-change-transform"
        style={{
          opacity: 0,
          transitionProperty: 'opacity',
          transitionDuration: '140ms',
        }}
      />
    </div>
  );
};
