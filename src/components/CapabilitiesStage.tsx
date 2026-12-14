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
import {
  ArchitecturalKicker,
  BouncingDotTabs,
  CrosshairWipeStage,
  IDM_EASE,
  TextRollLabel,
  type TabOption,
} from './craft/CraftPrimitives';

const PILLAR_VIDEO_MAP: Record<PillarId, string> = {
  strategy: '/flows/pillar-strategy.mp4',
  creative: '/flows/pillar-creative.mp4',
  marketing: '/flows/pillar-marketing.mp4',
  technology: '/flows/pillar-technology.mp4',
};

const PILLAR_TABS: TabOption<PillarId>[] = PILLARS.map((p) => ({
  id: p.id,
  label: p.label,
}));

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
  const [hoverRect, setHoverRect] = useState<{ left: number; top: number; width: number; height: number } | null>(
    null
  );
  const tileRef = useRef<HTMLDivElement | null>(null);
  const matrixRef = useRef<HTMLDivElement | null>(null);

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

  const handleMatrixHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const parent = matrixRef.current;
    if (!parent) return;
    const parentRect = parent.getBoundingClientRect();
    const cellRect = e.currentTarget.getBoundingClientRect();
    setHoverRect({
      left: cellRect.left - parentRect.left,
      top: cellRect.top - parentRect.top,
      width: cellRect.width,
      height: cellRect.height,
    });
  };

  return (
    <section
      id="services-stage"
      className="relative py-20 md:py-24 px-5 md:px-10 idm-paper-surface border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-[#092344]/10">
          <div className="max-w-xl">
            <ArchitecturalKicker index="01–16" label="Integrated service directory" className="mb-3" />
            <h2
              className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
            >
              Sixteen divisions.{' '}
              <span className="font-editorial italic font-normal">One integrated engine</span>
            </h2>
            <p className="mt-3 text-[16px] text-[#526074] leading-relaxed">
              Navigate by core pillar or inspect any full deliverable scope without overwhelming page clutter.
            </p>
          </div>

          <BouncingDotTabs
            items={PILLAR_TABS}
            activeId={activePillar}
            onChange={handlePillarSelect}
            layoutId="pillar-tab-bg"
            ariaLabel="Service pillars"
            variant="rail"
            className="bg-white border-[#092344]/10"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[13px] font-mono-tabular text-[#526074]">
                <span>Division Index</span>
                <span className="font-semibold text-[#092344]">{activeDivision.code} / 16</span>
                <span className="rounded-full border border-[#092344]/12 bg-white px-3 py-0.5 text-[12px] text-[#092344]">
                  {PILLARS.find((p) => p.id === activeDivision.pillar)?.label}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeDivision.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: IDM_EASE }}
                >
                  <h3
                    className="mt-4 font-display font-medium text-[#092344] tracking-[-0.025em] leading-[1.1]"
                    style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.75rem)' }}
                  >
                    {activeDivision.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-[16px] text-[#526074] leading-relaxed">
                    {activeDivision.tagline}
                  </p>

                  <div className="mt-8">
                    <p className="text-[13px] font-medium text-[#5D6C80] mb-3">
                      Key deliverables ({activeDivision.scopeItems.length} full items inside drawer)
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                      {activeDivision.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 py-3 border-t border-[#092344]/10 text-[14.5px] font-medium text-[#092344]"
                        >
                          <CheckCircle2
                            size={16}
                            strokeWidth={1.65}
                            className="shrink-0 text-[#132C68]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#092344]/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="block text-[12px] font-mono-tabular text-[#5D6C80]">
                        Delivery model
                      </span>
                      <span className="text-[15px] font-medium text-[#092344]">
                        {activeDivision.cadence}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        data-cursor-snap
                        onClick={() => onToggleBriefDivision(activeDivision.id)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-[background-color,border-color,transform] duration-200 active:scale-[0.96] ${
                          inBrief
                            ? 'idm-btn-gold font-semibold'
                            : 'idm-btn-secondary'
                        }`}
                      >
                        {inBrief ? (
                          <>
                            <Check size={15} strokeWidth={2} />
                            <span>Added to brief</span>
                          </>
                        ) : (
                          <>
                            <Plus size={15} strokeWidth={1.9} />
                            <span>Add to brief</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        data-cursor-snap
                        onClick={() => onInspectScope(activeDivision)}
                        className="idm-corner-cta inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-2.5 text-[13.5px] font-medium"
                      >
                        <Layers size={15} strokeWidth={1.65} />
                        <TextRollLabel>{`View full scope (${activeDivision.scopeItems.length})`}</TextRollLabel>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sub-pills + Vengeance UI 8x2 Highlight Matrix (Zero orphan 16, all targets >= 44x44px) */}
            <div className="mt-9 pt-7 border-t border-[#092344]/10 space-y-6">
              <div className="flex flex-wrap gap-2">
                {pillarDivisions.map((div) => {
                  const selected = div.id === activeDivision.id;
                  return (
                    <button
                      key={div.id}
                      type="button"
                      data-cursor-snap
                      onClick={() => handleDivisionClick(div)}
                      className={`inline-flex min-h-[44px] lg:min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] ${
                        selected
                          ? 'bg-[#092344] text-white'
                          : 'border border-[#092344]/12 bg-white text-[#092344] hover:border-[#092344]/28'
                      }`}
                    >
                      <span className={`font-mono-tabular text-[12px] ${selected ? 'text-[#FFD21E]' : 'text-[#526074]'}`}>
                        {div.code}
                      </span>
                      <span>{div.shortTitle}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="font-mono-tabular text-[12px] text-[#526074]">
                    All 16 divisions index
                  </span>
                  <button
                    type="button"
                    data-cursor-snap
                    onClick={onViewAllDirectory}
                    className="inline-flex min-h-[44px] lg:min-h-[36px] cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
                  >
                    <span>Full 16-division catalogue</span>
                    <ArrowUpRight size={14} strokeWidth={1.65} />
                  </button>
                </div>

                {/* Vengeance UI Highlight Matrix: 4x4 on mobile, 8x2 on sm+ — balanced two rows, zero single orphan */}
                <div
                  ref={matrixRef}
                  onMouseLeave={() => setHoverRect(null)}
                  className="relative grid grid-cols-4 sm:grid-cols-8 gap-1.5 rounded-[16px] border border-[#092344]/10 bg-white p-2"
                >
                  {hoverRect && (
                    <span
                      aria-hidden="true"
                      style={{
                        transform: `translate3d(${hoverRect.left}px, ${hoverRect.top}px, 0)`,
                        width: hoverRect.width,
                        height: hoverRect.height,
                      }}
                      className="pointer-events-none absolute top-0 left-0 rounded-[10px] bg-[#F7F5EF] transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    />
                  )}

                  {SERVICE_DIVISIONS.map((div) => {
                    const selected = div.id === activeDivision.id;
                    const samePillar = div.pillar === activePillar;
                    return (
                      <button
                        key={div.id}
                        type="button"
                        data-cursor-snap
                        title={`${div.code} — ${div.title}`}
                        onMouseEnter={handleMatrixHover}
                        onClick={() => handleDivisionClick(div)}
                        className={`relative z-10 flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-[10px] py-1.5 transition-[background-color,color,transform] duration-150 active:scale-[0.95] ${
                          selected
                            ? 'bg-[#092344] text-white'
                            : 'text-[#526074] hover:text-[#092344]'
                        }`}
                      >
                        <span className="font-mono-tabular text-[12px] font-medium">{div.code}</span>
                        <span
                          className={`mt-1 h-1 w-4 rounded-full ${
                            selected
                              ? 'bg-[#FFD21E]'
                              : samePillar
                              ? 'bg-[#FFD21E]/75'
                              : 'bg-[#092344]/12'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Right-Hand Showcase with AnimMasterLib Crosshair Wipe + Concentric 28px/p-3/16px */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center justify-center py-2">
            <div
              ref={tileRef}
              onPointerMove={handleCardMove}
              onPointerLeave={() => setCardTilt({ x: 0, y: 0 })}
              className="relative flex w-full max-w-[440px] items-center justify-center"
              style={{ perspective: '1000px' }}
            >
              <motion.div
                style={{
                  transform: `rotateX(${cardTilt.y * -6}deg) rotateY(${cardTilt.x * 6}deg)`,
                  transitionProperty: 'transform',
                  transitionDuration: '240ms',
                  transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)',
                }}
                className="relative w-full rounded-[28px] idm-navy-panel p-3 overflow-hidden"
              >
                <div className="relative overflow-hidden rounded-[16px] aspect-video bg-[#04132b] border border-white/10">
                  <CrosshairWipeStage
                    triggerKey={`${activePillar}-${activeDivision.id}`}
                    className="h-full w-full"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activePillar}
                        initial={{ opacity: 0.45 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.45 }}
                        transition={{ duration: 0.3, ease: IDM_EASE }}
                        className="h-full w-full"
                      >
                        <FlowVideo
                          src={PILLAR_VIDEO_MAP[activePillar]}
                          priority
                          ariaLabel={`${activePillar} pillar architecture motion loop`}
                          className="h-full w-full"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </CrosshairWipeStage>

                  <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full bg-[#04132b]/82 backdrop-blur-md border border-[#FFD21E]/35 px-3 py-1 font-mono-tabular text-[11px] text-[#FFD21E]">
                    Division {activeDivision.code}
                  </span>

                  <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-full bg-[#04132b]/82 backdrop-blur-md border border-white/15 px-3 py-1 font-mono-tabular text-[11px] text-white/90">
                    {activeDivision.scopeItems.length} capabilities
                  </span>
                </div>

                <div className="p-3 sm:p-4 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#04132b] border border-[#FFD21E]/40 text-[#FFD21E]">
                    <DivisionIcon
                      icon={activeDivision.icon}
                      size={20}
                      strokeWidth={1.65}
                      animateKey={activeDivision.id}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-medium text-white truncate">
                      {activeDivision.shortTitle}
                    </p>
                    <p className="text-[12.5px] text-white/70 leading-snug">
                      Inspect every deliverable inside the scope drawer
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
