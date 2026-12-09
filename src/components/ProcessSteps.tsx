import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STAGES, SERVICE_DIVISIONS } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';

const STAGE_TILE_MAP: Record<string, string[]> = {
  '1': ['brand-strategy', 'growth-consulting'],
  '2': ['graphic-design', 'web-development', 'ecommerce'],
  '3': ['creative-production', 'digital-marketing', 'seo', 'ai-search'],
  '4': ['whatsapp-automation', 'crm-automation', 'pr-reputation'],
};

export const ProcessSteps: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('1');
  const stage = PROCESS_STAGES.find((s) => s.step === activeStep) ?? PROCESS_STAGES[0];
  const stageDivisions = (STAGE_TILE_MAP[stage.step] ?? [])
    .map((id) => SERVICE_DIVISIONS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const progressRatio = Number(stage.step) / 4;

  return (
    <section
      id="process-stage"
      className="relative py-20 md:py-24 px-5 md:px-10 bg-white border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <h2
              className="font-display font-semibold text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)' }}
            >
              Four stages.{' '}
              <span className="font-editorial italic font-normal">One growth loop.</span>
            </h2>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 min-h-[150px]"
              >
                <span className="font-mono-tabular text-[13px] font-medium text-[#132C68]">
                  {stage.window}
                </span>
                <h3
                  className="mt-2 font-display font-medium text-[#092344] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.45rem)' }}
                >
                  {stage.title}
                </h3>
                <p className="mt-3 max-w-lg text-[15.5px] text-[#526074] leading-relaxed">
                  {stage.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Animated Progress Rail + Illuminated Outline Numerals 1..4 */}
          <div className="mt-10 max-w-2xl">
            <div className="h-[2.5px] w-full rounded-full bg-[#092344]/10 overflow-hidden mb-7">
              <motion.div
                className="h-full bg-gradient-to-r from-[#092344] to-[#FFD21E] origin-left"
                animate={{ scaleX: progressRatio }}
                transition={{ type: 'spring', duration: 0.45, bounce: 0 }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Growth process stages"
              className="grid grid-cols-4 gap-3 sm:gap-6"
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
                    onClick={() => setActiveStep(item.step)}
                    className="group flex flex-col items-start cursor-pointer text-left focus-visible:outline-2 active:scale-[0.96] transition-transform"
                  >
                    <span
                      className={`idm-step-numeral leading-none font-semibold select-none ${
                        selected ? 'idm-step-numeral-active scale-[1.04]' : 'group-hover:opacity-75'
                      }`}
                      style={{ fontSize: 'clamp(3.2rem, 6vw, 5.1rem)' }}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`mt-2.5 text-[12.5px] sm:text-[13.5px] font-medium transition-colors ${
                        selected ? 'text-[#092344]' : 'text-[#64748B] group-hover:text-[#092344]'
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

        <div className="lg:col-span-5 relative flex items-center justify-center py-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full idm-solar-halo"
          />

          <div className="relative w-full max-w-[400px] rounded-[26px] idm-navy-panel p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-white/12">
              <span className="font-mono-tabular text-xs text-[#FFD21E]">
                Active Stage 0{stage.step}
              </span>
              <span className="text-xs text-white/70">
                We Build · We Grow · We Scale
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 grid grid-cols-1 gap-3"
              >
                {stageDivisions.map((div, idx) => (
                  <motion.div
                    key={div.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.26, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3.5 rounded-xl border border-white/14 bg-white/6 px-4 py-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#06172E] border border-[#FFD21E]/38 text-[#FFD21E]">
                      <DivisionIcon icon={div.icon} size={18} strokeWidth={1.65} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-tabular text-[11px] text-[#FFD21E]/90">
                        Division {div.code}
                      </p>
                      <p className="truncate font-display text-[14.5px] font-medium text-white">
                        {div.title}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
