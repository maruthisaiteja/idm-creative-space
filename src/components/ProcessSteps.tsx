import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STAGES, SERVICE_DIVISIONS } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { ArchitecturalKicker, IDM_EASE, RollingCounter } from './craft/CraftPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAGE_TILE_MAP: Record<string, string[]> = {
  '1': ['brand-strategy', 'growth-consulting'],
  '2': ['graphic-design', 'web-development', 'ecommerce'],
  '3': ['creative-production', 'digital-marketing', 'seo', 'ai-search'],
  '4': ['whatsapp-automation', 'crm-automation', 'pr-reputation'],
};

interface ProcessStepsProps {
  onSelectDivision?: (divisionId: string) => void;
}

export const ProcessSteps: React.FC<ProcessStepsProps> = ({ onSelectDivision }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgPathRef = useRef<SVGPathElement | null>(null);
  const manualLockRef = useRef(false);
  const [activeStep, setActiveStep] = useState<string>('1');

  useGSAP(
    () => {
      const section = sectionRef.current;
      const pathEl = svgPathRef.current;
      if (!section) return;

      if (pathEl) {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            end: 'bottom 58%',
            scrub: true,
            onUpdate: (self) => {
              if (manualLockRef.current) return;
              const p = self.progress;
              const idx = p < 0.25 ? '1' : p < 0.55 ? '2' : p < 0.82 ? '3' : '4';
              setActiveStep((prev) => (prev === idx ? prev : idx));
            },
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const stage = PROCESS_STAGES.find((s) => s.step === activeStep) ?? PROCESS_STAGES[0];
  const stageDivisions = (STAGE_TILE_MAP[stage.step] ?? [])
    .map((id) => SERVICE_DIVISIONS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const progressRatio = Number(stage.step) / 4;

  const handleManualStep = (step: string) => {
    manualLockRef.current = true;
    setActiveStep(step);
  };

  return (
    <section
      ref={sectionRef}
      id="process-stage"
      className="relative overflow-x-clip py-20 md:py-24 px-5 sm:px-8 md:px-10 bg-white border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 min-w-0 flex flex-col justify-between">
          <div>
            <ArchitecturalKicker index="Workflow" label="Four-phase execution" className="mb-3" />
            <h2
              className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
            >
              Four stages.{' '}
              <span className="font-editorial italic font-normal">One growth loop</span>
            </h2>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: IDM_EASE }}
                className="mt-8 min-h-[136px]"
              >
                <span className="font-mono-tabular text-[13px] font-medium text-[#132C68]">
                  {stage.window}
                </span>
                <h3
                  className="mt-2 font-display font-medium text-[#092344] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.65rem, 2.7vw, 2.35rem)' }}
                >
                  {stage.title}
                </h3>
                <p className="mt-3 max-w-lg text-[15.5px] text-[#526074] leading-relaxed">
                  {stage.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* OriginKit Stepped SVG Spine + Interactive Outlined Numerals 1..4 */}
          <div className="mt-8 max-w-2xl">
            <div className="relative h-6 w-full mb-5 flex items-center" aria-hidden="true">
              <svg viewBox="0 0 600 12" className="h-3 w-full overflow-visible">
                <path
                  d="M 4 6 L 596 6"
                  fill="none"
                  stroke="rgba(9, 35, 68, 0.16)"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                />
                <path
                  ref={svgPathRef}
                  d="M 4 6 L 596 6"
                  fill="none"
                  stroke="#092344"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <motion.div
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-[#FFD21E] border-2 border-[#092344]"
                animate={{ left: `calc(${progressRatio * 100}% - 10px)` }}
                transition={{ duration: 0.34, ease: IDM_EASE }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Growth process stages"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5"
            >
              {PROCESS_STAGES.map((item) => {
                const selected = item.step === stage.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    data-cursor-snap
                    onClick={() => handleManualStep(item.step)}
                    className={`group min-h-[48px] flex flex-col items-start rounded-[14px] p-3 cursor-pointer text-left transition-colors duration-200 focus-visible:outline-2 active:scale-[0.96] ${
                      selected
                        ? 'bg-[#F7F5EF] border border-[#092344]/16'
                        : 'border border-transparent hover:bg-[#F7F5EF]/60'
                    }`}
                  >
                    <span
                      className={`idm-step-numeral leading-none font-semibold select-none ${
                        selected ? 'idm-step-numeral-active scale-[1.03]' : 'group-hover:opacity-80'
                      }`}
                      style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)' }}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`mt-2 text-[13px] font-medium transition-colors ${
                        selected ? 'text-[#092344]' : 'text-[#526074] group-hover:text-[#092344]'
                      }`}
                    >
                      {item.title.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 relative flex items-center justify-center py-2">
          <div className="relative w-full max-w-[460px] rounded-[24px] idm-navy-panel p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-white/12">
              <span className="inline-flex items-center gap-1 font-mono-tabular text-[12px] text-[#FFD21E]">
                <span>Stage</span>
                <RollingCounter value={`0${stage.step}`} />
              </span>
              <span className="font-mono-tabular text-[12px] text-white/70">
                We Build · Grow · Scale
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: IDM_EASE }}
                className="mt-5 grid grid-cols-1 gap-3"
              >
                {stageDivisions.map((div, idx) => (
                  <motion.button
                    key={div.id}
                    type="button"
                    data-cursor-snap
                    onClick={() => onSelectDivision?.(div.id)}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.04, ease: IDM_EASE }}
                    className="group flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3.5 rounded-[14px] border border-white/14 bg-white/6 px-4 py-3 text-left transition-[background-color,border-color,transform] duration-150 hover:border-[#FFD21E]/55 hover:bg-white/10 active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#04132b] border border-[#FFD21E]/38 text-[#FFD21E]">
                        <DivisionIcon icon={div.icon} size={18} strokeWidth={1.65} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono-tabular text-[11px] text-[#FFD21E]">
                          Division {div.code}
                        </p>
                        <p className="font-display text-[14.5px] font-medium text-white leading-snug line-clamp-2">
                          {div.title}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-white/45 transition-colors group-hover:text-[#FFD21E]"
                    />
                  </motion.button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
