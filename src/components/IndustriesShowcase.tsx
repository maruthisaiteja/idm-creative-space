import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INDUSTRIES_SHOWCASE, SERVICE_DIVISIONS } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { FlowVideo } from './FlowVideo';
import {
  ArchitecturalKicker,
  BouncingDotTabs,
  IDM_EASE,
  RollingCounter,
  type TabOption,
} from './craft/CraftPrimitives';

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

const SECTOR_TABS: TabOption<string>[] = INDUSTRIES_SHOWCASE.map((item) => ({
  id: item.id,
  label: item.sector,
}));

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
      className="relative py-20 md:py-24 px-5 md:px-10 idm-paper-surface border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Right Column rendered FIRST on mobile so visitors read title/tabs above portrait video */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <ArchitecturalKicker index="Verticals" label="Sector blueprints" className="mb-3" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
            >
              Industries{' '}
              <span className="font-editorial italic font-normal">engineered to move</span>
            </h2>

            <button
              type="button"
              data-cursor-snap
              onClick={onOpenWorkPage}
              className="inline-flex min-h-[44px] lg:min-h-[36px] cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
            >
              <span>Explore work &amp; studio reels</span>
              <ArrowUpRight size={15} strokeWidth={1.65} />
            </button>
          </div>

          <div className="mt-6">
            <BouncingDotTabs
              items={SECTOR_TABS}
              activeId={current.id}
              onChange={setActiveId}
              layoutId="sector-tab-dot"
              ariaLabel="Industry sectors"
              variant="minimal"
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: IDM_EASE }}
              className="mt-6 rounded-[24px] idm-navy-panel p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-mono-tabular text-white/75">
                <span>{current.sector}</span>
                <span className="text-[#FFD21E]">{current.blueprintTag}</span>
              </div>

              <h3 className="mt-3 font-display text-xl sm:text-2xl font-medium text-white leading-snug">
                {current.headline}
              </h3>

              <div className="mt-6 flex flex-wrap items-baseline gap-4 pb-6 border-b border-white/12">
                <RollingCounter
                  value={current.metricValue}
                  className="font-display text-4xl sm:text-5xl font-light text-[#FFD21E]"
                />
                <span className="max-w-xs text-[14px] text-white/82 leading-snug">
                  {current.metricLabel}
                </span>
              </div>

              <p className="mt-5 text-[14.5px] text-white/78 leading-relaxed">
                {current.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 mr-1 text-[12px] text-white/65">
                  <Layers size={14} strokeWidth={1.65} />
                  <span>Divisions connected:</span>
                </span>
                {matchedDivisions.map((div) => (
                  <button
                    key={div.id}
                    type="button"
                    data-cursor-snap
                    onClick={() => onSelectDivision(div.id)}
                    className="inline-flex min-h-[44px] lg:min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-[border-color,background-color,transform] duration-200 hover:border-[#FFD21E]/65 hover:bg-white/14 active:scale-[0.96]"
                  >
                    <DivisionIcon icon={div.icon} size={13} strokeWidth={1.65} className="text-[#FFD21E]" />
                    <span>{div.code} · {div.shortTitle}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Portrait Frame (Concentric 24px -> p-3 -> 12px) */}
        <div className="order-2 lg:order-1 lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-[336px] rounded-[24px] idm-card-surface p-3">
            <div className="relative overflow-hidden rounded-[12px] outline outline-1 -outline-offset-1 outline-black/10 aspect-[9/15] bg-[#04132b]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.26, ease: IDM_EASE }}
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
                {current.sector}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#FFD21E]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
