import React, { useEffect } from 'react';
import { X, Check, Plus, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PILLARS, type ServiceDivision } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';

interface ScopeDrawerProps {
  division: ServiceDivision | null;
  onClose: () => void;
  isSelectedInBrief: boolean;
  onToggleBrief: (divisionId: string) => void;
}

export const ScopeDrawer: React.FC<ScopeDrawerProps> = ({
  division,
  onClose,
  isSelectedInBrief,
  onToggleBrief,
}) => {
  useEffect(() => {
    if (!division) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [division, onClose]);

  return (
    <AnimatePresence>
      {division && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scope-drawer-title"
          className="fixed inset-0 z-[95] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#092344]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto bg-white border-l border-[#092344]/12 p-6 md:p-9 shadow-2xl"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#092344]/10">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl idm-glass-tile">
                    <DivisionIcon
                      icon={division.icon}
                      size={22}
                      strokeWidth={1.65}
                      className="text-[#FFD21E]"
                    />
                  </div>
                  <div>
                    <span className="font-mono-tabular text-xs text-[#526074]">
                      Division {division.code} · {PILLARS.find((p) => p.id === division.pillar)?.label}
                    </span>
                    <h2
                      id="scope-drawer-title"
                      className="font-display text-xl md:text-2xl font-semibold text-[#092344]"
                    >
                      {division.title}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close division scope"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] transition-[background-color,transform] duration-150 hover:bg-[#EFECE3] active:scale-[0.96]"
                >
                  <X size={17} strokeWidth={1.75} />
                </button>
              </div>

              <p className="mt-6 text-[15.5px] text-[#526074] leading-relaxed">
                {division.tagline}
              </p>

              <div className="mt-7">
                <p className="text-[13px] font-medium text-[#64748B] mb-3">
                  Complete service directory ({division.scopeItems.length} capabilities)
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                  {division.scopeItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 py-2.5 border-t border-[#092344]/8 text-[14px] text-[#092344]"
                    >
                      <CheckCircle2
                        size={15}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0 text-[#132C68]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#092344]/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12.5px] text-[#64748B]">
                {division.cadence} · Scoped cleanly per proposal
              </span>

              <button
                type="button"
                onClick={() => onToggleBrief(division.id)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.96] ${
                  isSelectedInBrief ? 'idm-btn-gold' : 'idm-btn-primary'
                }`}
              >
                {isSelectedInBrief ? <Check size={15} strokeWidth={2} /> : <Plus size={15} strokeWidth={1.75} />}
                <span>
                  {isSelectedInBrief ? 'Selected for project brief' : 'Include in project brief'}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
