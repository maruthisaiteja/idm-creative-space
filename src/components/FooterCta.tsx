import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, Check, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { BRAND_INFO, MEDIA, buildWhatsAppUrl, type PlatformKey } from '../data/idmData';
import type { AppRoute } from './Navbar';
import {
  IdmMark,
  IdmSpark,
  ResilientImage,
  PlatformIcon,
  Reveal,
} from './MotionPrimitives';
import { IDM_SPRING } from '../data/motionTokens';

interface FooterCtaProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const CLOSING_REELS = [
  { id: 'c1', image: MEDIA.skincare, label: 'Reels', rotate: -10, y: 34, slug: 'aarohi-botanicals' },
  { id: 'c2', image: MEDIA.coffee, label: 'Local', rotate: -5, y: 12, slug: 'deccan-filter-co' },
  { id: 'c3', image: MEDIA.boutique, label: 'Shop', rotate: 0, y: -6, featured: true, slug: 'kaveri-looms' },
  { id: 'c4', image: MEDIA.founder, label: 'B2B', rotate: 5, y: 12, slug: 'kalam-advisory' },
  { id: 'c5', image: MEDIA.fitness, label: 'Shorts', rotate: 10, y: 34, slug: 'aarohi-botanicals' },
];

const SOCIAL_PLATFORMS: PlatformKey[] = [
  'Instagram Reels',
  'YouTube Shorts',
  'Facebook',
  'LinkedIn',
  'X',
];

