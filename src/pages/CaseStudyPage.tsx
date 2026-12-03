import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
import { CASE_STUDIES } from '../data/idmData';
import type { AppRoute } from '../components/Navbar';
import { Reveal, PlatformIcon } from '../components/MotionPrimitives';
import { IDM_EASE } from '../data/motionTokens';
import { PhoneMockup } from '../components/PhoneMockup';

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const cs = CASE_STUDIES.find((c) => c.slug === slug) || CASE_STUDIES[0];
  const otherCases = CASE_STUDIES.filter((c) => c.slug !== cs.slug).slice(0, 2);
  const [hoverIdx, setHoverIdx] = useState<number>(cs.chartPoints.length - 1);

  const width = 560;
  const height = 160;
  const padX = 18;
  const padY = 20;
  const coords = cs.chartPoints.map((pt, idx) => {
    const x =
      padX + (idx / Math.max(1, cs.chartPoints.length - 1)) * (width - padX * 2);
    const y = height - padY - (pt.value / 100) * (height - padY * 2);
    return { x, y, ...pt };
  });

  const linePath = coords
    .map((c, i) => {
      if (i === 0) return `M ${c.x} ${c.y}`;
      const prev = coords[i - 1];
      const cx = (prev.x + c.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${c.y}, ${c.x} ${c.y}`;
    })
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height} L ${coords[0].x} ${height} Z`;
  const activePoint = coords[Math.min(hoverIdx, coords.length - 1)];

  return (
    <div className="pt-10 md:pt-16 pb-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'results' })}
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#526074] hover:text-[#092344] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all playbooks</span>
        </button>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#526074]">
              <PlatformIcon platform={cs.platform} className="w-4 h-4 text-[#092344]" />
              <span>{cs.platform} · {cs.industry}</span>
            </p>
            <h1 className="mt-3 text-[36px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
              {cs.headline}
            </h1>
            <p className="mt-4 text-[17px] text-[#526074] leading-relaxed max-w-2xl">
              {cs.subheadline}
            </p>

            {/* Metadata Grid */}
            <dl className="mt-8 pt-6 border-t border-[#092344]/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-5 text-[14px]">
              <div>
                <dt className="text-[#526074]">Platform</dt>
                <dd className="mt-1 font-semibold text-[#092344]">{cs.platformDetail}</dd>
              </div>
              <div>
                <dt className="text-[#526074]">Recommended Plan</dt>
                <dd className="mt-1 font-semibold text-[#092344]">{cs.recommendedPlan}</dd>
              </div>
              <div>
                <dt className="text-[#526074]">Deliverables</dt>
                <dd className="mt-1 font-semibold text-[#092344]">{cs.services}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact', selectedPlan: 'Growth' })}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full idm-btn-navy text-[14.5px] font-semibold cursor-pointer"
            >
              <span>Adapt this playbook for my brand</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 flex justify-center">
            <PhoneMockup
              handle={cs.handle}
              platform={cs.platform}
              feedTab={cs.platform === 'Instagram Reels' ? 'Reels' : cs.platform}
              image={cs.image}
              caption={cs.heroCaption}
              viewsBadge={cs.heroViews}
              likes="18.4K"
              comments="612"
              shares="2.9K"
              saves="4.1K"
            />
          </Reveal>
        </div>

        {/* 3 KPI Strip */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {cs.kpis.map((kpi, idx) => (
            <Reveal key={kpi.label} delay={idx * 0.06}>
              <div
                style={{ backgroundColor: idx === 0 ? `${cs.tint}70` : '#FFFFFF' }}
                className="h-full rounded-[28px] border border-[#092344]/[0.08] p-7"
              >
                <p className="text-[13px] font-semibold text-[#526074]">{kpi.label}</p>
                <p className="mt-3 text-[40px] font-semibold font-mono-tabular tracking-tight leading-none text-[#092344]">
                  {kpi.value}
                </p>
                <p className="mt-3 text-[14.5px] font-medium text-[#092344]">{kpi.detail}</p>
                <p className="mt-1 text-[13px] text-[#526074]">{kpi.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3-Stage Playbook Narrative */}
        <div className="mt-16 divide-y divide-[#092344]/[0.08] border-y border-[#092344]/[0.08]">
          {[
            { num: '01', title: 'Starting gap', sub: 'what holds feeds back', body: cs.challenge },
            { num: '02', title: 'IDM execution', sub: 'monthly workflow', body: cs.playbook },
            { num: '03', title: 'Measurable tracking', sub: 'month-end review', body: cs.results },
          ].map((sec) => (
            <div key={sec.num} className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-4">
                <span className="text-[12px] font-mono-tabular text-[#526074]">{sec.num}</span>
                <h2 className="mt-1 text-[24px] font-semibold tracking-tight text-[#092344]">
                  {sec.title}
                </h2>
                <p className="text-[13.5px] text-[#526074]">{sec.sub}</p>
              </div>
              <p className="md:col-span-8 text-[16px] text-[#092344]/85 leading-relaxed max-w-prose">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        {/* Sample Creative Concepts + Sprint Curve */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-[28px] bg-white border border-[#092344]/[0.08] p-7">
              <h2 className="text-[22px] font-semibold tracking-tight text-[#092344]">
                Sample creative pillars
              </h2>
              <p className="mt-1.5 text-[14px] text-[#526074]">
                Three repeatable post formats included in this vertical’s monthly calendar.
              </p>

              <ol className="mt-6 space-y-3.5">
                {cs.topPosts.map((post) => (
                  <li
                    key={post.rank}
                    className="rounded-2xl bg-[#F7F5EF] border border-[#092344]/[0.07] p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[#092344] text-[#FFD21E] flex items-center justify-center text-[12px] font-mono-tabular font-semibold shrink-0">
                        {post.rank}
                      </span>
                      <span className="text-[14px] font-medium text-[#092344] truncate">
                        {post.title}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12px] font-mono-tabular text-[#526074] shrink-0">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                      {post.metric}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-[28px] bg-white border border-[#092344]/[0.08] p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h2 className="text-[22px] font-semibold tracking-tight text-[#092344]">
                      90-day sprint progression
                    </h2>
                    <p className="mt-1 text-[14px] text-[#526074]">{cs.chartSubtitle}</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-[11.5px] text-[#526074]">{activePoint.label}</span>
                    <span className="text-[24px] font-semibold font-mono-tabular text-[#092344]">
                      {activePoint.display}
                    </span>
                  </div>
                </div>

                <svg viewBox={`0 0 ${width} ${height}`} className="mt-6 w-full h-[180px] overflow-visible">
                  <defs>
                    <linearGradient id="csArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFD21E" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#FFD21E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={areaPath} fill="url(#csArea)" />
                  <motion.path
                    d={linePath}
                    fill="none"
                    stroke="#092344"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: IDM_EASE }}
                  />
                  {coords.map((pt, idx) => (
                    <g
                      key={pt.label}
                      onMouseEnter={() => setHoverIdx(idx)}
                      onClick={() => setHoverIdx(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={pt.x} cy={pt.y} r={20} fill="transparent" />
                      {idx === hoverIdx && (
                        <circle cx={pt.x} cy={pt.y} r={9} fill="#FFD21E" fillOpacity="0.6" />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={idx === hoverIdx ? 4.5 : 3}
                        fill={idx === hoverIdx ? '#092344' : '#526074'}
                      />
                    </g>
                  ))}
                </svg>

                <div className="mt-2 flex items-center justify-between px-2 text-[11.5px] font-mono-tabular text-[#526074]">
                  {cs.chartPoints.map((pt, idx) => (
                    <button
                      key={pt.label}
                      type="button"
                      onClick={() => setHoverIdx(idx)}
                      className={`px-2 py-1 cursor-pointer ${
                        idx === hoverIdx ? 'text-[#092344] font-semibold' : ''
                      }`}
                    >
                      {pt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Playbook Note */}
        <Reveal className="mt-10">
          <blockquote className="rounded-[32px] bg-[#092344] text-white p-8 md:p-12">
            <p className="text-[22px] md:text-[30px] font-serif-editorial italic leading-snug text-white">
              {cs.quote}
            </p>
            <footer className="mt-6 text-[14px] text-white/75">
              <strong className="text-[#FFD21E] font-semibold">{cs.quoteAuthor}</strong> · {cs.quoteRole}
            </footer>
          </blockquote>
        </Reveal>

        {/* Next Playbooks */}
        <div className="mt-16">
          <h3 className="text-[20px] font-semibold text-[#092344] mb-5">More sample playbooks</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherCases.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigate({ page: 'case-study', slug: other.slug })}
                className="text-left rounded-[26px] bg-white border border-[#092344]/[0.08] p-6 hover:border-[#092344]/25 active:scale-[0.98] transition-[border-color,transform] duration-150 flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <p className="text-[12.5px] text-[#526074]">
                    {other.platform} · {other.brand}
                  </p>
                  <p className="mt-1 text-[18px] font-semibold text-[#092344]">
                    {other.headline}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#092344] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
