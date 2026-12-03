import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, ArrowUp, CheckCircle2, CalendarCheck2 } from 'lucide-react';
import { MONTHLY_WORKFLOW_STEPS, MEDIA } from '../data/idmData';
import {
  Reveal,
  ResilientImage,
  IdmSpark,
  CurvedArrow,
} from './MotionPrimitives';
import { IDM_EASE, IDM_SPRING } from '../data/motionTokens';

interface MonthlyWorkflowProps {
  onBookCall: () => void;
}

const STAIRCASE_CONFIG = [
  { bg: 'bg-[#CFE8DA]/48', minH: 'lg:min-h-[215px]', badgeBg: 'bg-[#092344]/10 text-[#092344]' },
  { bg: 'bg-[#FFF6CF]/80', minH: 'lg:min-h-[265px]', badgeBg: 'bg-[#FFD21E]/60 text-[#092344]' },
  { bg: 'bg-[#D3E7F2]/58', minH: 'lg:min-h-[320px]', badgeBg: 'bg-[#092344]/12 text-[#092344]' },
  { bg: 'bg-[#DCD6F4]/55', minH: 'lg:min-h-[375px]', badgeBg: 'bg-[#092344] text-[#FFD21E]' },
];

export function MonthlyWorkflow({ onBookCall }: MonthlyWorkflowProps) {
  const [selectedStep, setSelectedStep] = useState<number>(3);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const miniPhoneY = useTransform(scrollYProgress, [0, 1], [6, -10]);
  const miniPhoneRotate = useTransform(scrollYProgress, [0, 1], [-8, -3]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="max-w-[1140px] mx-auto px-5 md:px-8">
        {/* Centered Header */}
        <Reveal className="max-w-2xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
            <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
            Onboarding to growth,
            <br />
            <span className="font-serif-editorial italic font-normal">month after month</span>
          </h2>
          <p className="mt-4 text-[16px] text-[#526074] leading-relaxed max-w-lg mx-auto">
            A clear four-stage rhythm from discovery to month-end review—so calendars stay approved by Day 25 and deliverables ship on time.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={onBookCall}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full idm-btn-navy text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start with Week 0 discovery
            </button>
          </div>
        </Reveal>

        {/* Ascending 4-Column Staircase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:items-end pt-10 lg:pt-16">
          {MONTHLY_WORKFLOW_STEPS.map((step, idx) => {
            const cfg = STAIRCASE_CONFIG[idx];
            const isSelected = selectedStep === idx;

            return (
              <div key={step.number} className="relative flex flex-col justify-end">
                {/* Step 01 Floating Mini Phone Preview */}
                {idx === 0 && (
                  <motion.div
                    style={{ y: miniPhoneY, rotate: miniPhoneRotate }}
                    className="hidden lg:block mx-auto mb-4 z-20 w-[108px] aspect-[9/15] rounded-[20px] overflow-hidden border-[3px] border-[#092344] shadow-[0_20px_36px_-14px_rgba(9,35,68,0.38)] bg-[#092344]"
                  >
                    <ResilientImage
                      src={MEDIA.fitness}
                      alt="@pranamovement wellness Shorts preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-full bg-[#FFD21E] text-[#092344] text-[8.5px] font-semibold">
                      Audit
                    </span>
                    <div className="absolute bottom-2 inset-x-2 text-white">
                      <p className="text-[9.5px] font-semibold truncate">@pranamovement</p>
                      <p className="text-[8.5px] font-mono-tabular text-white/80">Hindi + EN</p>
                    </div>
                  </motion.div>
                )}

                {/* Step 02 Floating Milestone Callout */}
                {idx === 1 && (
                  <div className="hidden lg:flex justify-center mb-5">
                    <div className="rounded-full bg-white border border-[#092344]/[0.1] shadow-sm px-3.5 py-1.5 text-[11.5px] font-medium text-[#092344] whitespace-nowrap">
                      Profile audit + content pillars set
                    </div>
                  </div>
                )}

                {/* Step 03 Handwritten Annotation */}
                {idx === 2 && (
                  <div className="hidden lg:flex items-center justify-center gap-1.5 mb-3 text-[14px] font-serif-editorial italic text-[#526074]">
                    <span>Approved by Day 25</span>
                    <CurvedArrow direction="down-right" className="w-4 h-4 text-[#F2B705]" />
                  </div>
                )}

                {/* Staircase Card */}
                <motion.button
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.55, delay: idx * 0.07, ease: IDM_EASE }}
                  whileHover={{ y: -6 }}
                  className={`relative text-left w-full rounded-[26px] ${cfg.bg} ${cfg.minH} p-6 border transition-[border-color,box-shadow] duration-200 flex flex-col justify-between gap-5 cursor-pointer ${
                    isSelected
                      ? 'border-[#092344]/25 shadow-[0_22px_48px_-24px_rgba(9,35,68,0.22)]'
                      : 'border-[#092344]/[0.07] hover:border-[#092344]/18'
                  }`}
                >
                  {/* Top Row: Step Number + Italic Cadence */}
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[28px] font-semibold font-mono-tabular tracking-tight text-[#092344] leading-none">
                      {step.number}
                    </span>
                    <span className="font-serif-editorial italic text-[14px] text-[#526074]">
                      {step.cadence}
                    </span>
                  </div>

                  {/* Step 03 Mid Highlight Callout */}
                  {idx === 2 && (
                    <div className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-[#092344] text-white text-[11px] font-mono-tabular font-semibold shadow-sm">
                      <Play className="w-2.5 h-2.5 fill-[#FFD21E] text-[#FFD21E]" />
                      <span>2 revision rounds</span>
                    </div>
                  )}

                  {/* Step 04 Mid Highlight */}
                  {idx === 3 && (
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={IDM_SPRING}
                      className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white border border-[#092344]/[0.08] shadow-sm text-[11.5px] font-semibold text-[#092344]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#20593B]" />
                      <CalendarCheck2 className="w-3.5 h-3.5 text-[#132C68]" />
                      <span className="font-mono-tabular">Leads &amp; CPL</span>
                    </motion.div>
                  )}

                  {/* Content + Milestone Footer */}
                  <div className="mt-auto">
                    <h3 className="text-[18px] font-semibold tracking-tight text-[#092344]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#526074] leading-relaxed">
                      {step.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border border-[#092344]/[0.07] text-[11.5px] font-mono-tabular font-semibold text-[#092344]">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${cfg.badgeBg}`}
                      >
                        <ArrowUp className="w-2.5 h-2.5 stroke-[2.6]" />
                      </span>
                      <span>{step.milestoneLabel}</span>
                    </div>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Centered Monthly Rhythm Strip */}
        <Reveal delay={0.14} className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-[13px]">
          <span className="font-serif-editorial italic text-[#526074] mr-1">Your cadence:</span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#CFE8DA]/55 text-[#092344] font-medium">
            <strong className="font-semibold">Week 0</strong>{' '}
            <span className="text-[#092344]/75">discovery</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#FFF6CF]/85 text-[#092344] font-medium">
            <strong className="font-semibold">Week 1</strong>{' '}
            <span className="text-[#092344]/75">style guide</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#D3E7F2]/65 text-[#092344] font-medium">
            <strong className="font-semibold">Day 25</strong>{' '}
            <span className="text-[#092344]/75">approve + 2 revisions</span>
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#DCD6F4]/65 text-[#092344] font-medium">
            <strong className="font-semibold">Month end</strong>{' '}
            <span className="text-[#092344]/75">analytics &amp; plan</span>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
