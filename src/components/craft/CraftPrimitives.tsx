import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export const IDM_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/**
 * OriginKit Rolling Counter — vertical odometer reveal for tabular numeric stats
 * (`24/7`, `3.6x`, `< 90s`, `16`) with masked top/bottom alpha fade.
 */
interface RollingCounterProps {
  value: string;
  className?: string;
}

export const RollingCounter: React.FC<RollingCounterProps> = ({ value, className = '' }) => {
  const reduced = useReducedMotion();

  return (
    <span className={`inline-flex items-baseline overflow-hidden tabular-nums idm-odometer-mask ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={reduced ? false : { y: '75%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { y: '-75%', opacity: 0 }}
          transition={{ duration: 0.34, ease: IDM_EASE }}
          className="inline-block will-change-transform"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/**
 * Skiper UI (skiper58) TextRoll — stacked character lift inside overflow-hidden
 * on hover for interactive links & primary navigation items.
 */
interface TextRollLabelProps {
  children: string;
  className?: string;
}

export const TextRollLabel: React.FC<TextRollLabelProps> = ({ children, className = '' }) => {
  const reduced = useReducedMotion();
  const chars = Array.from(children);

  if (reduced) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span className={`group/roll relative inline-flex overflow-hidden align-middle leading-[1.15] ${className}`}>
      <span className="inline-flex">
        {chars.map((ch, i) => (
          <span
            key={`a-${i}`}
            style={{ transitionDelay: `${Math.min(i * 14, 180)}ms` }}
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/roll:-translate-y-full"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="absolute inset-0 inline-flex">
        {chars.map((ch, i) => (
          <span
            key={`b-${i}`}
            style={{ transitionDelay: `${Math.min(i * 14, 180)}ms` }}
            className="inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/roll:translate-y-0"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
};

/**
 * OriginKit Bouncing Dot Tabs — tactile category selector with shared layoutId
 * sunburst dot and >= 44px mobile hit areas.
 */
export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  meta?: string;
}

interface BouncingDotTabsProps<T extends string> {
  items: TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId?: string;
  ariaLabel: string;
  variant?: 'rail' | 'minimal';
  className?: string;
}

export function BouncingDotTabs<T extends string>({
  items,
  activeId,
  onChange,
  layoutId = 'bouncing-dot-tab',
  ariaLabel,
  variant = 'rail',
  className = '',
}: BouncingDotTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={
        variant === 'rail'
          ? `inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#092344]/10 bg-[#F7F5EF] p-1.5 ${className}`
          : `flex flex-wrap items-center gap-2 sm:gap-3 ${className}`
      }
    >
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            data-cursor-snap
            onClick={() => onChange(item.id)}
            className={`relative inline-flex min-h-[44px] lg:min-h-[40px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-[14px] font-medium transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.96] focus-visible:outline-2 ${
              variant === 'rail'
                ? selected
                  ? 'text-white'
                  : 'text-[#526074] hover:text-[#092344]'
                : selected
                ? 'bg-[#092344] text-white'
                : 'border border-[#092344]/10 bg-white text-[#526074] hover:border-[#092344]/25 hover:text-[#092344]'
            }`}
          >
            {variant === 'rail' && selected && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.28, ease: IDM_EASE }}
                className="absolute inset-0 rounded-xl bg-[#092344] shadow-xs"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                  selected ? 'bg-[#FFD21E]' : 'bg-[#092344]/20'
                }`}
              />
              <span>{item.label}</span>
              {item.meta && (
                <span
                  className={`font-mono-tabular text-[12px] ${
                    selected ? 'text-[#FFD21E]' : 'text-[#5D6C80]'
                  }`}
                >
                  {item.meta}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * AnimMasterLib (Grids #3) Orthogonal Hairline Crosshair Wipe overlay —
 * sweeps subtle horizontal and vertical registration lines across media switches.
 */
interface CrosshairWipeStageProps {
  triggerKey: string;
  children: React.ReactNode;
  className?: string;
}

export const CrosshairWipeStage: React.FC<CrosshairWipeStageProps> = ({
  triggerKey,
  children,
  className = '',
}) => {
  const reduced = useReducedMotion();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      {!reduced && (
        <AnimatePresence mode="sync">
          <motion.div
            key={`crosshair-${triggerKey}`}
            aria-hidden="true"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: IDM_EASE }}
            className="pointer-events-none absolute inset-0 z-10"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.36, ease: IDM_EASE }}
              className="absolute inset-x-0 top-1/2 h-px origin-left bg-[#FFD21E]/65"
            />
            <motion.span
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.36, ease: IDM_EASE }}
              className="absolute inset-y-0 left-1/2 w-px origin-top bg-[#FFD21E]/65"
            />
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

/** Quiet architectural kicker line (replaces floating bubbly badges) */
export const ArchitecturalKicker: React.FC<{
  index?: string;
  label: string;
  dark?: boolean;
  className?: string;
}> = ({ index, label, dark = false, className = '' }) => (
  <div className={`inline-flex items-center gap-2 font-mono-tabular text-[12px] ${className}`}>
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD21E]" />
    {index && (
      <span className={dark ? 'text-[#FFD21E]' : 'text-[#092344] font-semibold'}>{index}</span>
    )}
    <span className={dark ? 'text-white/72' : 'text-[#526074]'}>{label}</span>
  </div>
);
