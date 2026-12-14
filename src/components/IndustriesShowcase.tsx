import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { INDUSTRIES_SHOWCASE, SERVICE_DIVISIONS } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { FlowVideo } from './FlowVideo';
import { ArchitecturalKicker, RollingCounter } from './craft/CraftPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        cardRefs.current.forEach((card, i) => {
          if (!card) return;

          ScrollTrigger.create({
            trigger: card,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => setActiveIdx(i),
            onEnterBack: () => setActiveIdx(i),
          });

          const nextCard = cardRefs.current[i + 1];
          if (nextCard) {
            gsap.to(card, {
              scale: 0.94,
              filter: 'brightness(0.9)',
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 78%',
                end: 'top 22%',
                scrub: true,
              },
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const jumpToSector = (idx: number) => {
    setActiveIdx(idx);
    const el = cardRefs.current[idx];
    if (!el) return;
    if (window.__idmLenis) {
      window.__idmLenis.scrollTo(el, { offset: -96, duration: 0.85 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="industries-stage"
      className="relative overflow-x-clip py-20 md:py-28 px-5 sm:px-8 md:px-10 idm-paper-surface border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT STICKY RAIL: Section Index + Active Rolling Counter */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 min-w-0">
          <ArchitecturalKicker index="Verticals" label="Sector blueprints" className="mb-3" />
          <h2
            className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3.15rem)' }}
          >
            Industries{' '}
            <span className="font-editorial italic font-normal">engineered to move</span>
          </h2>
          <p className="mt-3 max-w-md text-[15.5px] text-[#526074] leading-relaxed">
            Scroll through each vertical playbook or jump directly to see how we wire film, search, and WhatsApp CRM together.
          </p>

          <div className="mt-7 flex items-center gap-3 pb-5 border-b border-[#092344]/10">
            <span className="font-mono-tabular text-[12px] text-[#526074]">Active vertical</span>
            <span className="inline-flex items-baseline gap-1 font-display text-2xl font-semibold text-[#092344]">
              <RollingCounter value={`0${activeIdx + 1}`} />
              <span className="font-mono-tabular text-sm font-normal text-[#526074]">/ 04</span>
            </span>
          </div>

          <div className="mt-4 divide-y divide-[#092344]/10">
            {INDUSTRIES_SHOWCASE.map((item, idx) => {
              const active = activeIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor-snap
                  onClick={() => jumpToSector(idx)}
                  className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 py-3 px-2.5 text-left rounded-lg transition-colors duration-150 ${
                    active ? 'bg-white text-[#092344]' : 'text-[#526074] hover:text-[#092344]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono-tabular text-[12px] font-semibold ${
                        active ? 'text-[#132C68]' : 'text-[#5D6C80]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display text-[15px] font-medium truncate">
                      {item.sector}
                    </span>
                  </span>
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                      active ? 'bg-[#FFD21E]' : 'bg-[#092344]/15'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <button
              type="button"
              data-cursor-snap
              onClick={onOpenWorkPage}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full idm-btn-secondary px-5 py-2.5 text-[13.5px] font-semibold"
            >
              <span>Explore work &amp; studio reels</span>
              <ArrowUpRight size={15} strokeWidth={1.65} />
            </button>
          </div>
        </div>

        {/* RIGHT STACKING CARDS: Skiper StickyCard Stack with Alternating Architectural Surfaces */}
        <div className="lg:col-span-7 min-w-0 space-y-6 lg:space-y-8">
          {INDUSTRIES_SHOWCASE.map((item, idx) => {
            const media = SECTOR_MEDIA[item.id] ?? SECTOR_MEDIA.healthcare;
            const dark = idx % 2 === 0;
            const matchedDivisions = item.divisionCodes
              .map((code) => SERVICE_DIVISIONS.find((d) => d.code === code))
              .filter((d): d is NonNullable<typeof d> => Boolean(d));

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ top: `${92 + idx * 14}px`, zIndex: 10 + idx * 10 }}
                className={`lg:sticky origin-top rounded-[24px] p-5 sm:p-7 will-change-transform ${
                  dark
                    ? 'idm-navy-panel'
                    : 'bg-white border border-[#092344]/12 shadow-[0_18px_40px_-20px_rgba(9,35,68,0.16)]'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  {/* Card Media Frame */}
                  <div className="sm:col-span-5">
                    <div className="relative overflow-hidden rounded-[16px] aspect-[4/5] bg-[#04132b] outline outline-1 -outline-offset-1 outline-black/15">
                      <FlowVideo
                        src={media.videoSrc}
                        priority={idx < 2}
                        ariaLabel={media.alt}
                        className="h-full w-full"
                      />
                      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#04132b]/82 backdrop-blur-md border border-[#FFD21E]/35 px-3 py-1 font-mono-tabular text-[11px] text-[#FFD21E]">
                        0{idx + 1} · {item.sector}
                      </span>
                    </div>
                  </div>

                  {/* Card Blueprint Copy & Divisions */}
                  <div className="sm:col-span-7 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-current/12">
                      <span
                        className={`font-display text-3xl sm:text-4xl font-semibold tabular-nums ${
                          dark ? 'text-[#FFD21E]' : 'text-[#092344]'
                        }`}
                      >
                        {item.metricValue}
                      </span>
                      <span
                        className={`font-mono-tabular text-[11.5px] ${
                          dark ? 'text-white/75' : 'text-[#526074]'
                        }`}
                      >
                        {item.metricLabel}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-display text-xl sm:text-2xl font-medium leading-snug ${
                        dark ? 'text-white' : 'text-[#092344]'
                      }`}
                    >
                      {item.headline}
                    </h3>

                    <p
                      className={`mt-2.5 text-[14px] leading-relaxed ${
                        dark ? 'text-white/78' : 'text-[#526074]'
                      }`}
                    >
                      {item.summary}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {item.deliverables.map((del) => (
                        <li
                          key={del}
                          className={`flex items-center gap-2 text-[12.5px] font-medium ${
                            dark ? 'text-white/88' : 'text-[#092344]'
                          }`}
                        >
                          <CheckCircle2
                            size={14}
                            strokeWidth={1.7}
                            className={dark ? 'text-[#FFD21E] shrink-0' : 'text-[#132C68] shrink-0'}
                          />
                          <span className="truncate">{del}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-current/12 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 mr-1 text-[11.5px] font-mono-tabular ${
                          dark ? 'text-white/60' : 'text-[#526074]'
                        }`}
                      >
                        <Layers size={12} />
                        <span>Stack:</span>
                      </span>
                      {matchedDivisions.map((div) => (
                        <button
                          key={div.id}
                          type="button"
                          data-cursor-snap
                          onClick={() => onSelectDivision(div.id)}
                          className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-transform active:scale-[0.96] ${
                            dark
                              ? 'border border-white/18 bg-white/8 text-white hover:border-[#FFD21E]'
                              : 'border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] hover:border-[#092344]'
                          }`}
                        >
                          <DivisionIcon
                            icon={div.icon}
                            size={12}
                            strokeWidth={1.65}
                            className={dark ? 'text-[#FFD21E]' : 'text-[#132C68]'}
                          />
                          <span>
                            {div.code} · {div.shortTitle}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
