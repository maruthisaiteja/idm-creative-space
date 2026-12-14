import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ENGAGEMENT_MODELS, SERVICE_DIVISIONS, type EngagementModel } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { FlowVideo } from './FlowVideo';
import { ArchitecturalKicker, IDM_EASE, TextRollLabel } from './craft/CraftPrimitives';
import boutiqueImg from '../assets/images/reel_indian_boutique.jpg';
import studioImg from '../assets/images/idm_strategist_studio.jpg';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface EngagementModelsProps {
  onConfigureModel: (model: EngagementModel) => void;
}

const MODEL_VISUALS: Record<
  EngagementModel['id'],
  {
    code: string;
    shortTitle: string;
    imageSrc?: string;
    videoSrc?: string;
    posterSrc?: string;
    alt: string;
    icon: (typeof SERVICE_DIVISIONS)[number]['icon'];
  }
> = {
  foundation: {
    code: '01',
    shortTitle: 'Brand',
    imageSrc: boutiqueImg,
    alt: 'Brand identity and luxury packaging showcase',
    icon: 'compass',
  },
  growth: {
    code: '02',
    shortTitle: 'Growth',
    videoSrc: '/flows/work-anthology.mp4',
    posterSrc: '/flows/posters/work-anthology.webp',
    alt: 'Active commercial Reels and performance creative showcase',
    icon: 'film',
  },
  partner: {
    code: '03',
    shortTitle: 'Full-Stack',
    imageSrc: studioImg,
    alt: 'Full-stack studio production and automation command table',
    icon: 'cpu',
  },
};

