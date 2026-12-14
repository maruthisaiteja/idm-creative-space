import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Calendar,
  Check,
  CheckCheck,
  Copy,
  Mail,
  MessageCircle,
  Plus,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ENGAGEMENT_MODELS,
  PILLARS,
  SERVICE_DIVISIONS,
  type PillarId,
  type ServiceDivision,
} from '../data/catalogueData';
import { DivisionIcon } from './MotionSystem';
import { IdmLogoMark } from './IdmLogoMark';
import {
  ArchitecturalKicker,
  BouncingDotTabs,
  IDM_EASE,
  RollingCounter,
  TextRollLabel,
  type TabOption,
} from './craft/CraftPrimitives';
import type { AppRoute } from './Navbar';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BriefBuilderProps {
  selectedDivisions: string[];
  onToggleDivision: (divisionId: string) => void;
  horizon: string;
  onChangeHorizon: (horizon: string) => void;
}

const HORIZONS = ENGAGEMENT_MODELS.map((m) => m.name);

const PILLAR_PICKER_TABS: TabOption<PillarId>[] = PILLARS.map((p) => ({
  id: p.id,
  label: p.label,
}));

const CALL_AGENDA = [
  {
    code: '01',
    title: 'Channel & funnel audit',
    detail: 'Pinpoint positioning gaps across site speed, creative hooks, and search demand.',
  },
  {
    code: '02',
    title: 'Tailored division roadmap',
    detail: 'Match exact Strategy, Creative, Marketing & Automation divisions to your stage.',
  },
  {
    code: '03',
    title: 'Transparent commercial split',
    detail: 'Structured scope proposal—ad budgets and software tools stay billed directly.',
  },
];

