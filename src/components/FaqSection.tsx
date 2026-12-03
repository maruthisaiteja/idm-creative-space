import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { BRAND_INFO, MEDIA, buildWhatsAppUrl, type FaqItem } from '../data/idmData';
import { Reveal, ResilientImage, IdmSpark } from './MotionPrimitives';
import { IDM_EASE } from '../data/motionTokens';

interface FaqSectionProps {
  title: string;
  italicWord?: string;
  subtitle: string;
  faqs: FaqItem[];
  onBookCall: () => void;
}

export function FaqSection({
  title,
  italicWord,
  subtitle,
  faqs,
  onBookCall,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Hyderabad Studio Strategist Card */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
            <h2 className="relative inline-block text-[34px] md:text-[46px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#092344]">
              <IdmSpark className="w-4 h-4 -mt-5 mr-1" />
              {title}{' '}
              {italicWord && (
                <span className="font-serif-editorial italic font-normal">{italicWord}</span>
              )}
            </h2>
            <p className="mt-3.5 text-[15.5px] text-[#526074] leading-relaxed">
              {subtitle} Talk directly with our Hyderabad studio team.
            </p>

            {/* Warm Studio Card */}
            <div className="mt-7 rounded-[24px] bg-[#F7F5EF] border border-[#092344]/[0.08] p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex -space-x-2">
                  {[MEDIA.studio, MEDIA.founder, MEDIA.boutique].map((src, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#F7F5EF]"
                    >
                      <ResilientImage
                        src={src}
                        alt="IDM Creative Space strategist team"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#092344]/[0.08] text-[11.5px] font-medium text-[#092344]">
                  <MessageCircle className="w-3 h-3 text-[#20593B]" />
                  WhatsApp &amp; Call
                </span>
              </div>

              <div className="mt-4">
                <p className="text-[14.5px] font-semibold text-[#092344]">
                  IDM Creative Space Strategy Team
                </p>
                <p className="text-[12.5px] text-[#526074] mt-0.5">
                  {BRAND_INFO.phoneDisplay} · {BRAND_INFO.cityShort}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onBookCall}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full idm-btn-navy text-[13px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  Book discovery call
                </button>
                <a
                  href={buildWhatsAppUrl('Hi IDM Creative Space, I have a quick question about your social media packages.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#092344]/15 text-[13px] font-semibold text-[#092344] hover:border-[#092344]/35 active:scale-[0.96] transition-[border-color,transform] duration-150"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#20593B]" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Expandable Accordion */}
          <div className="lg:col-span-7 space-y-2">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.num}
                  className={`transition-colors duration-200 ${
                    isOpen
                      ? 'rounded-[20px] bg-[#F7F5EF] border border-[#092344]/[0.08]'
                      : 'border-b border-[#092344]/[0.08]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left group cursor-pointer rounded-[20px]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif-editorial italic text-[16px] shrink-0 transition-colors duration-150 ${
                          isOpen ? 'text-[#132C68]' : 'text-[#526074]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-[16px] md:text-[17px] font-semibold tracking-tight text-[#092344] group-hover:text-[#132C68] transition-colors duration-150">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#092344] text-[#FFD21E]'
                          : 'bg-[#F7F5EF] text-[#092344] group-hover:bg-[#092344]/10'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.26, ease: IDM_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pl-[52px] pr-8 text-[14.5px] text-[#526074] leading-relaxed max-w-prose">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
