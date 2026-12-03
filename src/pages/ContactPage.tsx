import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import {
  BRAND_INFO,
  CONTACT_FAQS,
  MEDIA,
  buildWhatsAppUrl,
} from '../data/idmData';
import type { AppRoute } from '../components/Navbar';
import { Reveal, ResilientImage } from '../components/MotionPrimitives';
import { FaqSection } from '../components/FaqSection';

interface ContactPageProps {
  selectedPlan?: string;
  selectedAddons?: string;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export function ContactPage({ selectedPlan, selectedAddons, onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [handle, setHandle] = useState('');
  const [platform, setPlatform] = useState('Instagram Reels');
  const [language, setLanguage] = useState('English + Telugu');
  const [budget, setBudget] = useState(
    selectedPlan === 'Starter'
      ? 'Starter — ₹9,999/mo'
      : selectedPlan === 'Growth'
      ? 'Growth — ₹24,999/mo'
      : selectedPlan === 'Premium'
      ? 'Premium — ₹59,999/mo'
      : 'Growth — ₹24,999/mo'
  );
  const [notes, setNotes] = useState(
    selectedAddons
      ? selectedAddons
      : selectedPlan
      ? `Interested in the ${selectedPlan} monthly package.`
      : ''
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setBudget(
        selectedPlan === 'Starter'
          ? 'Starter — ₹9,999/mo'
          : selectedPlan === 'Growth'
          ? 'Growth — ₹24,999/mo'
          : selectedPlan === 'Premium'
          ? 'Premium — ₹59,999/mo'
          : 'Growth — ₹24,999/mo'
      );
    }
    if (selectedAddons) {
      setNotes(selectedAddons);
    } else if (selectedPlan) {
      setNotes(`Interested in the ${selectedPlan} monthly package.`);
    }
  }, [selectedPlan, selectedAddons]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name or business name.');
      return;
    }
    const val = contactInfo.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const isValidPhone = /^[+\d][\d\s-]{8,}$/.test(val);
    if (!val || (!isValidEmail && !isValidPhone)) {
      setError('Please enter a valid WhatsApp number or work email.');
      return;
    }
    if (!handle.trim()) {
      setError('Please share your Instagram, YouTube, or LinkedIn handle.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappSummary = `Hi IDM Creative Space! Name: ${name || 'Interested client'} | Contact: ${contactInfo || 'See WhatsApp'} | Handle: ${handle || '@brand'} | Platform: ${platform} | Language: ${language} | Package: ${budget}${notes ? ` | Notes: ${notes}` : ''}`;

  return (
    <div id="book" className="pt-12 md:pt-18 pb-10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Header */}
        <Reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#132C68]">
            Week 0 Discovery · Free Audit for First 10 Clients
          </p>
          <h1 className="mt-3 text-[40px] md:text-[58px] font-semibold tracking-[-0.03em] leading-[1.04] text-[#092344]">
            Let’s plan your{' '}
            <span className="font-serif-editorial italic font-normal">social growth</span>
          </h1>
          <p className="mt-4 text-[17px] text-[#526074] leading-relaxed">
            Book your discovery call, claim a free audit (for our first 10 clients), or message our Hyderabad studio directly on WhatsApp.
          </p>
        </Reveal>

        {/* Two-Column Booking Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form Card */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[32px] bg-white border border-[#092344]/[0.08] p-7 md:p-10 shadow-[0_24px_60px_-34px_rgba(9,35,68,0.14)]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7 stroke-[2.5]" />
                  </div>
                  <h2 className="mt-5 text-[26px] font-semibold tracking-tight text-[#092344]">
                    Enquiry ready, {name.split(' ')[0]}
                  </h2>
                  <p className="mt-2.5 text-[15px] text-[#526074] max-w-md mx-auto leading-relaxed">
                    We’ve noted <strong className="text-[#092344]">{handle}</strong> ({platform} · {language}) under <strong className="text-[#092344]">{budget}</strong>. Click below to send this brief directly to our Hyderabad studio on WhatsApp for an immediate reply.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full idm-btn-gold text-[14px] font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send brief on WhatsApp now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setContactInfo('');
                        setHandle('');
                        setNotes('');
                      }}
                      className="px-6 py-3 rounded-full border border-[#092344]/15 text-[13.5px] font-semibold text-[#092344] hover:bg-[#092344] hover:text-white transition-colors cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#092344]/[0.07]">
                    <div>
                      <h2 className="text-[20px] font-semibold text-[#092344]">
                        Book discovery call or claim free audit
                      </h2>
                      <p className="text-[13.5px] text-[#526074] mt-0.5">
                        Share your handle and preferred language—we’ll prepare tailored ideas.
                      </p>
                    </div>
                    <span className="text-[12px] font-mono-tabular font-semibold text-[#20593B] shrink-0">
                      Week 0 · Free
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                        Your name / Brand
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="Karthik Reddy / Deccan Roasts"
                        className="w-full h-11 px-4 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14.5px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none focus:bg-white focus:border-[#092344]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-info" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                        WhatsApp number or work email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={contactInfo}
                        onChange={(e) => {
                          setContactInfo(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="+91 98XXXXXXXX or name@brand.in"
                        className="w-full h-11 px-4 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14.5px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none focus:bg-white focus:border-[#092344]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-handle" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                      Instagram, YouTube, or LinkedIn handle
                    </label>
                    <input
                      id="contact-handle"
                      type="text"
                      value={handle}
                      onChange={(e) => {
                        setHandle(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="@yourbrand.in"
                      className="w-full h-11 px-4 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14.5px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none focus:bg-white focus:border-[#092344]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-platform" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                        Platform focus
                      </label>
                      <select
                        id="contact-platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14px] text-[#092344] focus:outline-none focus:bg-white focus:border-[#092344]"
                      >
                        <option value="Instagram Reels">Instagram Reels</option>
                        <option value="YouTube Shorts">YouTube Shorts</option>
                        <option value="Facebook">Facebook</option>
                        <option value="LinkedIn">LinkedIn</option>
                        <option value="X">X</option>
                        <option value="Multiple Platforms">Multiple Platforms</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-lang" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                        Language preference
                      </label>
                      <select
                        id="contact-lang"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14px] text-[#092344] focus:outline-none focus:bg-white focus:border-[#092344]"
                      >
                        <option value="English + Telugu">English + Telugu</option>
                        <option value="English + Hindi">English + Hindi</option>
                        <option value="English + Tamil">English + Tamil</option>
                        <option value="English only">English only</option>
                        <option value="Other regional">Other regional</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                      Package / scope
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14px] text-[#092344] focus:outline-none focus:bg-white focus:border-[#092344]"
                    >
                      <option value="Starter — ₹9,999/mo">Starter — ₹9,999/mo (+ GST)</option>
                      <option value="Growth — ₹24,999/mo">Growth — ₹24,999/mo (Recommended)</option>
                      <option value="Premium — ₹59,999/mo">Premium — ₹59,999/mo (+ GST)</option>
                      <option value="Growth + Ads (₹40K–₹75K total)">Growth + Direct Platform Ads</option>
                      <option value="Custom / Add-ons">Custom / Add-ons</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-notes" className="block text-[13px] font-medium text-[#092344] mb-1.5">
                      Goals, add-ons, or ad spend notes
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Need Telugu/Hindi Reels, WhatsApp catalog setup, or 20% Month-1 Growth launch offer..."
                      className="w-full p-4 rounded-xl bg-[#F7F5EF] border border-[#092344]/12 text-[14px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none focus:bg-white focus:border-[#092344] resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] font-medium text-[#991B1B]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 px-6 rounded-full idm-btn-navy text-[14.5px] font-semibold cursor-pointer"
                    >
                      Submit discovery request
                    </button>

                    <a
                      href={buildWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full idm-btn-gold text-[14px] font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-center text-[12.5px] text-[#526074]">
                    GST extra as applicable · Ad spend always billed directly to platform
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right: Studio Contact Details + You'll Get + Studio Photo */}
          <Reveal delay={0.08} className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-[#092344] text-white p-7">
              <h2 className="text-[19px] font-semibold text-[#FFD21E]">
                Direct Hyderabad Studio
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] text-white/90">
                <li>
                  <a
                    href={`tel:${BRAND_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#FFD21E] transition-colors font-mono-tabular"
                  >
                    <Phone className="w-4 h-4 text-[#FFD21E] shrink-0" />
                    <span>{BRAND_INFO.phoneDisplay} (Call &amp; WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#FFD21E] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#FFD21E] shrink-0" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 leading-relaxed text-white/80">
                  <MapPin className="w-4 h-4 text-[#FFD21E] shrink-0 mt-1" />
                  <span>{BRAND_INFO.addressFull}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[28px] bg-[#CFE8DA]/55 border border-[#092344]/[0.08] p-7">
              <h2 className="text-[20px] font-semibold text-[#092344]">What happens in Week 0</h2>
              <ul className="mt-5 space-y-3.5 text-[14.5px] text-[#092344]/90">
                {[
                  'Goals, audience & existing account audit',
                  'Competitor benchmarking & regional hook ideas',
                  'Clear Starter / Growth / Premium package recommendation',
                  'Transparent INR quote (+ GST) with optional add-ons',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] bg-white border border-[#092344]/[0.08] p-6">
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <ResilientImage
                  src={MEDIA.studio}
                  alt="IDM Creative Space strategist reviewing social analytics"
                  outlined
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[14.5px] text-[#092344] leading-relaxed">
                “Start small with Starter, grow into Growth with Reels and paid boosts, and scale into Premium when you’re ready.”
              </p>
              <p className="mt-3 text-[12.5px] text-[#526074]">
                <strong className="text-[#092344] font-semibold">{BRAND_INFO.name}</strong> ·{' '}
                {BRAND_INFO.cityShort}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <FaqSection
        title="Before"
        italicWord="we start"
        subtitle="Answers on Week 0 discovery, WhatsApp enquiries, and onboarding."
        faqs={CONTACT_FAQS}
        onBookCall={() => {
          const el = document.getElementById('book');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}
