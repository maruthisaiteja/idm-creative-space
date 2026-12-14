import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ENGAGEMENT_MODELS, type EngagementModel } from '../data/catalogueData';
import { ArchitecturalKicker, IDM_EASE, TextRollLabel } from './craft/CraftPrimitives';

interface EngagementModelsProps {
  onConfigureModel: (model: EngagementModel) => void;
}

export const EngagementModels: React.FC<EngagementModelsProps> = ({ onConfigureModel }) => {
  const [selectedId, setSelectedId] = useState<EngagementModel['id']>('growth');
  const current = ENGAGEMENT_MODELS.find((m) => m.id === selectedId) ?? ENGAGEMENT_MODELS[1];

  return (
    <section
      id="plans-stage"
      className="relative py-20 md:py-24 px-5 md:px-10 idm-paper-surface border-t border-[#092344]/8"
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
          <p className="mt-3 text-[15.5px] text-[#526074]">
            Structured scopes per proposal—with paid media budgets and third-party software billed directly.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Radio Cards (zero abrupt scale snap, zero orphan code wraps) */}
          <div
            role="radiogroup"
            aria-label="Choose an engagement model"
            className="lg:col-span-4 space-y-3.5"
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
                  className={`w-full cursor-pointer rounded-[20px] px-5 py-4.5 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.985] ${
                    selected
                      ? 'idm-navy-panel'
                      : 'idm-card-surface hover:border-[#092344]/24 text-[#092344]'
                  }`}
                >
                  <div className="grid grid-cols-12 items-center gap-3">
                    <div className="col-span-7 pr-3 border-r border-dashed border-current/20">
                      <span className="block font-display text-[16px] font-medium">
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
                    <div className="col-span-5 text-right">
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

          {/* Center Column: Fanned 3-Card Engagement Fan with High-Contrast Borders */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-8">
            <div className="relative flex items-center justify-center">
              {ENGAGEMENT_MODELS.map((model, idx) => {
                const selected = model.id === current.id;
                const baseRotate = idx === 0 ? -5 : idx === 2 ? 5 : 0;
                const baseX = idx === 0 ? -12 : idx === 2 ? 12 : 0;
                const isGrowthHighlight = model.id === 'growth';

                return (
                  <motion.button
                    key={model.id}
                    type="button"
                    data-cursor-snap
                    onClick={() => setSelectedId(model.id)}
                    whileHover={{ y: selected ? -16 : -6, scale: 1.03 }}
                    animate={{
                      x: baseX,
                      y: selected ? -14 : idx === 1 ? -4 : 6,
                      rotate: selected ? 0 : baseRotate,
                      scale: selected ? 1.06 : 0.96,
                    }}
                    transition={{ duration: 0.28, ease: IDM_EASE }}
                    className={`relative -mx-1.5 flex h-40 w-[114px] sm:h-44 sm:w-[130px] cursor-pointer flex-col justify-between rounded-[20px] p-4 text-left transition-[box-shadow,border-color] duration-200 ${
                      selected
                        ? 'z-30 idm-navy-panel ring-2 ring-[#FFD21E]'
                        : isGrowthHighlight
                        ? 'z-20 bg-[#132C68] text-white border border-[#FFD21E]/40 shadow-lg'
                        : 'z-10 bg-white text-[#092344] border border-[#092344]/16 shadow-[0_14px_30px_-14px_rgba(9,35,68,0.16)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-mono-tabular text-[11px] font-medium ${
                          selected || isGrowthHighlight ? 'text-[#FFD21E]' : 'text-[#526074]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      {isGrowthHighlight && (
                        <span className="rounded-full bg-[#FFD21E] px-2 py-0.5 text-[10px] font-semibold text-[#092344]">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="block font-display text-[14px] font-semibold leading-tight">
                        {model.name.split(' ')[0]}
                      </span>
                      <span
                        className={`mt-1 block text-[11.5px] leading-snug ${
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

          {/* Right Column: Dynamic Scope List */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: IDM_EASE }}
              >
                <p className="font-display text-[18px] font-normal text-[#092344] leading-snug">
                  {current.summary}
                </p>

                <ul className="mt-6">
                  {current.deliverables.map((item) => (
                    <li
                      key={item}
                      className="py-3 border-t border-[#092344]/10 text-[14px] text-[#526074]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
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
