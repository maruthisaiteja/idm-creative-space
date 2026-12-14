import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PILLARS } from '../data/catalogueData';
import type { AppRoute } from '../components/Navbar';
import { ArchitecturalKicker, TextRollLabel } from '../components/craft/CraftPrimitives';
import studioTeamImg from '../assets/images/idm_strategist_studio.jpg';

interface AboutPageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-24 px-5 md:px-10 idm-hero-backdrop">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-[#092344]/10">
          <div className="lg:col-span-7">
            <ArchitecturalKicker index="Studio" label="Strategy · Craft · Automation" className="mb-3" />
            <h1
              className="font-display font-medium text-[#092344] tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.85rem)' }}
            >
              Beyond Marketing.{' '}
              <span className="font-editorial italic font-normal">Building Businesses</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[16.5px] text-[#526074] leading-relaxed">
              At IDM Creative Space, we bring strategy, creative production, marketing, and modern automation together so growing companies don&apos;t fragment their brand across disconnected vendors.
            </p>
            <p className="mt-4 max-w-2xl text-[15.5px] text-[#526074] leading-relaxed">
              From initial positioning and studio content to AI search readiness, e-commerce engineering, and WhatsApp CRM pipelines, every engagement is scoped clearly around measurable business progress.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'services' })}
                className="idm-corner-cta inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-3 text-[14px] font-medium"
              >
                <TextRollLabel>Explore 16 divisions</TextRollLabel>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                data-cursor-snap
                onClick={() => onNavigate({ page: 'contact' })}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full idm-btn-secondary px-6 py-3 text-[14px] font-medium"
              >
                <span>Book discovery call</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] idm-card-surface p-3">
              <div className="overflow-hidden rounded-[12px] outline outline-1 -outline-offset-1 outline-black/10 aspect-[4/3]">
                <img
                  src={studioTeamImg}
                  alt="IDM Creative Space strategy and production studio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => (
            <div key={pillar.id} className="rounded-[24px] idm-card-surface p-6">
              <span className="font-mono-tabular text-[12px] text-[#526074]">
                Pillar 0{idx + 1}
              </span>
              <h2 className="mt-2 font-display text-xl font-medium text-[#092344]">
                {pillar.label}
              </h2>
              <p className="mt-2.5 text-[14px] text-[#526074] leading-relaxed">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[24px] idm-navy-panel p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
              Built on clean commercial governance
            </h2>
            <p className="mt-3 text-[15px] text-white/78 leading-relaxed">
              Every engagement defines exact scope, milestones, specialist delivery, and client ownership upfront—keeping advertising budgets and external platform fees completely transparent.
            </p>
          </div>
          <ul className="lg:col-span-5 space-y-3 text-[14px] text-white/90">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} strokeWidth={1.65} className="mt-0.5 shrink-0 text-[#FFD21E]" />
              <span>Dedicated specialists &amp; verified fulfillment partners</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} strokeWidth={1.65} className="mt-0.5 shrink-0 text-[#FFD21E]" />
              <span>Direct client ownership of ad accounts &amp; software seats</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={16} strokeWidth={1.65} className="mt-0.5 shrink-0 text-[#FFD21E]" />
              <span>Clear separation of studio fees and external media spend</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