export const EngagementModels: React.FC<EngagementModelsProps> = ({ onConfigureModel }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fanGroupRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<EngagementModel['id']>('growth');
  const current = ENGAGEMENT_MODELS.find((m) => m.id === selectedId) ?? ENGAGEMENT_MODELS[1];

  useGSAP(
    () => {
      const fanGroup = fanGroupRef.current;
      if (!fanGroup) return;

      gsap.fromTo(
        '.plan-radio-item',
        { x: -18, opacity: 0.3 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: fanGroup,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        fanGroup,
        { y: 34, scale: 0.92, opacity: 0.25 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: fanGroup,
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="plans-stage"
      className="relative overflow-x-clip py-20 md:py-24 px-5 sm:px-8 md:px-10 idm-paper-surface border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="text-center max-w-2xl mx-auto">
          <ArchitecturalKicker index="Plans" label="Transparent engagement scopes" className="mb-3" />
          <h2
            className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
          >
            Three ways{' '}
            <span className="font-editorial italic font-normal">to partner with us</span>
          </h2>
          <p className="mt-3 text-[15.5px] text-[#526074] leading-relaxed">
            Structured scopes per proposal—with paid media budgets and third-party software billed directly.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Radio Model Selectors */}
          <div
            role="radiogroup"
            aria-label="Choose an engagement model"
            className="lg:col-span-4 min-w-0 space-y-3.5"
          >
            {ENGAGEMENT_MODELS.map((model) => {
              const selected = model.id === current.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-cursor-snap
                  onClick={() => setSelectedId(model.id)}
                  className={`plan-radio-item w-full cursor-pointer rounded-[18px] px-5 py-4 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.985] ${
                    selected
                      ? 'idm-navy-panel'
                      : 'bg-white border border-[#092344]/10 hover:border-[#092344]/26 text-[#092344]'
                  }`}
                >
                  <div className="grid grid-cols-12 items-center gap-3">
                    <div className="col-span-7 min-w-0 pr-3 border-r border-dashed border-current/20">
                      <span className="block font-display text-[15px] font-medium leading-snug">
                        {model.name}
                      </span>
                      <span
                        className={`mt-1 block text-[12.5px] leading-snug ${
                          selected ? 'text-white/75' : 'text-[#526074]'
                        }`}
                      >
                        {model.shortLine}
                      </span>
                    </div>
                    <div className="col-span-5 min-w-0 text-right">
                      <span
                        className={`block font-display text-[13.5px] font-semibold ${
                          selected ? 'text-[#FFD21E]' : 'text-[#092344]'
                        }`}
                      >
                        {model.scopeModel}
                      </span>
                      <span
                        className={`mt-1 block font-mono-tabular text-[11px] leading-tight ${
                          selected ? 'text-white/70' : 'text-[#5D6C80]'
                        }`}
                      >
                        {model.tag}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Center Column: Media-Backed Fanned 3-Card Engagement Stack (Strictly contained within 4 cols) */}
          <div className="lg:col-span-4 min-w-0 flex items-center justify-center py-6">
            <div ref={fanGroupRef} className="relative flex items-center justify-center">
              {ENGAGEMENT_MODELS.map((model, idx) => {
                const selected = model.id === current.id;
                const visual = MODEL_VISUALS[model.id];
                const isGrowthHighlight = model.id === 'growth';
                const baseRotate = idx === 0 ? -4.5 : idx === 2 ? 4.5 : 0;
                const baseX = idx === 0 ? -6 : idx === 2 ? 6 : 0;

                return (
                  <motion.button
                    key={model.id}
                    type="button"
                    data-cursor-snap
                    onClick={() => setSelectedId(model.id)}
                    whileHover={{ y: selected ? -12 : -5, scale: selected ? 1.05 : 1.0 }}
                    animate={{
                      x: baseX,
                      y: selected ? -10 : idx === 1 ? -2 : 8,
                      rotate: selected ? 0 : baseRotate,
                      scale: selected ? 1.03 : 0.94,
                    }}
                    transition={{ duration: 0.28, ease: IDM_EASE }}
                    className={`relative -mx-4 flex h-[226px] w-[124px] sm:h-[248px] sm:w-[138px] cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] p-2.5 text-left transition-[box-shadow,border-color] duration-200 ${
                      selected
                        ? 'z-30 idm-navy-panel ring-2 ring-[#FFD21E]'
                        : isGrowthHighlight
                        ? 'z-20 bg-[#132C68] text-white border border-[#FFD21E]/40 shadow-lg'
                        : 'z-10 bg-white text-[#092344] border border-[#092344]/16 shadow-[0_14px_30px_-14px_rgba(9,35,68,0.16)]'
                    }`}
                  >
                    {/* Header row */}
                    <div className="flex items-center justify-between gap-1 px-1 pt-0.5">
                      <span
                        className={`inline-flex items-center gap-1 font-mono-tabular text-[11px] font-medium ${
                          selected || isGrowthHighlight ? 'text-[#FFD21E]' : 'text-[#526074]'
                        }`}
                      >
                        <DivisionIcon icon={visual.icon} size={11} strokeWidth={1.75} />
                        <span>{visual.code}</span>
                      </span>
                      {isGrowthHighlight && (
                        <span className="rounded-full bg-[#FFD21E] px-2 py-0.5 text-[10px] font-semibold text-[#092344]">
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Visual showcase media window (Concentric 20px -> p-2.5 -> 12px) */}
                    <div className="relative my-2 h-[118px] sm:h-[132px] w-full overflow-hidden rounded-[12px] outline outline-1 -outline-offset-1 outline-black/10 bg-[#04132B]">
                      {visual.videoSrc ? (
                        <FlowVideo
                          src={visual.videoSrc}
                          poster={visual.posterSrc}
                          ariaLabel={visual.alt}
                          className="h-full w-full"
                        />
                      ) : (
                        <img
                          src={visual.imageSrc}
                          alt={visual.alt}
                          className="h-full w-full object-cover"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04132B]/55 via-transparent to-transparent" />
                    </div>

                    {/* Card label */}
                    <div className="px-1 pb-0.5">
                      <span className="block font-display text-[14px] font-semibold leading-tight">
                        {visual.shortTitle}
                      </span>
                      <span
                        className={`mt-0.5 block text-[11px] leading-snug ${
                          selected || isGrowthHighlight ? 'text-white/75' : 'text-[#526074]'
                        }`}
                      >
                        {model.scopeModel}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Scope List with Strict Containment (Zero Edge Clipping) */}
          <div className="lg:col-span-4 min-w-0 lg:pl-2 xl:pl-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: IDM_EASE }}
                className="min-w-0 max-w-md lg:max-w-none"
              >
                <div className="flex items-center gap-2 font-mono-tabular text-[12px] text-[#526074]">
                  <span className="rounded-full bg-white border border-[#092344]/12 px-2.5 py-0.5 font-medium text-[#092344]">
                    {current.scopeModel}
                  </span>
                  <span>{current.tag}</span>
                </div>

                <p className="mt-3 font-display text-[17.5px] font-normal text-[#092344] leading-snug break-words">
                  {current.summary}
                </p>

                <ul className="mt-5">
                  {current.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 py-2.5 border-t border-[#092344]/10 text-[14px] text-[#526074]"
                    >
                      <CheckCircle2
                        size={15}
                        strokeWidth={1.65}
                        className="mt-0.5 shrink-0 text-[#132C68]"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button
                    type="button"
                    data-cursor-snap
                    onClick={() => onConfigureModel(current)}
                    className="idm-corner-cta inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-3 text-[14px] font-medium"
                  >
                    <TextRollLabel>{`Configure ${current.name}`}</TextRollLabel>
                    <ArrowRight size={15} strokeWidth={1.65} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