export function FooterCta({ onNavigate }: FooterCtaProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const fanRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: fanRef,
    offset: ['start end', 'end start'],
  });
  const fanRise = useTransform(scrollYProgress, [0, 0.7], [36, -12]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid work email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="pt-12 pb-16 overflow-x-clip">
      {/* Centered Editorial Closing CTA */}
      <section className="max-w-[1120px] mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <div className="flex justify-center mb-2">
            <IdmSpark className="w-4 h-4" />
          </div>
          <h2 className="text-[38px] sm:text-[50px] md:text-[60px] font-semibold tracking-[-0.03em] leading-[1.03] text-[#092344] max-w-2xl mx-auto">
            Turn your social feed into a{' '}
            <span className="font-serif-editorial italic font-normal">steady source</span> of customers
          </h2>
          <p className="mt-5 text-[16px] text-[#526074] leading-relaxed max-w-lg mx-auto">
            Start with a free social media audit (first 10 clients), pick Starter, Growth, or Premium, and let IDM Creative Space handle the rest.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full idm-btn-navy text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Week 0 discovery call
            </button>
            <a
              href={buildWhatsAppUrl('Hi IDM Creative Space, I would like to claim a free social media audit.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFF6CF] border border-[#092344]/15 text-[#092344] text-[13.5px] font-semibold hover:bg-[#FFD21E]/60 active:scale-[0.96] transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="w-4 h-4 text-[#20593B]" />
              <span>WhatsApp {BRAND_INFO.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Arched 5-Reel Fan Peeking Behind Floating Frosted Glass Footer Card */}
      <div ref={fanRef} className="relative max-w-[1140px] mx-auto px-5 md:px-8 mt-14 md:mt-18">
        <motion.div
          style={{ y: fanRise }}
          className="relative z-10 flex items-end justify-center -space-x-6 sm:-space-x-5 md:-space-x-3 pb-2"
        >
          {/* Floating Left Bubble */}
          <div className="hidden md:block absolute left-[17%] -top-4 z-30 rounded-full bg-white border border-[#092344]/[0.1] shadow-md px-3.5 py-1.5 text-[11.5px] font-semibold text-[#092344]">
            Free audit · First 10 clients
          </div>

          {/* Floating Right Offer Pill */}
          <div className="hidden md:flex items-center gap-1.5 absolute right-[21%] -top-7 z-30 rounded-full bg-[#FFD21E] border border-white/80 shadow-md px-3.5 py-1.5 text-[11.5px] font-semibold text-[#092344]">
            <span>20% off Month 1 · Growth</span>
          </div>

          {CLOSING_REELS.map((card, i) => (
            <motion.button
              key={card.id}
              type="button"
              whileHover={{ y: card.y - 16, rotate: 0, scale: 1.05, zIndex: 40 }}
              transition={IDM_SPRING}
              style={{ rotate: card.rotate, y: card.y }}
              onClick={() => onNavigate({ page: 'case-study', slug: card.slug })}
              aria-label={`Open ${card.label} sample playbook`}
              className={`relative rounded-[22px] overflow-hidden border-[3px] border-[#092344] shadow-[0_24px_48px_-20px_rgba(9,35,68,0.38)] bg-[#092344] cursor-pointer text-left ${
                card.featured
                  ? 'w-[148px] sm:w-[178px] aspect-[3/4.6] z-20'
                  : 'w-[122px] sm:w-[156px] aspect-[3/4.4] z-10'
              } ${i === 0 || i === 4 ? 'hidden sm:block' : ''}`}
            >
              <ResilientImage
                src={card.image}
                alt="IDM Creative Space sample social media showcase"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75" />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#092344] text-[10px] font-mono-tabular font-semibold">
                <Play className="w-2 h-2 fill-current ml-0.5" />
                {card.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Floating Frosted Glass Footer Card */}
        <footer className="relative z-20 -mt-24 sm:-mt-28 rounded-[32px] bg-white/90 backdrop-blur-2xl border border-[#092344]/[0.08] shadow-[0_24px_64px_-28px_rgba(9,35,68,0.16)] px-6 py-9 md:px-11 md:py-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#092344]/[0.08]">
            {/* Newsletter Left */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <IdmMark variant="full" className="h-14 w-auto" />
              </div>
              <h3 className="text-[20px] md:text-[23px] font-semibold tracking-tight text-[#092344]">
                India Reel hooks &amp; ideas,{' '}
                <span className="font-serif-editorial italic font-normal">monthly</span>
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#526074] max-w-sm leading-relaxed">
                Regional campaign ideas, social commerce tips, and practical Indian growth breakdowns—no spam.
              </p>

              <div className="mt-4 max-w-md">
                {subscribed ? (
                  <div
                    role="status"
                    className="rounded-full bg-[#CFE8DA]/60 border border-[#092344]/[0.08] px-4 py-2.5 flex items-center gap-2.5 text-[13.5px] font-medium text-[#092344]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#092344] text-[#FFD21E] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>Subscribed to IDM Creative Space notes.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate>
                    <div className="flex items-center p-1.5 rounded-full bg-white border border-[#092344]/15 shadow-xs focus-within:border-[#092344] transition-colors">
                      <label htmlFor="footer-newsletter" className="sr-only">
                        Work email
                      </label>
                      <input
                        id="footer-newsletter"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="you@yourbrand.in"
                        className="flex-1 min-w-0 bg-transparent px-4 py-2 text-[13.5px] text-[#092344] placeholder:text-[#5B6A7E] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-full idm-btn-navy text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Subscribe
                      </button>
                    </div>
                    {error && (
                      <p role="alert" className="mt-1.5 pl-4 text-[12px] font-medium text-[#991B1B]">
                        {error}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* 3 Link & Contact Columns Right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-[12.5px] font-semibold text-[#092344] mb-3">What We Do</p>
                <ul className="space-y-2 text-[13px] text-[#526074]">
                  {[
                    'Social media management',
                    'Reels & short-form video',
                    'Branded graphics',
                    'Paid ad campaigns',
                    'Influencer outreach',
                    'Reporting & strategy',
                  ].map((label) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'home' }, 'services')}
                        className="hover:text-[#092344] transition-colors text-left cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[12.5px] font-semibold text-[#092344] mb-3">Explore</p>
                <ul className="space-y-2 text-[13px] text-[#526074]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'pricing' })}
                      className="hover:text-[#092344] transition-colors cursor-pointer"
                    >
                      INR Packages &amp; Estimator
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'results' })}
                      className="hover:text-[#092344] transition-colors cursor-pointer"
                    >
                      Sample Playbooks
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'contact' })}
                      className="hover:text-[#092344] transition-colors cursor-pointer"
                    >
                      Free Audit &amp; Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[12.5px] font-semibold text-[#092344] mb-3">Studio &amp; Contact</p>
                <ul className="space-y-2.5 text-[13px] text-[#526074]">
                  <li>
                    <a
                      href={`tel:${BRAND_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 hover:text-[#092344] transition-colors font-mono-tabular"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#132C68] shrink-0" />
                      <span>{BRAND_INFO.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="inline-flex items-center gap-2 hover:text-[#092344] transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#132C68] shrink-0" />
                      <span>{BRAND_INFO.email}</span>
                    </a>
                  </li>
                  <li className="flex items-start gap-2 leading-snug">
                    <MapPin className="w-3.5 h-3.5 text-[#132C68] shrink-0 mt-0.5" />
                    <span>{BRAND_INFO.addressFull}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal + Platform Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#526074]">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="inline-flex items-center gap-2 text-[#092344] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <IdmMark variant="mark" className="w-6 h-6 shrink-0" />
              <span className="font-semibold text-[14px] whitespace-nowrap">{BRAND_INFO.name}</span>
            </button>

            <p>© 2026 {BRAND_INFO.name}, Shamshabad, Hyderabad. All rights reserved.</p>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'legal', doc: 'privacy' })}
                  className="hover:text-[#092344] transition-colors cursor-pointer"
                >
                  Privacy
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'legal', doc: 'terms' })}
                  className="hover:text-[#092344] transition-colors cursor-pointer"
                >
                  Terms
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'legal', doc: 'cookies' })}
                  className="hover:text-[#092344] transition-colors cursor-pointer"
                >
                  Cookies
                </button>
              </div>

              <div className="hidden md:flex items-center gap-2">
                {SOCIAL_PLATFORMS.map((platform) => (
                  <button
                    key={platform}
                    type="button"
                    aria-label={`View ${platform} playbooks`}
                    onClick={() => onNavigate({ page: 'results' })}
                    className="w-9 h-9 rounded-full border border-[#092344]/12 flex items-center justify-center text-[#526074] hover:text-[#092344] hover:border-[#092344]/35 transition-colors cursor-pointer"
                  >
                    <PlatformIcon platform={platform} className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
