import React, { useState, useMemo } from 'react';
import { Search, Plus, Check, Layers, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PILLARS,
  SERVICE_DIVISIONS,
  type PillarId,
  type ServiceDivision,
} from '../data/catalogueData';
import { DivisionIcon } from '../components/MotionSystem';
import type { AppRoute } from '../components/Navbar';

interface ServicesPageProps {
  onInspectScope: (division: ServiceDivision) => void;
  selectedBriefDivisions: string[];
  onToggleBriefDivision: (id: string) => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onInspectScope,
  selectedBriefDivisions,
  onToggleBriefDivision,
  onNavigate,
}) => {
  const [pillarFilter, setPillarFilter] = useState<PillarId | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_DIVISIONS.filter((div) => {
      if (pillarFilter !== 'all' && div.pillar !== pillarFilter) return false;
      if (!q) return true;
      return (
        div.title.toLowerCase().includes(q) ||
        div.tagline.toLowerCase().includes(q) ||
        div.scopeItems.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [pillarFilter, query]);

  return (
    <div className="pt-28 pb-24 px-5 md:px-10 idm-hero-backdrop">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#092344]/10">
          <div className="max-w-2xl">
            <h1
              className="font-display font-semibold text-[#092344] tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)' }}
            >
              Complete{' '}
              <span className="font-editorial italic font-normal">16-Division Catalogue.</span>
            </h1>
            <p className="mt-4 text-[16px] text-[#526074] leading-relaxed">
              Filter by studio pillar or search any specific capability to build a scoped proposal brief.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="service-search" className="sr-only">
              Search services or capabilities
            </label>
            <div className="flex items-center gap-2.5 rounded-full border border-[#092344]/14 bg-white px-4 py-2.5 focus-within:border-[#092344] shadow-xs">
              <Search size={16} strokeWidth={1.75} className="text-[#526074]" />
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SEO, WhatsApp API, Reels, n8n..."
                className="w-full bg-transparent text-[14px] text-[#092344] placeholder:text-[#64748B] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPillarFilter('all')}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium active:scale-[0.96] transition-colors ${
                pillarFilter === 'all'
                  ? 'bg-[#092344] text-white'
                  : 'border border-[#092344]/14 bg-white text-[#092344] hover:bg-[#F7F5EF]'
              }`}
            >
              All 16 Divisions
            </button>
            {PILLARS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPillarFilter(p.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium active:scale-[0.96] transition-colors ${
                  pillarFilter === p.id
                    ? 'bg-[#092344] text-white'
                    : 'border border-[#092344]/14 bg-white text-[#092344] hover:bg-[#F7F5EF]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {selectedBriefDivisions.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full idm-btn-gold px-5 py-2.5 text-[13.5px] font-semibold"
            >
              <span>Continue with {selectedBriefDivisions.length} selected</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl idm-light-card p-10 text-center">
            <p className="font-display text-lg text-[#092344]">No matching division found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPillarFilter('all');
              }}
              className="mt-4 cursor-pointer rounded-full idm-btn-primary px-5 py-2.5 text-[13.5px] font-semibold"
            >
              Reset catalogue filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((div, idx) => {
              const selected = selectedBriefDivisions.includes(div.id);
              return (
                <motion.article
                  key={div.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.24), ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-[24px] idm-light-card p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl idm-glass-tile">
                          <DivisionIcon icon={div.icon} size={20} className="text-[#FFD21E]" />
                        </div>
                        <div>
                          <span className="font-mono-tabular text-xs text-[#526074]">
                            Division {div.code} · {PILLARS.find((p) => p.id === div.pillar)?.label}
                          </span>
                          <h2 className="font-display text-xl font-semibold text-[#092344]">
                            {div.title}
                          </h2>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBriefDivision(div.id)}
                        aria-label={selected ? `Remove ${div.title} from brief` : `Add ${div.title} to brief`}
                        className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium active:scale-[0.96] transition-colors ${
                          selected
                            ? 'idm-btn-gold font-semibold'
                            : 'border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] hover:bg-[#EFECE3]'
                        }`}
                      >
                        {selected ? <Check size={14} /> : <Plus size={14} />}
                        <span>{selected ? 'Selected' : 'Brief'}</span>
                      </button>
                    </div>

                    <p className="mt-4 text-[14.5px] text-[#526074] leading-relaxed">
                      {div.tagline}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px] text-[#092344]">
                      {div.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-xl border border-[#092344]/8 bg-[#F7F5EF] px-3 py-2"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#092344]/10 flex items-center justify-between text-[13px]">
                    <span className="text-[#64748B]">{div.scopeItems.length} full capabilities</span>
                    <button
                      type="button"
                      onClick={() => onInspectScope(div)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
                    >
                      <Layers size={14} />
                      <span>Open full directory</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
