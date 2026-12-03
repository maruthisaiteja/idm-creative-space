import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Check, TrendingUp, X, ArrowUpRight } from 'lucide-react';
import {
  MONTHLY_REPORT_DATA,
  REPORT_TOP_PLAYBOOKS,
  REPORT_CHANNEL_SPLIT,
  REPORT_NEXT_MONTH_SLOTS,
  MEDIA,
  type ReportRange,
} from '../data/idmData';
import { Reveal, ResilientImage, IdmSpark } from './MotionPrimitives';
import { IDM_EASE } from '../data/motionTokens';

interface MonthlyReportProps {
  onBookCall: () => void;
}

const RANGES: ReportRange[] = ['Monthly', 'Quarterly', 'Campaign'];

export function MonthlyReport({ onBookCall }: MonthlyReportProps) {
  const [range, setRange] = useState<ReportRange>('Monthly');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [slots, setSlots] = useState(REPORT_NEXT_MONTH_SLOTS);
  const [allApproved, setAllApproved] = useState(false);
  const [sampleOpen, setSampleOpen] = useState(false);

  const data = MONTHLY_REPORT_DATA[range];
  const activeIdx =
    hoveredIdx !== null && hoveredIdx < data.points.length
      ? hoveredIdx
      : Math.min(data.highlightIndex, data.points.length - 1);

  const width = 620;
  const height = 185;
  const padX = 18;
  const padY = 24;
  const coords = data.points.map((pt, idx) => {
    const x =
      data.points.length === 1
        ? width / 2
        : padX + (idx / (data.points.length - 1)) * (width - padX * 2);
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
  const activePoint = coords[activeIdx];

  const toggleSlot = (id: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === id ? { ...s, approved: !s.approved } : s))
    );
    setAllApproved(false);
  };

  const handleApproveAll = () => {
    setSlots((prev) => prev.map((s) => ({ ...s, approved: true })));
    setAllApproved(true);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1140px] mx-auto px-5 md:px-8">
        {/* Centered Header */}
        <Reveal className="max-w-2xl mx-auto text-center mb-14">
          <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
            <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
            Reporting built for{' '}
            <span className="font-serif-editorial italic font-normal">real ROI</span>
          </h2>
          <p className="mt-4 text-[16px] text-[#526074] leading-relaxed max-w-lg mx-auto">
            Reach, engagement, follower growth, leads, and cost per result—plus your next-month plan, delivered cleanly every month.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setSampleOpen(true)}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full idm-btn-navy text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inspect sample month-end report
            </button>
          </div>
        </Reveal>

        {/* Top Row: Clean Summary Strip + Deep Navy Growth Curve Card (8 cols) + Stacked Metric Cards (4 cols) */}
        <Reveal>
          <div className="mb-4 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white border border-[#092344]/[0.1] shadow-[0_12px_30px_-14px_rgba(9,35,68,0.18)] px-4 py-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#092344] text-[#FFD21E] flex items-center justify-center shrink-0">
                <TrendingUp className="w-3.5 h-3.5" />
              </span>
              <div className="text-left leading-tight">
                <p className="text-[11.5px] font-semibold text-[#092344]">
                  Month-end recap ready{' '}
                  <span className="font-normal text-[#526074] ml-1.5 font-mono-tabular">
                    Sample Benchmark
                  </span>
                </p>
                <p className="text-[11px] text-[#526074] mt-0.5">
                  Reach, leads, CPL &amp; Day-25 approval calendar attached
                </p>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

            {/* LEFT 8 COLS: Deep Navy Growth Curve Card */}
            <div className="lg:col-span-8 rounded-[28px] bg-[#092344] text-white p-6 md:p-8 flex flex-col justify-between shadow-[0_26px_60px_-30px_rgba(9,35,68,0.5)]">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="text-[12.5px] text-white/65">
                    IDM Creative Space · Sample Indian D2C Trajectory
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="text-[36px] md:text-[42px] font-semibold font-mono-tabular tracking-tight leading-none text-white">
                      {data.headlineValue}
                    </span>
                    <span className="font-serif-editorial italic text-[32px] md:text-[38px] font-normal leading-none text-[#FFD21E]">
                      {data.headlineSuffix}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFD21E] text-[#092344] text-[11px] font-semibold font-mono-tabular">
                      {data.deltaBadge}
                    </span>
                  </div>
                </div>

                {/* Monthly | Quarterly | Campaign Segmented Toggle */}
                <div
                  role="tablist"
                  aria-label="Report scope"
                  className="inline-flex items-center p-1 rounded-full bg-white/[0.1] self-start"
                >
                  {RANGES.map((tab) => {
                    const selected = range === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setRange(tab);
                          setHoveredIdx(null);
                        }}
                        className={`px-3 py-1 rounded-full text-[12px] font-medium transition-[background-color,color] duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'bg-white text-[#092344] font-semibold shadow-xs'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Glowing Spline Chart */}
              <div className="mt-6 relative">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="inline-flex items-center gap-2.5 rounded-xl bg-white text-[#092344] px-3 py-2 shadow-lg">
                    <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0">
                      <ResilientImage
                        src={MEDIA.boutique}
                        alt={data.highlightTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[11.5px] font-semibold text-[#092344]">
                        {data.highlightTitle}
                      </p>
                      <p className="text-[10px] font-mono-tabular text-[#526074]">
                        ▶ {data.highlightMeta}
                      </p>
                    </div>
                  </div>
                  <div className="text-right font-mono-tabular text-[12px] text-white/75">
                    {activePoint.label}:{' '}
                    <strong className="text-[#FFD21E]">{activePoint.display}</strong>
                  </div>
                </div>

                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="w-full h-[180px] sm:h-[205px] overflow-visible"
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <defs>
                    <linearGradient id="darkReportArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFD21E" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#FFD21E" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {[0.25, 0.55, 0.85].map((ratio) => (
                    <line
                      key={ratio}
                      x1={padX}
                      x2={width - padX}
                      y1={padY + ratio * (height - padY * 2)}
                      y2={padY + ratio * (height - padY * 2)}
                      stroke="#FFFFFF"
                      strokeOpacity="0.1"
                    />
                  ))}

                  <motion.path
                    key={`dark-area-${range}`}
                    d={areaPath}
                    fill="url(#darkReportArea)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.path
                    key={`dark-line-${range}`}
                    d={linePath}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.25, opacity: 0.6 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.65, ease: IDM_EASE }}
                  />

                  {coords.map((pt, idx) => {
                    const isFocused = idx === activeIdx;
                    const isLast = idx === coords.length - 1;
                    return (
                      <g
                        key={pt.label}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                        className="cursor-pointer"
                      >
                        <circle cx={pt.x} cy={pt.y} r={22} fill="transparent" />
                        {(isFocused || isLast) && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={10}
                            fill="#FFD21E"
                            fillOpacity="0.32"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isFocused ? 4.5 : 3}
                          fill="#092344"
                          stroke={isFocused ? '#FFD21E' : '#FFFFFF'}
                          strokeWidth="2"
                        />
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 flex items-center justify-between px-2 text-[11px] font-mono-tabular text-white/60">
                  {data.points.map((pt, idx) => (
                    <button
                      key={pt.label}
                      type="button"
                      onClick={() => setHoveredIdx(idx)}
                      className={`px-2 py-1 rounded cursor-pointer transition-colors duration-150 ${
                        idx === activeIdx ? 'text-[#FFD21E] font-semibold' : 'hover:text-white'
                      }`}
                    >
                      {pt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLS: Stacked Warm Sun + White Metric Cards */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex-1 rounded-[26px] bg-[#FFF6CF]/80 border border-[#092344]/[0.07] p-6 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-[#092344]">
                    Benchmark reach
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white text-[11px] font-semibold font-mono-tabular text-[#092344]">
                    {data.reachDelta}
                  </span>
                </div>

                <div className="my-3 flex items-end justify-between gap-4">
                  <p className="text-[40px] font-semibold font-mono-tabular tracking-tight leading-none text-[#092344]">
                    {data.reachValue}
                    <span className="font-serif-editorial italic font-normal">{data.reachSuffix}</span>
                  </p>
                  <svg viewBox="0 0 90 32" className="w-24 h-8 shrink-0" aria-hidden="true">
                    <path
                      d="M 4 28 L 22 22 L 42 18 L 64 11 L 86 5"
                      fill="none"
                      stroke="#092344"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="text-[12.5px] text-[#526074]">{data.reachSub}</p>
              </div>

              <div className="flex-1 rounded-[26px] bg-white border border-[#092344]/[0.08] p-6 flex flex-col justify-between shadow-xs">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-[#526074]">
                    Sample cost per lead
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#CFE8DA]/70 text-[11px] font-semibold font-mono-tabular text-[#20593B]">
                    {data.cplDelta}
                  </span>
                </div>

                <div className="my-3 flex items-end justify-between gap-4">
                  <p className="text-[40px] font-semibold font-mono-tabular tracking-tight leading-none text-[#092344]">
                    ₹{data.cplValue}
                    <span className="font-serif-editorial italic font-normal text-[24px]"> /lead</span>
                  </p>
                  <svg viewBox="0 0 44 44" className="w-11 h-11 -rotate-90 shrink-0" aria-hidden="true">
                    <circle cx="22" cy="22" r="17" fill="none" stroke="#092344" strokeOpacity="0.1" strokeWidth="4.5" />
                    <circle
                      cx="22"
                      cy="22"
                      r="17"
                      fill="none"
                      stroke="#092344"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 17}
                      strokeDashoffset={2 * Math.PI * 17 * (1 - 0.74)}
                    />
                  </svg>
                </div>

                <p className="text-[12.5px] text-[#526074]">{data.cplSub}</p>
              </div>
            </div>
          </div>

          {/* Bottom Row: Top Playbooks (7 cols) + India Channel Split (2 cols) + Day-25 Approval Queue (3 cols) */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 rounded-[26px] bg-white border border-[#092344]/[0.08] p-5 md:p-6 flex flex-col justify-between">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-[14px] font-semibold text-[#092344]">Top creative formats</h3>
                <span className="font-serif-editorial italic text-[14px] text-[#526074]">
                  tracked monthly
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {REPORT_TOP_PLAYBOOKS.map((post) => (
                  <div
                    key={post.rank}
                    className="group relative aspect-[4/3.6] rounded-[16px] overflow-hidden bg-[#092344]"
                  >
                    <ResilientImage
                      src={post.image}
                      alt={post.title}
                      outlined
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />
                    <span className="absolute top-2.5 left-2.5 w-6 h-6 rounded-full bg-[#FFD21E] text-[#092344] text-[11px] font-mono-tabular font-semibold flex items-center justify-center shadow-sm">
                      {post.rank}
                    </span>
                    <div className="absolute bottom-2.5 inset-x-3 text-white">
                      <p className="inline-flex items-center gap-1 text-[10.5px] font-mono-tabular font-semibold text-[#FFD21E]">
                        <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                        {post.tag}
                      </p>
                      <p className="text-[12px] font-medium leading-snug line-clamp-2 mt-0.5">
                        {post.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* India Channel Split */}
            <div className="lg:col-span-2 rounded-[26px] bg-[#D3E7F2]/55 border border-[#092344]/[0.07] p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-[13.5px] font-semibold text-[#092344]">India channel mix</h3>

                <div className="mt-3 h-2 w-full rounded-full overflow-hidden flex gap-0.5">
                  {REPORT_CHANNEL_SPLIT.map((row) => (
                    <div
                      key={row.platform}
                      style={{ width: `${row.percent}%`, backgroundColor: row.color }}
                      className="h-full first:rounded-l-full last:rounded-r-full"
                    />
                  ))}
                </div>

                <ul className="mt-4 space-y-2 text-[11.5px]">
                  {REPORT_CHANNEL_SPLIT.map((row) => (
                    <li key={row.platform} className="flex items-center justify-between gap-1">
                      <span className="inline-flex items-center gap-1.5 text-[#092344]/90 truncate">
                        <span
                          style={{ backgroundColor: row.color }}
                          className="w-2 h-2 rounded-full shrink-0"
                        />
                        <span className="truncate">{row.platform}</span>
                      </span>
                      <span className="font-mono-tabular font-semibold text-[#092344]">
                        {row.percent}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-white/90 p-3 text-[11.5px] leading-snug">
                <p className="font-semibold text-[#092344]">Reels + Shorts = 76%</p>
                <p className="font-serif-editorial italic text-[#526074] mt-0.5">
                  short-form leads India growth
                </p>
              </div>
            </div>

            {/* Day-25 Client Approval Queue */}
            <div className="lg:col-span-3 rounded-[26px] bg-[#CFE8DA]/55 border border-[#092344]/[0.07] p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-[13.5px] font-semibold text-[#092344] mb-3">
                  Next-month calendar
                </h3>
                <div className="space-y-2">
                  {slots.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => toggleSlot(slot.id)}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white border border-[#092344]/[0.07] hover:border-[#092344]/25 transition-colors duration-150 text-left cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          slot.approved
                            ? 'bg-[#092344] text-[#FFD21E]'
                            : 'border border-[#092344]/25 text-transparent'
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="text-[12px] font-medium text-[#092344] truncate">
                        {slot.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleApproveAll}
                className={`w-full py-2.5 px-4 rounded-full text-[12px] font-semibold transition-colors duration-150 cursor-pointer active:scale-[0.96] ${
                  allApproved
                    ? 'bg-[#20593B] text-white'
                    : 'bg-[#092344] text-white hover:bg-[#132C68]'
                }`}
              >
                {allApproved ? 'Calendar approved for Day 25 ✓' : 'Approve by Day 25'}
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Sample Month-End Report Modal */}
      <AnimatePresence>
        {sampleOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSampleOpen(false)}
            className="fixed inset-0 z-50 bg-[#092344]/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: IDM_EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="sample-report-title"
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-[#FAF9F5] border border-[#092344]/12 p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#092344]/[0.08]">
                <div>
                  <p className="text-[12px] font-mono-tabular text-[#526074]">
                    Month-End Review · Sample Indian Growth Report
                  </p>
                  <h3
                    id="sample-report-title"
                    className="text-[24px] font-semibold tracking-tight text-[#092344] mt-1"
                  >
                    IDM Creative Space — Sample Month-End Report
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSampleOpen(false)}
                  aria-label="Close sample report"
                  className="w-10 h-10 rounded-full bg-white border border-[#092344]/12 flex items-center justify-center text-[#092344] hover:bg-[#092344] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-[14.5px] text-[#092344]/90 leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-white p-4 border border-[#092344]/[0.07]">
                    <p className="text-[11.5px] text-[#526074]">Monthly reach</p>
                    <p className="text-[22px] font-semibold font-mono-tabular text-[#092344] mt-1">
                      184,000
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-[#092344]/[0.07]">
                    <p className="text-[11.5px] text-[#526074]">Direct ad spend</p>
                    <p className="text-[22px] font-semibold font-mono-tabular text-[#092344] mt-1">
                      ₹15,000
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-[#092344]/[0.07]">
                    <p className="text-[11.5px] text-[#526074]">Cost per lead</p>
                    <p className="text-[22px] font-semibold font-mono-tabular text-[#20593B] mt-1">
                      ₹68 / lead
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-5 border border-[#092344]/[0.07]">
                  <p className="text-[13px] font-semibold text-[#092344] mb-2">
                    1. Reach, engagement &amp; regional insights
                  </p>
                  <p className="text-[#526074]">
                    Telugu + English Reel demos drove higher watch-through and profile visits than static festive posts. Weekday DM replies routed qualified enquiries directly to WhatsApp.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 border border-[#092344]/[0.07]">
                  <p className="text-[13px] font-semibold text-[#092344] mb-2">
                    2. Ad budget &amp; creative optimization
                  </p>
                  <p className="text-[#526074]">
                    Billed ₹15,000 directly by Meta to the client ad account (never marked up). Paused two low-CTR static ads and shifted budget to the top-performing 25-second Reel.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFF6CF]/75 p-5 border border-[#092344]/[0.07]">
                  <p className="text-[13px] font-semibold text-[#092344] mb-2">
                    3. Next month’s plan (ready for Day-25 approval)
                  </p>
                  <p className="text-[#092344]/85">
                    20 scheduled posts including 4 new Reels, WhatsApp product catalog tagging on two hero SKUs, and refreshed regional hooks—two revision rounds included.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#092344]/[0.08] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] text-[#526074]">
                  Clear deliverables and measurable reporting—zero fake promises.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSampleOpen(false);
                    onBookCall();
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full idm-btn-navy text-[13.5px] font-semibold cursor-pointer"
                >
                  <span>Request your free audit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
