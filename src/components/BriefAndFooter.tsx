import React, { useState } from 'react';
import { Check, Copy, CheckCheck, Send } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ENGAGEMENT_MODELS,
  SERVICE_DIVISIONS,
  type ServiceDivision,
} from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { IdmLogoMark } from './IdmLogoMark';
import { ArchitecturalKicker, IDM_EASE, TextRollLabel } from './craft/CraftPrimitives';
import type { AppRoute } from './Navbar';

interface BriefBuilderProps {
  selectedDivisions: string[];
  onToggleDivision: (divisionId: string) => void;
  horizon: string;
  onChangeHorizon: (horizon: string) => void;
}

const HORIZONS = ENGAGEMENT_MODELS.map((m) => m.name);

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
      `Selected Divisions (${pickedNames.length}): ${
        pickedNames.length > 0 ? pickedNames.join(', ') : 'General consultation'
      }`,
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
          <ArchitecturalKicker index="Start" label="Project scope builder" className="mb-3" />
          <h2
            className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Tell us what{' '}
            <span className="font-editorial italic font-normal">you need built</span>
          </h2>
          <p className="mt-3 text-[15.5px] text-[#526074]">
            Select any of our 16 divisions below—your live scope summary updates automatically on the right and inside the studio footer.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-8">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-[13px] font-medium text-[#526074]">
                  Select from all 16 service divisions
                </p>
                <span className="font-mono-tabular text-[12px] font-medium text-[#092344]">
                  {selectedDivisions.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SERVICE_DIVISIONS.map((div) => {
                  const pressed = selectedDivisions.includes(div.id);
                  return (
                    <button
                      key={div.id}
                      type="button"
                      aria-pressed={pressed}
                      data-cursor-snap
                      onClick={() => onToggleDivision(div.id)}
                      className={`inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium active:scale-[0.96] transition-[background-color,border-color,color,transform] duration-150 ${
                        pressed
                          ? 'bg-[#092344] text-white'
                          : 'border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] hover:border-[#092344]/28'
                      }`}
                    >
                      <DivisionIcon
                        icon={div.icon}
                        size={14}
                        strokeWidth={1.65}
                        className={pressed ? 'text-[#FFD21E]' : 'text-[#526074]'}
                      />
                      <span>{div.shortTitle}</span>
                      {pressed && <Check size={13} strokeWidth={2} className="text-[#FFD21E]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* OriginKit crisp hairline inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="brief-name" className="block text-[13px] font-medium text-[#526074]">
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
                  className="mt-1.5 min-h-[44px] w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:outline-none transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="brief-company" className="block text-[13px] font-medium text-[#526074]">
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
                  className="mt-1.5 min-h-[44px] w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:outline-none transition-colors duration-150"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="brief-contact" className="block text-[13px] font-medium text-[#526074]">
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
                  className="mt-1.5 min-h-[44px] w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:outline-none transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="brief-notes" className="block text-[13px] font-medium text-[#526074]">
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
                  placeholder="Brand refresh, store build, WhatsApp CRM"
                  className="mt-1.5 min-h-[44px] w-full bg-transparent border-b border-[#092344]/20 py-2.5 text-[15px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:outline-none transition-colors duration-150"
                />
              </div>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#526074] mb-3">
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
                      className={`min-h-[44px] lg:min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium active:scale-[0.96] transition-[background-color,border-color,transform] duration-150 ${
                        active
                          ? 'idm-btn-gold font-semibold'
                          : 'border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] hover:border-[#092344]/28'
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
                className="idm-corner-cta inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-7 py-3 text-[14px] font-medium"
              >
                <Send size={15} strokeWidth={1.65} />
                <TextRollLabel>Prepare proposal brief</TextRollLabel>
              </button>

              <button
                type="button"
                data-cursor-snap
                onClick={handleCopySummary}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full idm-btn-secondary px-5 py-3 text-[13.5px] font-medium"
              >
                {copied ? <CheckCheck size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied summary' : 'Copy brief text'}</span>
              </button>
            </div>

            {submitted && (
              <div className="rounded-[18px] border border-[#092344]/14 bg-[#F7F5EF] p-5 text-[14px] text-[#092344]">
                <p className="font-display font-medium text-[16px]">
                  Proposal brief ready for {name || 'your team'}
                </p>
                <p className="mt-1.5 text-[#526074]">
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
                  or email{' '}
                  <a
                    href={`mailto:info@idmsmarttech.com?subject=${encodeURIComponent(
                      `Project Brief — ${company || name || 'New Inquiry'}`
                    )}&body=${encodeURIComponent(buildBriefText())}`}
                    className="font-semibold text-[#092344] underline decoration-[#FFD21E] underline-offset-4"
                  >
                    info@idmsmarttech.com
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>

        {/* Sticky Live Scope Preview eliminates desktop whitespace hole */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="relative rounded-[24px] idm-navy-panel p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-white/12">
              <span className="font-mono-tabular text-[12px] text-[#FFD21E]">
                Live Scope Preview
              </span>
              <span className="font-mono-tabular text-[12px] text-white/75">
                {selectedDivisions.length} selected
              </span>
            </div>

            <div className="mt-5">
              <p className="font-display text-lg font-medium text-white">{horizon}</p>
              <p className="mt-1 text-[13.5px] text-white/72">
                Third-party media spend &amp; software seats remain billed directly for full clarity.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedDivisions.length === 0 ? (
                <p className="text-[13.5px] text-white/65 italic">
                  Toggle capability pills on the left to assemble your division stack.
                </p>
              ) : (
                SERVICE_DIVISIONS.filter((d) => selectedDivisions.includes(d.id)).map((div) => (
                  <span
                    key={div.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFD21E]/38 bg-white/8 px-3 py-1.5 text-[12px] font-medium text-white"
                  >
                    <DivisionIcon icon={div.icon} size={13} strokeWidth={1.65} className="text-[#FFD21E]" />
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
  const chosen =
    selectedDivisions.length > 0
      ? SERVICE_DIVISIONS.filter((d) => selectedDivisions.includes(d.id))
      : [SERVICE_DIVISIONS[0], SERVICE_DIVISIONS[5], SERVICE_DIVISIONS[9]];

  const floatingSelected: ServiceDivision[] = chosen.slice(0, 4);
  const extraCount = Math.max(0, chosen.length - floatingSelected.length);

  return (
    <footer className="relative overflow-hidden idm-paper-surface border-t border-[#092344]/10 pt-20 pb-10 px-5 md:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <IdmLogoMark variant="mark" size="md" showSubtext />
            <h2
              className="mt-6 font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
            >
              Have something{' '}
              <span className="font-editorial italic font-normal">in mind?</span>
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] font-medium text-[#092344]">
              <a
                href="mailto:info@idmsmarttech.com"
                className="inline-flex min-h-[44px] items-center underline underline-offset-4 decoration-[#FFD21E] hover:text-[#132C68]"
              >
                info@idmsmarttech.com
              </a>
              <a
                href="https://wa.me/918519837818"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-[#526074] hover:text-[#092344]"
              >
                +91 85198 37818 · Shamshabad, Hyderabad
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] font-medium text-[#526074]">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'services' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'industries' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Industries
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'work' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'insights' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Insights
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Contact
            </button>
          </nav>
        </div>

        {/* Full Monumental Signature Wordmark + Clean Selected Tiles */}
        <div className="relative mt-10 mb-8 py-4 select-none flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <p
            aria-hidden="true"
            className="font-display font-semibold tracking-[-0.045em] leading-[0.88] text-[#092344]"
            style={{ fontSize: 'clamp(2.1rem, 8.6vw, 7.6rem)' }}
          >
            IDM CREATIVE SPACE
          </p>

          <div
            aria-hidden="true"
            className="flex flex-wrap items-center gap-2.5 lg:gap-3 shrink-0"
          >
            {floatingSelected.map((div, idx) => (
              <motion.div
                key={div.id}
                initial={{ y: 12, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.34, delay: idx * 0.05, ease: IDM_EASE }}
                style={{ rotate: idx % 2 === 0 ? -2.5 : 2.5 }}
                className="flex h-14 w-14 flex-col items-center justify-center rounded-[14px] idm-glass-tile"
              >
                <DivisionIcon icon={div.icon} size={18} strokeWidth={1.65} className="text-[#FFD21E]" />
                <span className="mt-1 font-mono-tabular text-[11px] font-medium text-white/90">
                  {div.code}
                </span>
              </motion.div>
            ))}

            {extraCount > 0 && (
              <div className="flex h-14 w-14 flex-col items-center justify-center rounded-[14px] border border-[#092344]/16 bg-white font-mono-tabular text-[12px] font-semibold text-[#092344]">
                +{extraCount}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[#092344]/10 text-[12.5px] text-[#526074]">
          <p>
            Strategy · Creative · Marketing · Technology — third-party ad spend &amp; platform fees scoped separately.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'legal', doc: 'privacy' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'legal', doc: 'terms' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 hover:text-[#092344] transition-colors"
            >
              Terms
            </button>
            <span className="text-[#092344]/75 font-medium">
              © {new Date().getFullYear()} IDM Creative Space
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
