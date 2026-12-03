import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Check } from 'lucide-react';
import {
  HOOK_TEST_VARIANTS,
  REGIONAL_LANG_TABS,
  MEDIA,
  type RegionalLangKey,
} from '../data/idmData';
import { Reveal, ResilientImage, IdmSpark } from './MotionPrimitives';
import { IDM_EASE, IDM_SPRING } from '../data/motionTokens';

interface ServicesBentoProps {
  onBookCall: () => void;
}

const QUEUE_ITEMS = [
  { id: 'q1', time: 'Day 25', title: 'Monthly calendar sign-off', done: true },
  { id: 'q2', time: '2 rounds', title: 'Revisions per piece included', done: true },
  { id: 'q3', time: 'Weekdays', title: 'Comments & DM replies', done: true },
];

const HOOK_THUMBS = [MEDIA.skincare, MEDIA.coffee, MEDIA.boutique];

export function ServicesBento({ onBookCall }: ServicesBentoProps) {
  const [activeHookId, setActiveHookId] = useState(HOOK_TEST_VARIANTS[0].id);
  const [activeLang, setActiveLang] = useState<RegionalLangKey>('English');
  const [queue, setQueue] = useState(QUEUE_ITEMS);
  const [fanHovered, setFanHovered] = useState(false);

  const toggleQueueItem = (id: string) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <section id="services" className="py-16 md:py-24 scroll-mt-20">
      <div className="max-w-[1120px] mx-auto px-5 md:px-8">
        {/* Centered Header */}
        <Reveal className="max-w-2xl mx-auto text-center mb-14">
          <h2 className="relative inline-block text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
            <IdmSpark className="w-4 h-4 -mt-6 mr-1" />
            Everything your brand needs,
            <br />
            <span className="font-serif-editorial italic font-normal">under one roof</span>
          </h2>
          <p className="mt-4 text-[16px] text-[#526074] leading-relaxed max-w-lg mx-auto">
            Social media management, Reels, branded graphics, paid campaigns, micro-influencer outreach, and reporting in one monthly plan.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={onBookCall}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full idm-btn-navy text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discuss your plan
            </button>
          </div>
        </Reveal>

        {/* Top Row: 2 Equal-Width Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {/* Card 1: Reels, Shorts & Branded Graphics */}
          <Reveal>
            <div
              onMouseEnter={() => setFanHovered(true)}
              onMouseLeave={() => setFanHovered(false)}
              className="h-full rounded-[30px] bg-[#FFF6CF]/65 border border-[#092344]/[0.07] p-7 md:p-8 flex flex-col justify-between gap-8 overflow-hidden"
            >
              {/* 3 Fanned Overlapping Vertical Reels */}
              <div className="relative pt-4 pb-3 flex items-center justify-center min-h-[210px]">
                {/* Left Card */}
                <motion.div
                  animate={{
                    rotate: fanHovered ? -11 : -7,
                    x: fanHovered ? -12 : 0,
                    y: fanHovered ? 4 : 8,
                  }}
                  transition={IDM_SPRING}
                  className="relative z-10 w-[108px] sm:w-[122px] aspect-[3/4.3] rounded-[18px] overflow-hidden border-[3px] border-[#092344] shadow-lg -mr-5 bg-[#092344]"
                >
                  <ResilientImage
                    src={MEDIA.founder}
                    alt="B2B founder short video"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#092344] text-[10px] font-mono-tabular font-semibold">
                    <Play className="w-2 h-2 fill-current ml-0.5" />
                    Reels
                  </span>
                </motion.div>

                {/* Center Elevated Card */}
                <motion.div
                  animate={{
                    y: fanHovered ? -10 : -4,
                    scale: fanHovered ? 1.04 : 1,
                  }}
                  transition={IDM_SPRING}
                  className="relative z-20 w-[114px] sm:w-[128px] aspect-[3/4.3] rounded-[18px] overflow-hidden border-[3px] border-[#092344] shadow-xl bg-[#092344]"
                >
                  <ResilientImage
                    src={MEDIA.boutique}
                    alt="Indian handloom D2C Reel"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#FFD21E] text-[#092344] text-[10px] font-semibold">
                    Shorts
                  </span>
                </motion.div>

                {/* Right Card */}
                <motion.div
                  animate={{
                    rotate: fanHovered ? 11 : 7,
                    x: fanHovered ? 12 : 0,
                    y: fanHovered ? 4 : 8,
                  }}
                  transition={IDM_SPRING}
                  className="relative z-10 w-[108px] sm:w-[122px] aspect-[3/4.3] rounded-[18px] overflow-hidden border-[3px] border-[#092344] shadow-lg -ml-5 bg-[#092344]"
                >
                  <ResilientImage
                    src={MEDIA.coffee}
                    alt="Indian cafe video reel"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#092344] text-[10px] font-mono-tabular font-semibold">
                    <Play className="w-2 h-2 fill-current ml-0.5" />
                    Custom
                  </span>
                </motion.div>

                {/* Floating Volume Callout */}
                <div className="absolute bottom-1 right-4 sm:right-10 z-30 rounded-full bg-[#092344] text-white shadow-md px-3.5 py-1.5 text-[11.5px] font-semibold">
                  12–30 posts · up to 8 Reels/mo
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 text-[21px] font-semibold tracking-tight text-[#092344]">
                  <IdmSpark className="w-3.5 h-3.5" />
                  <span>Reels, Shorts &amp; branded graphics</span>
                </h3>
                <p className="mt-1.5 text-[14px] text-[#526074] leading-relaxed">
                  Short-form video drives Indian social discovery—built into Growth (4 Reels) and Premium (8 videos), alongside templates or custom carousels.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[12.5px] font-medium text-[#526074]">
                  <span>Instagram Reels</span>
                  <span aria-hidden="true">·</span>
                  <span>YouTube Shorts</span>
                  <span aria-hidden="true">·</span>
                  <span>Custom + motion</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Regional Hooks & Micro-Influencer Outreach (With Live Language Switcher!) */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-[30px] bg-[#CFE8DA]/45 border border-[#092344]/[0.07] p-7 md:p-8 flex flex-col justify-between gap-8 overflow-hidden">
              <div className="relative pt-2 pb-5 flex items-center justify-center min-h-[210px]">
                {/* Concentric: Outer 24px - p-4 (16px) -> inner rounded-lg (8px) or outer 28px - p-4 -> inner 12px */}
                <motion.div
                  whileHover={{ rotate: 0, y: -4 }}
                  transition={IDM_SPRING}
                  className="w-full max-w-[410px] rounded-[24px] bg-white border border-[#092344]/[0.08] p-4 shadow-[0_18px_40px_-24px_rgba(9,35,68,0.18)] -rotate-[1deg]"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11.5px] font-semibold text-[#092344]">
                      Regional hook lab
                    </span>
                    <div
                      role="tablist"
                      aria-label="Preview hook language"
                      className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#F7F5EF] border border-[#092344]/[0.06]"
                    >
                      {REGIONAL_LANG_TABS.map((lang) => {
                        const selected = activeLang === lang.key;
                        return (
                          <button
                            key={lang.key}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveLang(lang.key)}
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold transition-colors duration-150 cursor-pointer ${
                              selected
                                ? 'bg-[#092344] text-[#FFD21E]'
                                : 'text-[#526074] hover:text-[#092344]'
                            }`}
                          >
                            {lang.native}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5" role="radiogroup" aria-label="Regional hook examples">
                    {HOOK_TEST_VARIANTS.map((variant, i) => {
                      const selected = variant.id === activeHookId;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setActiveHookId(variant.id)}
                          className={`w-full flex items-center gap-2.5 p-2 rounded-[10px] border transition-[background-color,border-color] duration-150 text-left cursor-pointer ${
                            selected
                              ? 'bg-[#FFF6CF]/55 border-[#092344]/20'
                              : 'bg-white border-transparent hover:bg-[#F7F5EF]'
                          }`}
                        >
                          <div className="w-7 h-9 rounded-md overflow-hidden shrink-0 bg-[#092344]">
                            <ResilientImage
                              src={HOOK_THUMBS[i]}
                              alt={`Hook concept ${i + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <AnimatePresence initial={false} mode="wait">
                              <motion.p
                                key={`${variant.id}-${activeLang}`}
                                initial={{ opacity: 0, y: 4, filter: 'blur(2px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
                                transition={{ duration: 0.18, ease: IDM_EASE }}
                                className="text-[11.5px] font-medium text-[#092344] truncate"
                              >
                                {variant.hooksByLang[activeLang]}
                              </motion.p>
                            </AnimatePresence>
                            <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#092344]/[0.07] overflow-hidden">
                              <motion.div
                                initial={false}
                                animate={{ width: `${variant.barWidth}%` }}
                                transition={{ duration: 0.42, ease: IDM_EASE }}
                                className={`h-full rounded-full ${
                                  variant.isWinner ? 'bg-[#092344]' : 'bg-[#092344]/25'
                                }`}
                              />
                            </div>
                          </div>
                          <div className="text-right shrink-0 pl-1">
                            <span className="block text-[11.5px] font-semibold font-mono-tabular text-[#092344]">
                              {variant.focusMetric}
                            </span>
                            <span
                              className={`block text-[9.5px] font-medium ${
                                variant.isWinner ? 'text-[#20593B]' : 'text-[#526074]'
                              }`}
                            >
                              {variant.tag}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Overlapping Creator Roster Callout */}
                <div className="absolute -bottom-1 right-2 sm:right-6 z-20 rounded-full bg-white border border-[#092344]/[0.1] shadow-md px-3 py-1.5 flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {[MEDIA.skincare, MEDIA.boutique, MEDIA.founder].map((src, idx) => (
                      <div
                        key={idx}
                        className="w-5 h-5 rounded-full overflow-hidden ring-2 ring-white"
                      >
                        <ResilientImage
                          src={src}
                          alt="Regional creator collab"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#092344] whitespace-nowrap">
                    Micro &amp; nano-creators
                  </span>
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 text-[21px] font-semibold tracking-tight text-[#092344]">
                  <IdmSpark className="w-3.5 h-3.5" />
                  <span>Regional hooks &amp; creator outreach</span>
                </h3>
                <p className="mt-1.5 text-[14px] text-[#526074] leading-relaxed">
                  Telugu, Hindi, Tamil and English content on request—plus micro- and nano-influencer coordination that outperforms pricey celebrity shoutouts.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[12.5px] font-medium text-[#526074]">
                  <span>తెలుగు · हिन्दी · தமிழ்</span>
                  <span aria-hidden="true">·</span>
                  <span>Micro-influencers</span>
                  <span aria-hidden="true">·</span>
                  <span>Local edge</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Row: 3 Crisp Cards with Concentric Inner Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 3: Social media management (Outer 28px, p-3=12px -> Inner 16px) */}
          <Reveal delay={0.04}>
            <div className="h-full rounded-[28px] bg-white border border-[#092344]/[0.08] p-3 flex flex-col justify-between gap-5">
              <div className="rounded-[16px] bg-[#DCD6F4]/40 p-4 border border-[#092344]/[0.05]">
                <div className="flex items-center justify-between text-[11.5px] mb-3 px-1">
                  <span className="font-semibold text-[#092344]">Monthly cadence</span>
                  <span className="text-[#526074] font-mono-tabular">
                    {queue.filter((q) => q.done).length}/{queue.length} active
                  </span>
                </div>
                <div className="space-y-2">
                  {queue.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleQueueItem(item.id)}
                      className="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-white border border-[#092344]/[0.06] hover:border-[#092344]/20 transition-colors duration-150 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[10.5px] font-mono-tabular font-semibold text-[#132C68] shrink-0">
                          {item.time}
                        </span>
                        <span
                          className={`text-[12px] truncate ${
                            item.done ? 'text-[#092344] font-medium' : 'text-[#526074] line-through'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          item.done
                            ? 'bg-[#092344] text-[#FFD21E]'
                            : 'border border-[#092344]/25 text-transparent'
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-3 pb-3">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#092344]">
                  Social media management
                </h3>
                <p className="mt-1 text-[13.5px] text-[#526074] leading-relaxed">
                  Content calendars approved by Day 25, two revision rounds, captions, hashtags, and weekday DM replies.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 4: Paid ad campaigns */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-[28px] bg-white border border-[#092344]/[0.08] p-3 flex flex-col justify-between gap-5">
              <div className="rounded-[16px] bg-[#D3E7F2]/45 p-4 border border-[#092344]/[0.05] flex flex-col justify-between min-h-[168px]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11.5px] font-medium text-[#526074]">
                    Direct platform budgets
                  </span>
                  <span className="text-[15px] font-semibold font-mono-tabular text-[#092344]">
                    ₹5K–₹1L+ <span className="text-[11px] text-[#20593B]">▲</span>
                  </span>
                </div>
                <svg
                  viewBox="0 0 220 84"
                  className="w-full h-[90px] overflow-visible mt-2"
                  aria-label="Paid campaign optimization curve"
                >
                  <defs>
                    <linearGradient id="paidRoasGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#092344" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#092344" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 4 74 L 38 66 L 72 60 L 106 48 L 140 44 L 176 26 L 214 14 L 214 82 L 4 82 Z"
                    fill="url(#paidRoasGrad)"
                  />
                  <motion.path
                    d="M 4 74 C 34 66, 56 64, 82 54 C 110 44, 134 46, 162 32 C 186 20, 200 18, 214 14"
                    fill="none"
                    stroke="#092344"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.15, ease: IDM_EASE }}
                  />
                  <circle cx="214" cy="14" r="4" fill="#FFD21E" stroke="#092344" strokeWidth="1.8" />
                </svg>
              </div>

              <div className="px-3 pb-3">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#092344]">
                  Paid ad campaigns
                </h3>
                <p className="mt-1 text-[13.5px] text-[#526074] leading-relaxed">
                  Meta, Instagram, YouTube &amp; LinkedIn ads paired with organic posting—ad spend paid directly to the platform.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 5: Social commerce & analytics */}
          <Reveal delay={0.16}>
            <div className="h-full rounded-[28px] bg-white border border-[#092344]/[0.08] p-3 flex flex-col justify-between gap-5">
              <div className="rounded-[16px] bg-[#E8EFE2]/70 p-4 border border-[#092344]/[0.05] flex items-center gap-4 min-h-[168px]">
                <div className="relative w-20 h-20 shrink-0">
                  <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="36"
                      cy="36"
                      r="29"
                      fill="none"
                      stroke="#092344"
                      strokeOpacity="0.1"
                      strokeWidth="5.5"
                    />
                    <motion.circle
                      cx="36"
                      cy="36"
                      r="29"
                      fill="none"
                      stroke="#092344"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 29}
                      initial={{ strokeDashoffset: 2 * Math.PI * 29 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 29 * (1 - 0.78) }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.15, ease: IDM_EASE }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[20px] font-semibold font-mono-tabular leading-none text-[#092344]">
                      100%
                    </span>
                    <span className="text-[8.5px] font-medium text-[#526074] mt-0.5">transparent</span>
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="font-serif-editorial italic text-[16px] text-[#092344] mb-1.5">
                    Included &amp; add-ons
                  </p>
                  <ul className="space-y-1.5 text-[12px] text-[#092344]/85">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#20593B] shrink-0" />
                      <span className="truncate">WhatsApp &amp; IG shops</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#20593B] shrink-0" />
                      <span className="truncate">Competitor benchmark</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-[#20593B] shrink-0" />
                      <span className="truncate">Month-end ROI plan</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="px-3 pb-3">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#092344]">
                  Social commerce &amp; strategy
                </h3>
                <p className="mt-1 text-[13.5px] text-[#526074] leading-relaxed">
                  Product tagging, WhatsApp catalogs, onboarding audits, and clear month-end reporting you’ll read.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
