import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Check, CheckCircle2, Layers, Plus } from 'lucide-react';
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
  RollingCounter,
  TextRollLabel,
  type TabOption,
} from './craft/CraftPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type PillarFilter = 'all' | PillarId;
type DossierView = 'highlights' | 'full';

const PILLAR_VIDEO_MAP: Record<PillarId, string> = {
  strategy: '/flows/pillar-strategy.mp4',
  creative: '/flows/pillar-creative.mp4',
  marketing: '/flows/pillar-marketing.mp4',
  technology: '/flows/pillar-technology.mp4',
};

const FILTER_TABS: TabOption<PillarFilter>[] = [
  { id: 'all', label: 'All 16' },
  ...PILLARS.map((p) => ({ id: p.id as PillarFilter, label: p.label })),
];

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const indexGridRef = useRef<HTMLDivElement | null>(null);
  const dossierRef = useRef<HTMLDivElement | null>(null);

  const [filterPillar, setFilterPillar] = useState<PillarFilter>('all');
  const [dossierView, setDossierView] = useState<DossierView>('highlights');
  const [hoverRect, setHoverRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const grid = indexGridRef.current;
      const dossier = dossierRef.current;
      if (!section || !grid || !dossier) return;

      gsap.fromTo(
        '.service-index-cell',
        { y: 16, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: { each: 0.025, from: 'start', grid: 'auto' },
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        dossier,
        { y: 32, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: dossier,
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const activeDivision =
    SERVICE_DIVISIONS.find((d) => d.id === activeDivisionId) ?? SERVICE_DIVISIONS[0];

  const visibleDivisions =
    filterPillar === 'all'
      ? SERVICE_DIVISIONS
      : SERVICE_DIVISIONS.filter((d) => d.pillar === filterPillar);

  const inBrief = selectedBriefDivisions.includes(activeDivision.id);
  const activePillarMeta = PILLARS.find((p) => p.id === activeDivision.pillar);

  const handleFilterChange = (nextFilter: PillarFilter) => {
    setFilterPillar(nextFilter);
    setHoverRect(null);
    if (nextFilter !== 'all' && activeDivision.pillar !== nextFilter) {
      const firstMatch = SERVICE_DIVISIONS.find((d) => d.pillar === nextFilter);
      if (firstMatch) onChangeDivision(firstMatch.id);
    }
  };

  const handleRowHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const parent = indexGridRef.current;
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
      ref={sectionRef}
      id="services-stage"
      className="relative overflow-x-clip py-20 md:py-24 px-5 sm:px-8 md:px-10 idm-paper-surface border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Header + Unified Pillar Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#092344]/10">
          <div className="max-w-xl">
            <ArchitecturalKicker
              index="01–16"
              label="Integrated service directory"
              className="mb-3"
            />
            <h2
              className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.15rem)' }}
            >
              Sixteen divisions.{' '}
              <span className="font-editorial italic font-normal">One integrated engine</span>
            </h2>
            <p className="mt-3 text-[15.5px] text-[#526074] leading-relaxed">
              Select any named division below to inspect live pillar craft, highlights, or full deliverables.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <BouncingDotTabs
              items={FILTER_TABS}
              activeId={filterPillar}
              onChange={handleFilterChange}
              layoutId="pillar-tab-bg"
              ariaLabel="Filter service divisions by pillar"
              variant="rail"
              className="bg-white border-[#092344]/10"
            />
            <button
              type="button"
              data-cursor-snap
              onClick={onViewAllDirectory}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
            >
              <span>Full 16-division catalogue</span>
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Master-Detail Split: Left Named Division Matrix + Right Scope Dossier */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* LEFT RAIL: Named Interactive Division Directory */}
          <div className="lg:col-span-5 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono-tabular text-[12px] text-[#526074]">
                {filterPillar === 'all'
                  ? 'All 16 divisions'
                  : `${activePillarMeta?.label} divisions`}
              </span>
              <span className="font-mono-tabular text-[12px] text-[#092344] font-medium">
                {selectedBriefDivisions.length} in brief
              </span>
            </div>

            <div
              ref={indexGridRef}
              onMouseLeave={() => setHoverRect(null)}
              className={`relative grid gap-1.5 rounded-[20px] border border-[#092344]/10 bg-white p-2.5 ${
                filterPillar === 'all' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {hoverRect && (
                <span
                  aria-hidden="true"
                  style={{
                    transform: `translate3d(${hoverRect.left}px, ${hoverRect.top}px, 0)`,
                    width: hoverRect.width,
                    height: hoverRect.height,
                  }}
                  className="pointer-events-none absolute top-0 left-0 rounded-[12px] bg-[#F7F5EF] transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                />
              )}

              {visibleDivisions.map((div) => {
                const selected = div.id === activeDivision.id;
                const added = selectedBriefDivisions.includes(div.id);

                return (
                  <button
                    key={div.id}
                    type="button"
                    data-cursor-snap
                    onMouseEnter={handleRowHover}
                    onClick={() => onChangeDivision(div.id)}
                    className={`service-index-cell relative z-10 flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[12px] px-3 py-2 text-left transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                      selected
                        ? 'bg-[#092344] text-white shadow-sm'
                        : 'text-[#092344] hover:text-[#092344]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                          selected
                            ? 'border-[#FFD21E]/40 bg-white/10 text-[#FFD21E]'
                            : 'border-[#092344]/10 bg-[#F7F5EF] text-[#132C68]'
                        }`}
                      >
                        <DivisionIcon icon={div.icon} size={14} strokeWidth={1.7} />
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block font-mono-tabular text-[10.5px] leading-none ${
                            selected ? 'text-[#FFD21E]' : 'text-[#526074]'
                          }`}
                        >
                          {div.code}
                        </span>
                        <span className="mt-1 block truncate text-[13px] font-medium leading-tight">
                          {div.shortTitle}
                        </span>
                      </div>
                    </div>

                    {added && (
                      <span
                        title="Included in project brief"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          selected ? 'bg-[#FFD21E] text-[#092344]' : 'bg-[#092344]/10 text-[#092344]'
                        }`}
                      >
                        <Check size={11} strokeWidth={2.2} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT DOSSIER: Sticky Architectural Showcase + Inline Full Scope Preview */}
          <div ref={dossierRef} className="lg:col-span-7 min-w-0 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[24px] border border-[#092344]/10 bg-white p-4 sm:p-6">
              <div className="relative rounded-[18px] idm-navy-panel p-2.5 overflow-hidden">
                <div className="relative overflow-hidden rounded-[12px] aspect-[16/9] max-h-[250px] w-full bg-[#04132b] border border-white/10">
                  <CrosshairWipeStage
                    triggerKey={`${activeDivision.pillar}-${activeDivision.id}`}
                    className="h-full w-full"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeDivision.pillar}
                        initial={{ opacity: 0.45 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.45 }}
                        transition={{ duration: 0.28, ease: IDM_EASE }}
                        className="h-full w-full"
                      >
                        <FlowVideo
                          src={PILLAR_VIDEO_MAP[activeDivision.pillar]}
                          priority
                          ariaLabel={`${activeDivision.pillar} pillar motion showcase`}
                          className="h-full w-full"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </CrosshairWipeStage>

                  <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full bg-[#04132b]/84 backdrop-blur-md border border-[#FFD21E]/38 px-3 py-1 font-mono-tabular text-[11px] text-[#FFD21E]">
                    Division {activeDivision.code} · {activePillarMeta?.label}
                  </span>

                  <span className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full bg-[#04132b]/84 backdrop-blur-md border border-white/15 px-3 py-1 font-mono-tabular text-[11px] text-white/95">
                    <RollingCounter value={`${activeDivision.scopeItems.length}`} />
                    <span>deliverables</span>
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeDivision.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: IDM_EASE }}
                  className="pt-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3
                        className="font-display font-medium text-[#092344] tracking-[-0.025em] leading-[1.12]"
                        style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2.15rem)' }}
                      >
                        {activeDivision.title}
                      </h3>
                      <p className="mt-2.5 max-w-2xl text-[15px] text-[#526074] leading-relaxed">
                        {activeDivision.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Quick Inline View Switcher: Key Highlights vs All Items */}
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <p className="font-mono-tabular text-[12px] text-[#526074]">
                      {dossierView === 'highlights'
                        ? 'Core deliverables highlighted'
                        : `Complete ${activeDivision.scopeItems.length}-item division scope`}
                    </p>
                    <div className="inline-flex rounded-full border border-[#092344]/12 bg-[#F7F5EF] p-0.5 text-[12px] font-medium">
                      <button
                        type="button"
                        onClick={() => setDossierView('highlights')}
                        className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                          dossierView === 'highlights'
                            ? 'bg-[#092344] text-white'
                            : 'text-[#526074] hover:text-[#092344]'
                        }`}
                      >
                        Summary
                      </button>
                      <button
                        type="button"
                        onClick={() => setDossierView('full')}
                        className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                          dossierView === 'full'
                            ? 'bg-[#092344] text-white'
                            : 'text-[#526074] hover:text-[#092344]'
                        }`}
                      >
                        All {activeDivision.scopeItems.length}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {dossierView === 'highlights' ? (
                      <motion.ul
                        key="highlights-view"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: IDM_EASE }}
                        className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1"
                      >
                        {activeDivision.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 py-2.5 border-t border-[#092344]/10 text-[14px] font-medium text-[#092344]"
                          >
                            <CheckCircle2
                              size={15}
                              strokeWidth={1.7}
                              className="shrink-0 text-[#132C68]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </motion.ul>
                    ) : (
                      <motion.div
                        key="full-view"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: IDM_EASE }}
                        className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-[#092344]/10"
                      >
                        {activeDivision.scopeItems.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-[#092344]/10 bg-[#F7F8FA] px-2.5 py-1 text-[12.5px] font-medium text-[#092344]"
                          >
                            {item}
                          </span>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-6 pt-5 border-t border-[#092344]/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="block font-mono-tabular text-[11.5px] text-[#5D6C80]">
                        Delivery cadence
                      </span>
                      <span className="text-[14.5px] font-medium text-[#092344]">
                        {activeDivision.cadence}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        data-cursor-snap
                        onClick={() => onToggleBriefDivision(activeDivision.id)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.96] ${
                          inBrief ? 'idm-btn-gold font-semibold' : 'idm-btn-secondary'
                        }`}
                      >
                        {inBrief ? (
                          <>
                            <Check size={15} strokeWidth={2} />
                            <span>In your brief</span>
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
                        <TextRollLabel>{`Inspect drawer (${activeDivision.scopeItems.length})`}</TextRollLabel>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
