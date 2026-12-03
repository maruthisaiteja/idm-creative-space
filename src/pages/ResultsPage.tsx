import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import {
  CASE_STUDIES,
  MORE_PLAYBOOKS,
  INDIA_GROWTH_DRIVERS,
  type PlatformKey,
} from '../data/idmData';
import type { AppRoute } from '../components/Navbar';
import { Reveal, PlatformIcon } from '../components/MotionPrimitives';
import { PhoneMockup } from '../components/PhoneMockup';

interface ResultsPageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const FILTERS: ('All' | PlatformKey)[] = [
  'All',
  'Instagram Reels',
  'YouTube Shorts',
  'Facebook',
  'LinkedIn',
  'X',
];

export function ResultsPage({ onNavigate }: ResultsPageProps) {
  const [filter, setFilter] = useState<'All' | PlatformKey>('All');

  const leadCase = CASE_STUDIES[0];
  const secondaryCases = CASE_STUDIES.slice(1);
  const filteredWins =
    filter === 'All' ? MORE_PLAYBOOKS : MORE_PLAYBOOKS.filter((w) => w.platform === filter);

  return (
    <div className="pt-12 md:pt-18 pb-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Header */}
        <Reveal className="max-w-3xl">
          <p className="text-[13px] font-semibold text-[#132C68]">
            4 Sample Playbooks · Indian Vertical Blueprints
          </p>
          <h1 className="mt-3 text-[40px] md:text-[58px] font-semibold tracking-[-0.03em] leading-[1.04] text-[#092344]">
            Indian growth playbooks,{' '}
            <span className="font-serif-editorial italic font-normal">format by format</span>
          </h1>
          <p className="mt-4 text-[17px] text-[#526074] leading-relaxed max-w-2xl">
            Illustrative sample campaign structures across D2C skincare, handloom social commerce, local F&amp;B, and B2B LinkedIn—built around IDM Creative Space’s monthly deliverables.
          </p>
        </Reveal>

        {/* 3 Deliverable Metric Strip */}
        <Reveal delay={0.08} className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-[24px] bg-[#CFE8DA]/60 border border-[#092344]/[0.07] p-6">
            <p className="text-[36px] font-semibold font-mono-tabular leading-none text-[#092344]">
              {INDIA_GROWTH_DRIVERS[0].prefix}
              {INDIA_GROWTH_DRIVERS[0].value} posts
            </p>
            <p className="mt-2 text-[14px] text-[#092344]/80">monthly content volume across tiers</p>
          </div>
          <div className="rounded-[24px] bg-[#FFF6CF]/85 border border-[#092344]/[0.07] p-6">
            <p className="text-[36px] font-semibold font-mono-tabular leading-none text-[#092344]">
              4–8 Reels
            </p>
            <p className="mt-2 text-[14px] text-[#092344]/80">short-form video in Growth &amp; Premium</p>
          </div>
          <div className="rounded-[24px] bg-[#D3E7F2]/60 border border-[#092344]/[0.07] p-6">
            <p className="text-[36px] font-semibold font-mono-tabular leading-none text-[#092344]">
              4+ langs
            </p>
            <p className="mt-2 text-[14px] text-[#092344]/80">Telugu, Hindi, Tamil &amp; English hooks</p>
          </div>
        </Reveal>

        {/* Featured Sample Playbook */}
        <Reveal delay={0.12} className="mt-12">
          <div className="rounded-[36px] bg-white border border-[#092344]/[0.08] p-7 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <PhoneMockup
                handle={leadCase.handle}
                platform={leadCase.platform}
                feedTab="Reels"
                image={leadCase.image}
                caption={leadCase.heroCaption}
                viewsBadge={leadCase.heroViews}
                likes="24.8K"
                comments="842"
                shares="4.2K"
                saves="6.1K"
                onInspect={() => onNavigate({ page: 'case-study', slug: leadCase.slug })}
              />
            </div>

            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#526074]">
                <PlatformIcon platform={leadCase.platform} className="w-3.5 h-3.5 text-[#092344]" />
                <span>Sample Playbook · {leadCase.brand} · {leadCase.platform}</span>
              </p>
              <h2 className="mt-3 text-[30px] md:text-[40px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#092344]">
                From sporadic posts to{' '}
                <span className="font-serif-editorial italic font-normal">20 monthly assets</span>
              </h2>
              <p className="mt-4 text-[16px] text-[#526074] leading-relaxed">
                {leadCase.summaryBlurb}
              </p>

              <div className="mt-7 p-5 rounded-2xl bg-[#F7F5EF] border border-[#092344]/[0.07] flex flex-wrap items-center gap-6">
                <div>
                  <span className="block text-[12px] text-[#526074]">Before</span>
                  <span className="text-[24px] font-semibold font-mono-tabular text-[#526074]">
                    {leadCase.beforeMetric}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-[#526074]" />
                <div>
                  <span className="block text-[12px] text-[#20593B] font-semibold">
                    {leadCase.afterLabel}
                  </span>
                  <span className="text-[28px] font-semibold font-mono-tabular text-[#092344]">
                    {leadCase.afterMetric}
                  </span>
                </div>
                <div className="sm:ml-auto flex items-center gap-5 text-[13px]">
                  <div>
                    <span className="block font-semibold font-mono-tabular text-[#092344]">4 Reels</span>
                    <span className="text-[#526074]">Monthly</span>
                  </div>
                  <div>
                    <span className="block font-semibold font-mono-tabular text-[#092344]">Day 25</span>
                    <span className="text-[#526074]">Approval</span>
                  </div>
                  <div>
                    <span className="block font-semibold font-mono-tabular text-[#20593B]">₹24,999</span>
                    <span className="text-[#526074]">Growth Plan</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'case-study', slug: leadCase.slug })}
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full idm-btn-navy text-[14.5px] font-semibold cursor-pointer"
              >
                <span>Open full playbook</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Secondary Deep-Dive Sample Playbooks */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryCases.map((cs, idx) => (
            <Reveal key={cs.slug} delay={idx * 0.08}>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'case-study', slug: cs.slug })}
                style={{ backgroundColor: `${cs.tint}75` }}
                className="w-full h-full text-left rounded-[32px] border border-[#092344]/[0.08] p-7 flex flex-col justify-between gap-6 cursor-pointer group hover:border-[#092344]/25 active:scale-[0.99] transition-[border-color,transform] duration-150"
              >
                <div>
                  <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#092344]/75">
                    <PlatformIcon platform={cs.platform} className="w-3.5 h-3.5 text-[#092344]" />
                    <span>{cs.brand} · {cs.platform}</span>
                  </p>
                  <p className="mt-5 text-[34px] font-semibold font-mono-tabular tracking-tight leading-none text-[#092344]">
                    {cs.summaryMetric}
                  </p>
                  <p className="mt-2 text-[17px] font-semibold tracking-tight text-[#092344]">
                    {cs.summaryMetricLabel}
                  </p>
                  <p className="mt-2 text-[14px] text-[#092344]/80 leading-relaxed">
                    {cs.summaryBlurb}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#092344] group-hover:translate-x-0.5 transition-transform">
                  <span>Inspect playbook</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Playbooks by Platform Filter */}
        <section className="mt-20">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-[28px] md:text-[38px] font-semibold tracking-[-0.03em] text-[#092344]">
                Formats by{' '}
                <span className="font-serif-editorial italic font-normal">Indian platform</span>
              </h2>
              <p className="mt-2 text-[15px] text-[#526074] max-w-xl">
                Filter across Instagram Reels, YouTube Shorts, Facebook, LinkedIn, and X to see how each package fits your business.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter playbooks by platform"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#092344]/[0.1] self-start"
            >
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#092344] text-[#FFD21E] font-semibold'
                        : 'text-[#526074] hover:text-[#092344]'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredWins.map((win) => (
              <button
                key={win.id}
                type="button"
                onClick={() =>
                  win.caseSlug
                    ? onNavigate({ page: 'case-study', slug: win.caseSlug })
                    : onNavigate({ page: 'contact' })
                }
                className="text-left rounded-[26px] bg-white border border-[#092344]/[0.08] p-6 flex flex-col justify-between gap-6 hover:border-[#092344]/25 active:scale-[0.98] transition-[border-color,transform] duration-150 cursor-pointer group"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#526074]">
                    <PlatformIcon platform={win.platform} className="w-3.5 h-3.5 text-[#092344]" />
                    <span>{win.platform} · {win.sector}</span>
                  </p>
                  <h3 className="mt-3 text-[17.5px] font-semibold tracking-tight text-[#092344] leading-snug">
                    {win.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-[#092344]/[0.07] flex items-end justify-between w-full">
                  <div>
                    <p className="text-[28px] font-semibold font-mono-tabular leading-none text-[#092344]">
                      {win.metric}
                    </p>
                    <p className="mt-1 text-[13px] text-[#526074]">{win.metricLabel}</p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#F7F5EF] group-hover:bg-[#092344] group-hover:text-[#FFD21E] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
