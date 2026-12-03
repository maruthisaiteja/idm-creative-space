import React from 'react';
import { Check, Minus, ShieldCheck, Sparkles, IndianRupee } from 'lucide-react';
import {
  PRICING_PLANS,
  PRICING_MATRIX,
  PRICING_FAQS,
  LAUNCH_OFFERS,
  PAID_AD_TIERS,
} from '../data/idmData';
import type { AppRoute } from '../components/Navbar';
import { Reveal } from '../components/MotionPrimitives';
import { PackageEstimator } from '../components/PackageEstimator';
import { FaqSection } from '../components/FaqSection';

interface PricingPageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const INCLUDED_PILLARS = [
  {
    title: 'Week 0 discovery & audit',
    desc: 'Goals, audience, competitors, brand assets and profile polish.',
  },
  {
    title: 'Day-25 calendar sign-off',
    desc: 'Full monthly content schedule shared early with 2 revision rounds.',
  },
  {
    title: 'Regional-language option',
    desc: 'Telugu, Hindi, Tamil and English hooks available on request.',
  },
  {
    title: 'Direct ad billing',
    desc: 'Your ad spend goes straight to Meta, Google, or LinkedIn—never marked up.',
  },
  {
    title: 'Full ownership on payment',
    desc: 'All graphics, captions and edited Reels transfer to you upon settlement.',
  },
];

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <div className="pt-12 md:pt-18 pb-10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Header */}
        <Reveal className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#132C68]">INR Packages · India 2026</p>
          <h1 className="mt-3 text-[40px] md:text-[58px] font-semibold tracking-[-0.03em] leading-[1.04] text-[#092344]">
            Simple monthly{' '}
            <span className="font-serif-editorial italic font-normal">packages</span>
          </h1>
          <p className="mt-4 text-[17px] text-[#526074] leading-relaxed">
            Start small with Starter, grow into Growth, and scale to Premium when you’re ready. Billing monthly in advance; GST extra as applicable.
          </p>
        </Reveal>

        {/* 3 Launch Offer Highlight Pills */}
        <Reveal delay={0.05} className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {LAUNCH_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="rounded-2xl bg-[#FFF6CF]/75 border border-[#092344]/[0.08] px-4 py-3.5 flex items-start gap-2.5"
            >
              <Sparkles className="w-4 h-4 text-[#132C68] shrink-0 mt-0.5" />
              <div>
                <p className="text-[13px] font-semibold text-[#092344]">
                  {offer.title}{' '}
                  <span className="font-mono-tabular text-[11px] text-[#526074]">
                    ({offer.badge})
                  </span>
                </p>
                <p className="text-[12px] text-[#526074] mt-0.5">{offer.detail}</p>
              </div>
            </div>
          ))}
        </Reveal>

        {/* 3 Pricing Tier Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <Reveal key={plan.id} delay={idx * 0.06}>
              <div
                className={`h-full rounded-[32px] p-8 flex flex-col justify-between border ${
                  plan.popular
                    ? 'bg-[#092344] text-white border-[#092344] shadow-[0_28px_64px_-28px_rgba(9,35,68,0.45)]'
                    : 'bg-white text-[#092344] border-[#092344]/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-[22px] font-semibold tracking-tight">{plan.name}</h2>
                    {plan.popular && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFD21E] text-[#092344] text-[11px] font-semibold">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className={`mt-1.5 text-[14px] ${plan.popular ? 'text-white/75' : 'text-[#526074]'}`}>
                    {plan.tagline}
                  </p>

                  <div className="mt-6 pb-6 border-b border-current/12 flex items-baseline gap-1.5">
                    <span className="text-[42px] font-semibold font-mono-tabular leading-none">
                      {plan.price}
                    </span>
                    <span className={`text-[14px] ${plan.popular ? 'text-white/70' : 'text-[#526074]'}`}>
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-[14px]">
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            plan.popular
                              ? 'bg-[#FFD21E] text-[#092344]'
                              : 'bg-[#F7F5EF] text-[#092344]'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </span>
                        <span className={plan.popular ? 'text-white/95' : 'text-[#092344]/90'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'contact', selectedPlan: plan.name })}
                    className={`w-full py-3.5 px-5 rounded-full text-[14.5px] font-semibold active:scale-[0.96] transition-[background-color,transform] duration-150 cursor-pointer ${
                      plan.popular
                        ? 'idm-btn-gold'
                        : 'idm-btn-navy'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                  {plan.footnote && (
                    <p className="mt-3 text-center text-[12px] text-[#FFD21E] font-medium">
                      {plan.footnote}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Interactive Add-Ons & Direct Ad Spend Estimator */}
        <section className="mt-16">
          <Reveal>
            <PackageEstimator
              onProceedToContact={({ planName, details }) =>
                onNavigate({
                  page: 'contact',
                  selectedPlan: planName,
                  selectedAddons: details,
                })
              }
            />
          </Reveal>
        </section>

        {/* Full Feature Comparison Table */}
        <section className="mt-20">
          <Reveal className="max-w-2xl mb-8">
            <h2 className="text-[28px] md:text-[38px] font-semibold tracking-[-0.03em] text-[#092344]">
              Compare{' '}
              <span className="font-serif-editorial italic font-normal">every plan</span>
            </h2>
            <p className="mt-2 text-[15px] text-[#526074]">
              Side-by-side breakdown across platforms, monthly output, Reels, community care, paid campaigns, and reporting.
            </p>
          </Reveal>

          <Reveal>
            <p className="sm:hidden text-[12px] font-medium text-[#526074] mb-2">
              Swipe horizontally to compare Starter, Growth &amp; Premium →
            </p>
            <div className="rounded-[28px] bg-white border border-[#092344]/[0.08] overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#092344]/[0.08]">
                    <th className="p-5 text-[13px] font-semibold text-[#526074] w-[38%]">
                      Feature
                    </th>
                    <th className="p-5 text-[14px] font-semibold text-[#092344]">
                      Starter
                      <span className="block text-[12px] font-mono-tabular font-normal text-[#526074]">
                        ₹9,999/mo
                      </span>
                    </th>
                    <th className="p-5 text-[14px] font-semibold text-[#092344] bg-[#FFF6CF]/60">
                      Growth
                      <span className="block text-[12px] font-mono-tabular font-semibold text-[#132C68]">
                        ₹24,999/mo · Recommended
                      </span>
                    </th>
                    <th className="p-5 text-[14px] font-semibold text-[#092344]">
                      Premium
                      <span className="block text-[12px] font-mono-tabular font-normal text-[#526074]">
                        ₹59,999/mo
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#092344]/[0.06] text-[14px]">
                  {PRICING_MATRIX.map((row) => {
                    const renderVal = (val: string | boolean) => {
                      if (val === true) {
                        return (
                          <span className="inline-flex w-6 h-6 rounded-full bg-[#092344] text-[#FFD21E] items-center justify-center">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                        );
                      }
                      if (val === false) {
                        return <Minus className="w-4 h-4 text-[#5B6A7E]" aria-label="Not included" />;
                      }
                      return <span className="font-mono-tabular font-medium text-[#092344]">{val}</span>;
                    };

                    return (
                      <tr key={row.label}>
                        <td className="p-5 font-medium text-[#092344]">{row.label}</td>
                        <td className="p-5">{renderVal(row.starter)}</td>
                        <td className="p-5 bg-[#FFF6CF]/30">{renderVal(row.growth)}</td>
                        <td className="p-5">{renderVal(row.premium)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        {/* Paid Ads Transparency */}
        <section className="mt-20">
          <Reveal>
            <div className="rounded-[34px] bg-[#D3E7F2]/45 border border-[#092344]/[0.08] p-8 md:p-11">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#092344]">
                  <IndianRupee className="w-4 h-4 text-[#132C68]" />
                  <span>Paid Ads Transparency</span>
                </p>
                <h2 className="mt-2.5 text-[28px] md:text-[38px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#092344]">
                  Ad spend goes straight to the{' '}
                  <span className="font-serif-editorial italic font-normal">ad platform</span>
                </h2>
                <p className="mt-3 text-[15px] text-[#092344]/80 leading-relaxed">
                  Ad spend is always paid by the client directly to Meta, Google/YouTube, or LinkedIn and is never included in the monthly package fee. Growth and Premium include campaign setup and optimization; any management fee above a spend threshold is confirmed in writing upfront.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                {PAID_AD_TIERS.slice(1).map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-2xl bg-white p-5 border border-[#092344]/[0.07]"
                  >
                    <p className="text-[12px] font-mono-tabular font-semibold text-[#132C68]">
                      {tier.range}
                    </p>
                    <h3 className="mt-1 text-[16px] font-semibold text-[#092344]">{tier.label}</h3>
                    <p className="mt-1.5 text-[13px] text-[#526074] leading-relaxed">
                      {tier.suggestedNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Every Plan & Engagement Includes */}
        <section className="mt-20">
          <h2 className="text-[24px] font-semibold tracking-tight text-[#092344] mb-6">
            Workflow &amp; terms highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INCLUDED_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-[22px] bg-white border border-[#092344]/[0.08] p-5"
              >
                <h3 className="text-[15px] font-semibold text-[#092344]">{item.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-[#526074] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Honest Standards Card */}
        <section className="mt-16">
          <Reveal>
            <div className="rounded-[34px] bg-[#CFE8DA]/55 border border-[#092344]/[0.08] p-8 md:p-11">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#092344]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Our Commitment</span>
                </p>
                <h2 className="mt-3 text-[28px] md:text-[38px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#092344]">
                  Deliverables and reporting guaranteed—{' '}
                  <span className="font-serif-editorial italic font-normal">never fake followers</span>
                </h2>
                <p className="mt-3.5 text-[15.5px] text-[#092344]/85 leading-relaxed">
                  We recommend a 3-month minimum sprint so creative testing and audience growth compound (1-month trial available at a premium), with 30 days’ written notice afterwards.
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* Pricing FAQ */}
      <FaqSection
        title="Pricing,"
        italicWord="explained"
        subtitle="Clear answers on INR billing, add-ons, ad spend, and terms."
        faqs={PRICING_FAQS}
        onBookCall={() => onNavigate({ page: 'contact' })}
      />
    </div>
  );
}
