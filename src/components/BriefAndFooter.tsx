import React, { useState } from 'react';
import { Check, Copy, CheckCheck, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICE_DIVISIONS, type ServiceDivision } from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { IdmLogoMark } from './IdmLogoMark';
import type { AppRoute } from './Navbar';

interface BriefBuilderProps {
  selectedDivisions: string[];
  onToggleDivision: (divisionId: string) => void;
  horizon: string;
  onChangeHorizon: (horizon: string) => void;
}

const HORIZONS = ['Brand Launch', 'Growth Retainer', 'Automation Sprint', 'Full-Stack Partner'];

export const BriefBuilder: React.FC<BriefBuilderProps> = ({
  selectedDivisions,
  onToggleDivision,
  horizon,
  onChangeHorizon,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const briefDivisions = SERVICE_DIVISIONS.slice(0, 12);

  const buildBriefText = () => {
    const pickedNames = SERVICE_DIVISIONS.filter((d) => selectedDivisions.includes(d.id)).map(
      (d) => `${d.code}. ${d.title}`
    );
    return [
      `IDM Creative Space — Project Inquiry`,
      `Name: ${name || 'Not specified'}`,
      `Business: ${company || 'Not specified'}`,
      `Contact: ${contact || 'Not specified'}`,
      `Model: ${horizon}`,
      `Selected Divisions: ${pickedNames.length > 0 ? pickedNames.join(', ') : 'General consultation'}`,
      `Goals: ${notes || 'Requesting initial discovery call'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="brief-builder"
      className="relative py-20 md:py-24 px-5 md:px-10 bg-white border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <h2
            className="font-display font-semibold text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.35rem)' }}
          >
            Tell us what{' '}
            <span className="font-editorial italic font-normal">you need built.</span>
          </h2>
          <p className="mt-3 text-[15.5px] text-[#526074]">
            Toggle any division below—watch your selected capability tiles light up dynamically inside our studio footer.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-8">
            <div>
              <p className="text-[13px] font-medium text-[#64748B] mb-3">
                Select service divisions
              </p>
              <div className="flex flex-wrap gap-2">
                {briefDivisions.map((div) => {
                  const pressed = selectedDivisions.includes(div.id);
                  return (
                    <button
                      key={div.id}
                      type="button"
                      aria-pressed={pressed}
                      data-cursor-snap
                      onClick={() => onToggleDivision(div.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium active:scale-[0.96] transition-[background-color,border-color,box-shadow,transform] duration-150 ${
                        pressed
                          ? 'bg-[#092344] text-white shadow-sm'
                          : 'border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] hover:bg-[#EFECE3]'
                      }`}
                    >
                      <DivisionIcon
                        icon={div.icon}
                        size={14}
                        className={pressed ? 'text-[#FFD21E]' : 'text-[#092344]/75'}
                      />
                      <span>{div.shortTitle}</span>
                      {pressed && <Check size={13} strokeWidth={2.2} className="text-[#FFD21E]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="brief-name" className="block text-[12.5px] font-medium text-[#64748B]">
                  Your name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Rohan Kulkarni"
                  className="mt-1.5 w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#64748B]/60 focus:border-[#092344] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-company" className="block text-[12.5px] font-medium text-[#64748B]">
                  Brand or company
                </label>
                <input
                  id="brief-company"
                  type="text"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Business name & city"
                  className="mt-1.5 w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#64748B]/60 focus:border-[#092344] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="brief-contact" className="block text-[12.5px] font-medium text-[#64748B]">
                  Work email or WhatsApp
                </label>
                <input
                  id="brief-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="founder@company.in"
                  className="mt-1.5 w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#64748B]/60 focus:border-[#092344] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-notes" className="block text-[12.5px] font-medium text-[#64748B]">
                  Primary objective
                </label>
                <input
                  id="brief-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Brand refresh + web + WhatsApp automation"
                  className="mt-1.5 w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#64748B]/60 focus:border-[#092344] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#64748B] mb-3">
                Preferred engagement track
              </p>
              <div className="flex flex-wrap gap-2">
                {HORIZONS.map((item) => {
                  const active = horizon === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      data-cursor-snap
                      onClick={() => onChangeHorizon(item)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium active:scale-[0.96] transition-colors ${
                        active
                          ? 'idm-btn-gold font-semibold'
                          : 'border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] hover:bg-[#EFECE3]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                data-cursor-snap
                className="inline-flex cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-7 py-3.5 text-[14px] font-semibold"
              >
                <Send size={15} strokeWidth={1.75} />
                <span>Prepare proposal brief</span>
              </button>

              <button
                type="button"
                data-cursor-snap
                onClick={handleCopySummary}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#092344]/16 bg-[#F7F5EF] px-5 py-3 text-[13.5px] font-medium text-[#092344] hover:bg-[#EFECE3] active:scale-[0.96]"
              >
                {copied ? <CheckCheck size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied summary' : 'Copy brief text'}</span>
              </button>
            </div>

            {submitted && (
              <div className="rounded-2xl border border-[#092344]/14 bg-[#F7F5EF] p-5 text-[14px] text-[#092344]">
                <p className="font-display font-semibold">
                  Proposal brief ready for {name || 'your team'}
                </p>
                <p className="mt-1 text-[#526074]">
                  Selected {selectedDivisions.length} division{selectedDivisions.length === 1 ? '' : 's'} under{' '}
                  <strong className="font-semibold text-[#092344]">{horizon}</strong>. Send directly via WhatsApp{' '}
                  <a
                    href={`https://wa.me/918519837818?text=${encodeURIComponent(buildBriefText())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#092344] underline decoration-[#FFD21E] underline-offset-4"
                  >
                    +91 85198 37818
                  </a>{' '}
                  or email <a href="mailto:info@idmsmarttech.com" className="underline">info@idmsmarttech.com</a>.
                </p>
              </div>
            )}
          </form>
        </div>

        <div className="lg:col-span-5 relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full idm-solar-halo"
          />

          <div className="relative rounded-[26px] idm-navy-panel p-7">
            <div className="flex items-center justify-between pb-4 border-b border-white/12">
              <span className="font-mono-tabular text-xs text-[#FFD21E]">
                Live Scope Preview
              </span>
              <span className="text-xs text-white/70">
                {selectedDivisions.length} selected
              </span>
            </div>

            <div className="mt-5">
              <p className="font-display text-lg font-medium text-white">
                {horizon}
              </p>
              <p className="mt-1 text-[13px] text-white/72">
                Third-party media spend &amp; software seats remain billed directly for full clarity.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedDivisions.length === 0 ? (
                <p className="text-[13.5px] text-white/60 italic">
                  Toggle capability pills on the left to assemble your division stack.
                </p>
              ) : (
                SERVICE_DIVISIONS.filter((d) => selectedDivisions.includes(d.id)).map((div) => (
                  <span
                    key={div.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFD21E]/38 bg-white/8 px-3 py-1.5 text-[12px] font-medium text-white"
                  >
                    <DivisionIcon icon={div.icon} size={13} className="text-[#FFD21E]" />
                    <span>{div.code} · {div.shortTitle}</span>
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface SignatureFooterProps {
  selectedDivisions: string[];
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const SignatureFooter: React.FC<SignatureFooterProps> = ({
  selectedDivisions,
  onNavigate,
}) => {
  const floatingSelected: ServiceDivision[] =
    selectedDivisions.length > 0
      ? SERVICE_DIVISIONS.filter((d) => selectedDivisions.includes(d.id)).slice(0, 5)
      : [SERVICE_DIVISIONS[0], SERVICE_DIVISIONS[5], SERVICE_DIVISIONS[9]];

  return (
    <footer className="relative overflow-hidden idm-aura-hero border-t border-[#092344]/10 pt-20 pb-10 px-5 md:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <IdmLogoMark variant="mark" size="md" showSubtext />
            <h2
              className="mt-6 font-display font-semibold text-[#092344] tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
            >
              Have something{' '}
              <span className="font-editorial italic font-normal">in mind?</span>
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] font-medium text-[#092344]">
              <a
                href="mailto:info@idmsmarttech.com"
                className="underline underline-offset-4 decoration-[#FFD21E] hover:text-[#132C68]"
              >
                info@idmsmarttech.com
              </a>
              <a
                href="https://wa.me/918519837818"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#526074] hover:text-[#092344]"
              >
                +91 85198 37818 · Shamshabad, Hyderabad
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-[14.5px] font-medium text-[#526074]">
            <button type="button" onClick={() => onNavigate({ page: 'about' })} className="cursor-pointer hover:text-[#092344]">
              About
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'services' })} className="cursor-pointer hover:text-[#092344]">
              Services
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'industries' })} className="cursor-pointer hover:text-[#092344]">
              Industries
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'work' })} className="cursor-pointer hover:text-[#092344]">
              Work
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'insights' })} className="cursor-pointer hover:text-[#092344]">
              Insights
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'contact' })} className="cursor-pointer hover:text-[#092344]">
              Contact
            </button>
          </nav>
        </div>

        {/* Monumental Architectural Wordmark with Synced Floating Navy-Gold Capability Tiles */}
        <div className="relative mt-12 mb-10 py-4 select-none overflow-hidden">
          <p
            aria-hidden="true"
            className="font-display font-bold tracking-[-0.055em] leading-[0.86] text-[#092344]/92 text-center sm:text-left whitespace-nowrap"
            style={{ fontSize: 'clamp(2.5rem, 12.2vw, 10.6rem)' }}
          >
            IDM CREATIVE
          </p>

          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:flex items-center gap-3 absolute right-4 top-1/2 -translate-y-1/2"
          >
            {floatingSelected.map((div, idx) => (
              <motion.div
                key={div.id}
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: idx % 2 === 0 ? -6 : 6,
                }}
                transition={{
                  type: 'spring',
                  duration: 0.4,
                  bounce: 0,
                  delay: idx * 0.05,
                }}
                className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl idm-glass-tile-active"
              >
                <DivisionIcon icon={div.icon} size={22} className="text-[#FFD21E]" />
                <span className="mt-1 font-mono-tabular text-[9.5px] text-white/80">
                  {div.code}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 border-t border-[#092344]/10 text-[12.5px] text-[#64748B]">
          <p>
            Strategy • Creative • Marketing • Technology · Third-party ad spend &amp; platform fees scoped separately.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'legal', doc: 'privacy' })}
              className="cursor-pointer hover:text-[#092344]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'legal', doc: 'terms' })}
              className="cursor-pointer hover:text-[#092344]"
            >
              Terms
            </button>
            <span>© {new Date().getFullYear()} IDM Creative Space</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
