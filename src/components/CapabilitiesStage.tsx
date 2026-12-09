import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Layers, ArrowUpRight, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PILLARS,
  SERVICE_DIVISIONS,
  type PillarId,
  type ServiceDivision,
} from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { FlowVideo } from './FlowVideo';

const PILLAR_VIDEO_MAP: Record<PillarId, string> = {
  strategy: '/flows/pillar-strategy.mp4',
  creative: '/flows/pillar-creative.mp4',
  marketing: '/flows/pillar-marketing.mp4',
  technology: '/flows/pillar-technology.mp4',
};

interface CapabilitiesStageProps {
  activeDivisionId: string;
  onChangeDivision: (divisionId: string) => void;
  onInspectScope: (division: ServiceDivision) => void;
  onViewAllDirectory: () => void;
  selectedBriefDivisions: string[];
  onToggleBriefDivision: (divisionId: string) => void;
}

export const CapabilitiesStage: React.FC<CapabilitiesStageProps> = ({
  activeDivisionId,
  onChangeDivision,
  onInspectScope,
  onViewAllDirectory,
  selectedBriefDivisions,
  onToggleBriefDivision,
}) => {
  const [activePillar, setActivePillar] = useState<PillarId>('strategy');
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const tileRef = useRef<HTMLDivElement | null>(null);

  const activeDivision =
    SERVICE_DIVISIONS.find((d) => d.id === activeDivisionId) ?? SERVICE_DIVISIONS[0];

  useEffect(() => {
    setActivePillar(activeDivision.pillar);
  }, [activeDivision.pillar]);

  const handlePillarSelect = (pillarId: PillarId) => {
    setActivePillar(pillarId);
    const firstInPillar = SERVICE_DIVISIONS.find((d) => d.pillar === pillarId);
    if (firstInPillar) {
      onChangeDivision(firstInPillar.id);
    }
  };

  const handleDivisionClick = (division: ServiceDivision) => {
    setActivePillar(division.pillar);
    onChangeDivision(division.id);
  };

  const pillarDivisions = SERVICE_DIVISIONS.filter((d) => d.pillar === activePillar);
  const inBrief = selectedBriefDivisions.includes(activeDivision.id);

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setCardTilt({ x: nx, y: ny });
  };

  return (
    <section
      id="services-stage"
      className="relative py-20 md:py-24 px-5 md:px-10 idm-aura-growth border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-[#092344]/10">
          <div className="max-w-xl">
            <h2
              className="font-display font-semibold text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)' }}
            >
              Sixteen divisions.{' '}
              <span className="font-editorial italic font-normal">One integrated engine.</span>
            </h2>
            <p className="mt-3 text-[15.5px] text-[#526074] leading-relaxed">
              Navigate across core pillars or open any complete service blueprint without text overload.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Service pillars"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#092344]/10 bg-white/85 p-1.5 backdrop-blur-md"
          >
            {PILLARS.map((pillar) => {
              const selected = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-cursor-snap
                  onClick={() => handlePillarSelect(pillar.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                    selected ? 'text-white' : 'text-[#526074] hover:text-[#092344]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="pillar-tab-bg"
                      transition={{ type: 'spring', duration: 0.36, bounce: 0 }}
                      className="absolute inset-0 rounded-full bg-[#092344]"
                    />
                  )}
                  <span className="relative z-10">{pillar.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[13px] font-mono-tabular text-[#526074]">
                <span>Division Index</span>
                <span className="font-semibold text-[#092344]">
                  {activeDivision.code} / 16
                </span>
                <span className="rounded-full border border-[#092344]/12 bg-white px-2.5 py-0.5 text-[12px] text-[#092344]">
                  {PILLARS.find((p) => p.id === activeDivision.pillar)?.label}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeDivision.id}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3
                    className="mt-4 font-display font-medium text-[#092344] tracking-[-0.025em] leading-[1.1]"
                    style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.85rem)' }}
                  >
                    {activeDivision.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-[16px] text-[#526074] leading-relaxed">
                    {activeDivision.tagline}
                  </p>

                  <div className="mt-8">
                    <p className="text-[12.5px] font-medium text-[#64748B] mb-3">
                      Key deliverables ({activeDivision.scopeItems.length} full items inside drawer)
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                      {activeDivision.highlights.map((item, idx) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                          className="flex items-center gap-3 py-3.5 border-t border-[#092344]/10 text-[14.5px] font-medium text-[#092344]"
                        >
                          <CheckCircle2
                            size={16}
                            strokeWidth={1.75}
                            className="shrink-0 text-[#132C68]"
                          />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-5 pt-6 border-t border-[#092344]/10">
                    <div>
                      <span className="block text-[12px] text-[#64748B]">Delivery model</span>
                      <span className="mt-0.5 block font-display text-[15px] font-medium text-[#092344]">
                        {activeDivision.cadence}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        data-cursor-snap
                        onClick={() => onToggleBriefDivision(activeDivision.id)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-medium active:scale-[0.96] transition-[background-color,border-color,box-shadow,transform] duration-150 ${
                          inBrief
                            ? 'idm-btn-gold font-semibold'
                            : 'border border-[#092344]/16 bg-white text-[#092344] hover:bg-[#F7F5EF]'
                        }`}
                      >
                        {inBrief ? <Check size={15} strokeWidth={2} /> : <Plus size={15} strokeWidth={1.75} />}
                        <span>{inBrief ? 'Added to brief' : 'Add to brief'}</span>
                      </button>

                      <button
                        type="button"
                        data-cursor-snap
                        onClick={() => onInspectScope(activeDivision)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-5 py-2.5 text-[13.5px] font-semibold"
                      >
                        <Layers size={15} strokeWidth={1.75} />
                        <span>View full scope ({activeDivision.scopeItems.length})</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-12 space-y-5">
              <div className="flex flex-wrap gap-2">
                {pillarDivisions.map((div) => {
                  const selected = div.id === activeDivision.id;
                  return (
                    <button
                      key={div.id}
                      type="button"
                      data-cursor-snap
                      onClick={() => handleDivisionClick(div)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium active:scale-[0.96] transition-[background-color,border-color,transform] duration-150 ${
                        selected
                          ? 'bg-[#092344] text-white'
                          : 'border border-[#092344]/12 bg-white text-[#092344] hover:bg-[#F7F5EF]'
                      }`}
                    >
                      <span className="font-mono-tabular text-[11.5px] opacity-70">{div.code}</span>
                      <span>{div.shortTitle}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {SERVICE_DIVISIONS.map((div) => {
                  const selected = div.id === activeDivision.id;
                  return (
                    <button
                      key={div.id}
                      type="button"
                      data-cursor-snap
                      title={`${div.code} — ${div.title}`}
                      onClick={() => handleDivisionClick(div)}
                      className="group flex flex-col items-center cursor-pointer py-1 px-1.5"
                    >
                      <span
                        className={`font-mono-tabular text-[12px] transition-colors ${
                          selected
                            ? 'font-semibold text-[#092344]'
                            : 'text-[#64748B] group-hover:text-[#092344]'
                        }`}
                      >
                        {div.code}
                      </span>
                      <span
                        className={`mt-1.5 h-[2.5px] w-6 rounded-full transition-colors ${
                          selected
                            ? 'bg-[#092344]'
                            : div.pillar === activePillar
                            ? 'bg-[#FFD21E]'
                            : 'bg-[#092344]/12 group-hover:bg-[#092344]/35'
                        }`}
                      />
                    </button>
                  );
                })}

                <button
                  type="button"
                  data-cursor-snap
                  onClick={onViewAllDirectory}
                  className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
                >
                  <span>Full 16-division catalogue</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Right-Hand 3D Beveled Navy Showcase with Layered Google Flow Pillar Loops */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center justify-center py-4">
            <div
              ref={tileRef}
              onPointerMove={handleCardMove}
              onPointerLeave={() => setCardTilt({ x: 0, y: 0 })}
              className="relative flex w-full max-w-[440px] items-center justify-center py-6"
              style={{ perspective: '1000px' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full idm-solar-halo"
              />

              <motion.div
                style={{
                  transform: `rotateX(${cardTilt.y * -7}deg) rotateY(${cardTilt.x * 7}deg)`,
                  transitionProperty: 'transform',
                  transitionDuration: '220ms',
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="relative w-full rounded-[28px] idm-navy-panel p-4 overflow-hidden"
              >
                {/* Live Google Flow Pillar Showcase Window */}
                <div className="relative overflow-hidden rounded-[16px] aspect-video bg-[#04132b] border border-white/10">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeDivision.pillar}
                      initial={{ opacity: 0.25 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <FlowVideo
                        src={PILLAR_VIDEO_MAP[activeDivision.pillar]}
                        priority
                        ariaLabel={`${activeDivision.pillar} pillar sculptural motion`}
                        className="h-full w-full"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <span className="absolute top-3 left-3 z-20 rounded-full bg-[#04132b]/75 backdrop-blur-md border border-[#FFD21E]/35 px-3 py-1 font-mono-tabular text-[11px] text-[#FFD21E]">
                    Division {activeDivision.code}
                  </span>
                  <span className="absolute top-3 right-3 z-20 rounded-full bg-[#04132b]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white/90">
                    {activeDivision.scopeItems.length} capabilities
                  </span>
                </div>

                {/* Foreground Division Identity Lockup */}
                <div className="mt-4 px-2 pb-1 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FFD21E]/38 bg-[#06172E]/95 shadow-[inset_0_1px_0_rgba(255,210,30,0.38)]">
                    <DivisionIcon
                      icon={activeDivision.icon}
                      size={26}
                      strokeWidth={1.55}
                      animateKey={activeDivision.id}
                      className="text-[#FFD21E]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-[17.5px] font-semibold text-white truncate">
                      {activeDivision.shortTitle}
                    </p>
                    <p className="mt-0.5 text-[13px] text-white/70 line-clamp-2 leading-snug">
                      Open full scope drawer to review every deliverable inside this division.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
