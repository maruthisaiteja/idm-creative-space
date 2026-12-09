import React, { useEffect, useRef, useState } from 'react';

export const PrecisionCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [snapped, setSnapped] = useState<{ active: boolean; radius: number }>({
    active: false,
    radius: 20,
  });

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);

    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest?.('[data-cursor-snap]') as HTMLElement | null;
      if (el) {
        const rect = el.getBoundingClientRect();
        const r = Math.min(Math.max(rect.height * 0.56, 24), 40);
        setSnapped({ active: true, radius: r });
      } else {
        setSnapped((prev) => (prev.active ? { active: false, radius: 20 } : prev));
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.22;
      current.current.y += (target.current.y - current.current.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  const ringSize = snapped.active ? snapped.radius * 1.45 : 32;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <div
        ref={ringRef}
        style={{
          width: ringSize,
          height: ringSize,
          transitionProperty: 'width, height, border-color, background-color, opacity',
          transitionDuration: '160ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`fixed top-0 left-0 rounded-full border ${
          snapped.active
            ? 'border-[#092344]/45 bg-[#FFD21E]/22'
            : 'border-[#092344]/26 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#092344]/85"
      />
    </div>
  );
};