export const BriefBuilder: React.FC<BriefBuilderProps> = ({
  selectedDivisions,
  onToggleDivision,
  horizon,
  onChangeHorizon,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const formPanelRef = useRef<HTMLFormElement | null>(null);
  const dossierPanelRef = useRef<HTMLDivElement | null>(null);

  const [activePickerPillar, setActivePickerPillar] = useState<PillarId>('strategy');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const formEl = formPanelRef.current;
      const dossierEl = dossierPanelRef.current;
      if (!formEl || !dossierEl) return;

      gsap.fromTo(
        formEl,
        { y: 28, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: formEl,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        dossierEl,
        { y: 44, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: dossierEl,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const selectedObjects = SERVICE_DIVISIONS.filter((d) => selectedDivisions.includes(d.id));
  const currentPillarDivisions = SERVICE_DIVISIONS.filter((d) => d.pillar === activePickerPillar);

  const buildBriefText = () => {
    const pickedNames = selectedObjects.map((d) => `${d.code}. ${d.title}`);
    return [
      `IDM Creative Space — Discovery Call Request`,
      `Name: ${name || 'Not specified'}`,
      `Business: ${company || 'Not specified'}`,
      `Contact: ${contact || 'Not specified'}`,
      `Track: ${horizon}`,
      `Selected Divisions (${pickedNames.length}): ${
        pickedNames.length > 0 ? pickedNames.join(', ') : 'General consultation'
      }`,
      `Primary Objective: ${notes || 'Requesting 30-min discovery session'}`,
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

  const whatsappHref = `https://wa.me/918519837818?text=${encodeURIComponent(buildBriefText())}`;
  const mailHref = `mailto:info@idmsmarttech.com?subject=${encodeURIComponent(
    `Discovery Call Brief — ${company || name || 'New Inquiry'}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  return (
    <section
      ref={sectionRef}
      id="brief-builder"
      className="relative overflow-x-clip py-20 md:py-24 px-5 sm:px-8 md:px-10 idm-paper-surface border-t border-[#092344]/8"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
        {/* LEFT: Studio Discovery Intake Concierge */}
        <div className="lg:col-span-7 min-w-0">
          <ArchitecturalKicker index="Discovery" label="30-minute working session" className="mb-3" />
          <h2
            className="font-display font-medium text-[#092344] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Book your studio{' '}
            <span className="font-editorial italic font-normal">discovery call</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15.5px] text-[#526074] leading-relaxed">
            Pick your priority pillars and engagement track—your tailored call dossier updates live on the right so we can dive straight into solutions.
          </p>

          <form
            ref={formPanelRef}
            onSubmit={handleSubmit}
            className="mt-8 space-y-7 rounded-[24px] border border-[#092344]/10 bg-white p-5 sm:p-8"
          >
            {/* 1. Pillar-Grouped Scope Picker (Eliminates 16-pill wall clutter) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label className="text-[13.5px] font-semibold text-[#092344]">
                  1. Focus divisions by pillar
                </label>
                <span className="font-mono-tabular text-[12px] font-medium text-[#526074]">
                  {selectedDivisions.length} / 16 selected
                </span>
              </div>

              <BouncingDotTabs
                items={PILLAR_PICKER_TABS}
                activeId={activePickerPillar}
                onChange={setActivePickerPillar}
                layoutId="brief-pillar-dot"
                ariaLabel="Filter divisions by pillar in brief builder"
                variant="rail"
                className="bg-[#F7F5EF] border-[#092344]/10 w-full sm:w-auto"
              />

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentPillarDivisions.map((div) => {
                  const pressed = selectedDivisions.includes(div.id);
                  return (
                    <button
                      key={div.id}
                      type="button"
                      aria-pressed={pressed}
                      data-cursor-snap
                      onClick={() => onToggleDivision(div.id)}
                      className={`flex min-h-[46px] cursor-pointer items-center justify-between gap-2.5 rounded-[12px] px-3.5 py-2 text-left text-[13px] font-medium active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-150 ${
                        pressed
                          ? 'bg-[#092344] text-white'
                          : 'border border-[#092344]/12 bg-[#F7F8FA] text-[#092344] hover:border-[#092344]/30'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <DivisionIcon
                          icon={div.icon}
                          size={14}
                          strokeWidth={1.7}
                          className={pressed ? 'text-[#FFD21E] shrink-0' : 'text-[#132C68] shrink-0'}
                        />
                        <span className="truncate">
                          {div.code} · {div.shortTitle}
                        </span>
                      </span>
                      {pressed ? (
                        <Check size={14} strokeWidth={2.2} className="shrink-0 text-[#FFD21E]" />
                      ) : (
                        <Plus size={14} strokeWidth={1.8} className="shrink-0 text-[#526074]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Engagement Track */}
            <div className="pt-5 border-t border-[#092344]/10">
              <p className="text-[13.5px] font-semibold text-[#092344] mb-3">
                2. Preferred engagement track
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
                      className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium active:scale-[0.96] transition-[background-color,border-color,transform] duration-150 ${
                        active
                          ? 'idm-btn-gold font-semibold'
                          : 'border border-[#092344]/12 bg-[#F7F5EF] text-[#092344] hover:border-[#092344]/30'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Crisp Framed Inputs */}
            <div className="pt-5 border-t border-[#092344]/10 space-y-4">
              <p className="text-[13.5px] font-semibold text-[#092344]">
                3. Founder or team contact
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="brief-name" className="block text-[13px] font-medium text-[#526074]">
                    Your name <span className="text-[#092344]">*</span>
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
                    className="mt-1.5 min-h-[46px] w-full rounded-[12px] border border-[#092344]/16 bg-[#F7F8FA] px-3.5 py-2.5 text-[14.5px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:bg-white focus:outline-none transition-colors duration-150"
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
                    className="mt-1.5 min-h-[46px] w-full rounded-[12px] border border-[#092344]/16 bg-[#F7F8FA] px-3.5 py-2.5 text-[14.5px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:bg-white focus:outline-none transition-colors duration-150"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="brief-contact" className="block text-[13px] font-medium text-[#526074]">
                    WhatsApp number or work email <span className="text-[#092344]">*</span>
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
                    placeholder="+91 98... or founder@company.in"
                    className="mt-1.5 min-h-[46px] w-full rounded-[12px] border border-[#092344]/16 bg-[#F7F8FA] px-3.5 py-2.5 text-[14.5px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:bg-white focus:outline-none transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="brief-notes" className="block text-[13px] font-medium text-[#526074]">
                    Primary objective or launch timeline
                  </label>
                  <input
                    id="brief-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Store launch, Reels + Ads, WhatsApp CRM"
                    className="mt-1.5 min-h-[46px] w-full rounded-[12px] border border-[#092344]/16 bg-[#F7F8FA] px-3.5 py-2.5 text-[14.5px] text-[#092344] placeholder:text-[#5D6C80]/70 focus:border-[#092344] focus:bg-white focus:outline-none transition-colors duration-150"
                  />
                </div>
              </div>
            </div>

            {/* Action Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                data-cursor-snap
                className="idm-corner-cta inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-7 py-3 text-[14px] font-medium"
              >
                <Calendar size={15} strokeWidth={1.75} />
                <TextRollLabel>Book discovery call</TextRollLabel>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-snap
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full idm-btn-gold px-5 py-3 text-[13.5px] font-semibold"
              >
                <MessageCircle size={15} strokeWidth={1.85} />
                <span>WhatsApp directly</span>
              </a>

              <button
                type="button"
                data-cursor-snap
                onClick={handleCopySummary}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full idm-btn-secondary px-5 py-3 text-[13.5px] font-medium"
              >
                {copied ? <CheckCheck size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied summary' : 'Copy summary'}</span>
              </button>
            </div>

            {submitted && (
              <div className="rounded-[16px] border border-[#092344]/14 bg-[#F7F5EF] p-5 text-[14px] text-[#092344]">
                <p className="font-display font-semibold text-[16px]">
                  Discovery call brief locked for {name || 'your team'}
                </p>
                <p className="mt-1.5 text-[#526074] leading-relaxed">
                  Prepared {selectedDivisions.length} division{selectedDivisions.length === 1 ? '' : 's'} under{' '}
                  <strong className="font-semibold text-[#092344]">{horizon}</strong>. Launch directly in WhatsApp{' '}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#092344] underline decoration-[#FFD21E] underline-offset-4"
                  >
                    +91 85198 37818
                  </a>{' '}
                  or send by email{' '}
                  <a
                    href={mailHref}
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

        {/* RIGHT: Sticky Navy Discovery Call Dossier */}
        <div ref={dossierPanelRef} className="lg:col-span-5 min-w-0 lg:sticky lg:top-24">
          <div className="relative rounded-[24px] idm-navy-panel p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/12">
              <span className="font-mono-tabular text-[12px] text-[#FFD21E]">
                Discovery Call Dossier
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tabular text-[12px] text-white/80">
                <RollingCounter value={`${selectedDivisions.length}`} />
                <span>divisions</span>
              </span>
            </div>

            <div className="mt-5">
              <span className="font-mono-tabular text-[11.5px] text-white/60">Selected model</span>
              <p className="mt-1 font-display text-xl font-medium text-white">{horizon}</p>
            </div>

            {/* Interactive Removable Scope Stack */}
            <div className="mt-5">
              <div className="flex flex-wrap gap-2">
                {selectedObjects.length === 0 ? (
                  <p className="text-[13.5px] text-white/65 italic">
                    Select pillars and divisions on the left to tailor your agenda.
                  </p>
                ) : (
                  selectedObjects.map((div) => (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() => onToggleDivision(div.id)}
                      title={`Remove ${div.shortTitle}`}
                      className="group inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#FFD21E]/38 bg-white/8 px-2.5 py-1 text-[12px] font-medium text-white transition-colors hover:border-[#FFD21E] hover:bg-white/14"
                    >
                      <DivisionIcon icon={div.icon} size={13} strokeWidth={1.65} className="text-[#FFD21E]" />
                      <span>{div.code} · {div.shortTitle}</span>
                      <X size={12} className="opacity-55 group-hover:opacity-100" />
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* What happens on the 30-minute call */}
            <div className="mt-7 pt-6 border-t border-white/12 space-y-4">
              <p className="font-mono-tabular text-[12px] text-[#FFD21E]">
                What you leave the call with
              </p>
              {CALL_AGENDA.map((step) => (
                <div key={step.code} className="flex items-start gap-3">
                  <span className="font-mono-tabular text-[12px] font-semibold text-[#FFD21E] pt-0.5">
                    {step.code}
                  </span>
                  <div>
                    <p className="font-display text-[14.5px] font-medium text-white leading-snug">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[13px] text-white/70 leading-snug">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Studio Line */}
            <div className="mt-7 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#FFD21E] hover:underline underline-offset-4"
              >
                <MessageCircle size={14} />
                <span>+91 85198 37818</span>
              </a>
              <a
                href={mailHref}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-white/80 hover:text-white"
              >
                <Mail size={14} />
                <span>info@idmsmarttech.com</span>
              </a>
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
    <footer className="relative overflow-hidden bg-white border-t border-[#092344]/10 pt-20 pb-10 px-5 sm:px-8 md:px-10">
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
          <motion.p
            aria-hidden="true"
            initial={{ y: 24, opacity: 0.25 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.68, ease: IDM_EASE }}
            className="font-display font-semibold tracking-[-0.045em] leading-[0.88] text-[#092344]"
            style={{ fontSize: 'clamp(2.1rem, 8.6vw, 7.6rem)' }}
          >
            IDM CREATIVE SPACE
          </motion.p>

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
              <div className="flex h-14 w-14 flex-col items-center justify-center rounded-[14px] border border-[#092344]/16 bg-[#F7F5EF] font-mono-tabular text-[12px] font-semibold text-[#092344]">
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
