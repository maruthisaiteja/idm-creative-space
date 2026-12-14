import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_SHOWCASE, SERVICE_DIVISIONS } from '../data/catalogueData';
import { DivisionIcon } from '../components/MotionSystem';
import { ArchitecturalKicker, RollingCounter } from '../components/craft/CraftPrimitives';
import type { AppRoute } from '../components/Navbar';

interface IndustriesPageProps {
  onToggleBriefDivision: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  onToggleBriefDivision,
  onNavigate,
}) => {
  return (
    <div className="pt-28 pb-24 px-5 md:px-10 idm-paper-surface">
      <div className="mx-auto max-w-[1360px]">
        <div className="max-w-2xl pb-10 border-b border-[#092344]/10">
          <ArchitecturalKicker index="Verticals" label="Sector Playbooks" className="mb-3" />
          <h1
            className="font-display font-medium text-[#092344] tracking-[-0.035em] leading-[1.04]"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)' }}
          >
            Tailored{' '}
            <span className="font-editorial italic font-normal">division stacks by industry</span>
          </h1>
          <p className="mt-4 text-[16px] text-[#526074] leading-relaxed">
            Healthcare, retail, real estate, education, manufacturing, and hospitality demand bespoke acquisition loops—not generic templates.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRIES_SHOWCASE.map((sector) => {
            const divisions = sector.divisionCodes
              .map((c) => SERVICE_DIVISIONS.find((d) => d.code === c))
              .filter((d): d is NonNullable<typeof d> => Boolean(d));

            return (
              <article
                key={sector.id}
                className="flex flex-col justify-between rounded-[24px] idm-card-surface p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-[12px] font-mono-tabular text-[#526074]">
                    <span>{sector.blueprintTag}</span>
                    <RollingCounter
                      value={sector.metricValue}
                      className="font-semibold text-[14px] text-[#092344]"
                    />
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-medium text-[#092344]">
                    {sector.sector}
                  </h2>
                  <p className="mt-2 text-[15px] text-[#092344]/90 font-medium">
                    {sector.headline}
                  </p>
                  <p className="mt-3 text-[14.5px] text-[#526074] leading-relaxed">
                    {sector.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px] text-[#092344]">
                    {sector.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-[#092344]/10 bg-[#F7F5EF] px-3 py-2"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#092344]/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {divisions.map((div) => (
                      <span
                        key={div.id}
                        className="inline-flex items-center gap-1 rounded-full bg-[#092344] px-2.5 py-1 text-[12px] font-medium text-white"
                      >
                        <DivisionIcon icon={div.icon} size={12} strokeWidth={1.65} className="text-[#FFD21E]" />
                        <span>{div.code}</span>
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    data-cursor-snap
                    onClick={() => {
                      divisions.forEach((d) => onToggleBriefDivision(d.id));
                      onNavigate({ page: 'contact' });
                    }}
                    className="inline-flex min-h-[44px] lg:min-h-[36px] cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
                  >
                    <span>Configure this blueprint</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
