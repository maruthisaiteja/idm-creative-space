import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INDUSTRIES_SHOWCASE, SERVICE_DIVISIONS } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { FlowVideo } from './FlowVideo';

const SECTOR_MEDIA: Record<string, { videoSrc: string; alt: string }> = {
  healthcare: {
    videoSrc: '/flows/ind-healthcare.mp4',
    alt: 'Modern sunlit aesthetic clinic interior architectural motion',
  },
  'd2c-ecommerce': {
    videoSrc: '/flows/ind-d2c.mp4',
    alt: 'Minimalist navy packaging and brushed brass unboxing studio clip',
  },
  'real-estate': {
    videoSrc: '/flows/ind-realestate.mp4',
    alt: 'Contemporary sunlit courtyard lounge and reflecting water architecture',
  },
  'education-b2b': {
    videoSrc: '/flows/ind-enterprise.mp4',
    alt: 'Precision anodized navy engineering components and glass forms',
  },
};

interface IndustriesShowcaseProps {
  onSelectDivision: (divisionId: string) => void;
  onOpenWorkPage: () => void;
}

export const IndustriesShowcase: React.FC<IndustriesShowcaseProps> = ({
  onSelectDivision,
  onOpenWorkPage,
}) => {
  const [activeId, setActiveId] = useState<string>(INDUSTRIES_SHOWCASE[0].id);
  const current = INDUSTRIES_SHOWCASE.find((s) => s.id === activeId) ?? INDUSTRIES_SHOWCASE[0];
  const currentMedia = SECTOR_MEDIA[current.id] ?? SECTOR_MEDIA.healthcare;

  const matchedDivisions = current.divisionCodes
    .map((code) => SERVICE_DIVISIONS.find((d) => d.code === code))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <section
      id="industries-stage"
      className="relative py-20 md:py-24 px-5 md:px-10 idm-aura-peach-lavender border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Vertical Stage calibrated cleanly to 9:15 portrait Flow videos */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full idm-solar-halo"
          />

          <div className="relative w-full max-w-[336px] rounded-[26px] p-3 idm-light-card">
            <div className="relative overflow-hidden rounded-[14px] outline outline-1 -outline-offset-1 outline-black/10 aspect-[9/15] bg-[#092344]/8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <FlowVideo
                    src={currentMedia.videoSrc}
                    priority
                    ariaLabel={currentMedia.alt}
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
              <span className="font-mono-tabular text-[12px] text-[#526074]">
                {current.blueprintTag}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#FFD21E]" />
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Display Title, Dot Tabs & Navy Card */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              className="font-display font-semibold text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)' }}
            >
              Industries{' '}
              <span className="font-editorial italic font-normal">engineered to move.</span>
            </h2>

            <button
              type="button"
              data-cursor-snap
              onClick={onOpenWorkPage}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
            >
              <span>Explore work &amp; studio reels</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </button>
          </div>

          <div role="tablist" aria-label="Industry sectors" className="mt-7 flex flex-wrap gap-3 sm:gap-5">
            {INDUSTRIES_SHOWCASE.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-cursor-snap
                  onClick={() => setActiveId(item.id)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                    selected
                      ? 'bg-[#092344] text-white'
                      : 'text-[#526074] hover:text-[#092344] hover:bg-white/75'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      selected ? 'bg-[#FFD21E]' : 'bg-[#092344]/20'
                    }`}
                  />
                  <span>{item.sector}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 rounded-[26px] idm-navy-panel p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-mono-tabular text-white/70">
                <span>{current.sector}</span>
                <span className="text-[#FFD21E]">{current.blueprintTag}</span>
              </div>

              <h3 className="mt-3 font-display text-xl sm:text-2xl font-medium text-white leading-snug">
                {current.headline}
              </h3>

              <div className="mt-6 flex flex-wrap items-baseline gap-4 pb-6 border-b border-white/12">
                <span className="font-display text-4xl sm:text-5xl font-light tabular-nums text-[#FFD21E]">
                  {current.metricValue}
                </span>
                <span className="max-w-xs text-[14px] text-white/80 leading-snug">
                  {current.metricLabel}
                </span>
              </div>

              <p className="mt-5 text-[14.5px] text-white/78 leading-relaxed">
                {current.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 mr-1 text-[12px] text-white/60">
                  <Layers size={13} strokeWidth={1.75} />
                  <span>Divisions connected:</span>
                </span>
                {matchedDivisions.map((div) => (
                  <button
                    key={div.id}
                    type="button"
                    data-cursor-snap
                    onClick={() => onSelectDivision(div.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-3 py-1 text-[12px] font-medium text-white hover:border-[#FFD21E]/65 hover:bg-white/14 active:scale-[0.96] transition-colors"
                  >
                    <DivisionIcon icon={div.icon} size={13} className="text-[#FFD21E]" />
                    <span>{div.code} · {div.shortTitle}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
