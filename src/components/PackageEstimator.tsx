import React, { useState } from 'react';
import { Plus, Minus, Check, MessageCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  PRICING_PLANS,
  ADDON_ITEMS,
  PAID_AD_TIERS,
  formatInr,
  buildWhatsAppUrl,
  type PricingPlan,
} from '../data/idmData';

interface PackageEstimatorProps {
  onProceedToContact: (summary: { planName: string; details: string }) => void;
}

export function PackageEstimator({ onProceedToContact }: PackageEstimatorProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<PricingPlan['id']>('growth');
  const [threeMonthGrowthOffer, setThreeMonthGrowthOffer] = useState(true);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [customQuotes, setCustomQuotes] = useState<Record<string, boolean>>({});
  const [adTierId, setAdTierId] = useState<(typeof PAID_AD_TIERS)[number]['id']>('small');

  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];
  const adTier = PAID_AD_TIERS.find((t) => t.id === adTierId) || PAID_AD_TIERS[1];

  const basePrice =
    selectedPlan.id === 'growth' && threeMonthGrowthOffer
      ? Math.round(selectedPlan.priceInr * 0.8)
      : selectedPlan.priceInr;

  const addonsEstimate = ADDON_ITEMS.reduce((sum, item) => {
    if (item.estimateInr === null) return sum;
    return sum + (quantities[item.id] || 0) * item.estimateInr;
  }, 0);

  const selectedQuotedNames = ADDON_ITEMS.filter(
    (item) => item.estimateInr === null && customQuotes[item.id]
  ).map((item) => item.name);

  const selectedQuantifiedNames = ADDON_ITEMS.filter(
    (item) => item.estimateInr !== null && (quantities[item.id] || 0) > 0
  ).map((item) => `${quantities[item.id]}× ${item.name}`);

  const totalEstimate = basePrice + addonsEstimate;

  const updateQty = (id: string, delta: number, max: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, Math.min(max, (prev[id] || 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const toggleQuoted = (id: string) => {
    setCustomQuotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const summaryParts = [
    `Package: ${selectedPlan.name} (${formatInr(basePrice)}/mo${
      selectedPlan.id === 'growth' && threeMonthGrowthOffer ? ' incl. 20% Month-1 launch offer' : ''
    })`,
    selectedQuantifiedNames.length > 0 ? `Add-ons: ${selectedQuantifiedNames.join(', ')}` : null,
    selectedQuotedNames.length > 0 ? `Custom quote add-ons: ${selectedQuotedNames.join(', ')}` : null,
    `Direct Ad Budget: ${adTier.label}`,
  ].filter(Boolean);

  const summaryText = summaryParts.join(' | ');
  const waHref = buildWhatsAppUrl(
    `Hi IDM Creative Space, I’d like to discuss this plan estimate: ${summaryText}`
  );

  return (
    <div className="rounded-[32px] bg-[#F7F5EF] border border-[#092344]/[0.08] p-5 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#092344]/[0.08]">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#132C68]">
            <Sparkles className="w-3.5 h-3.5 text-[#F2B705]" />
            <span>Interactive Plan &amp; Add-On Builder</span>
          </p>
          <h3 className="mt-1.5 text-[24px] md:text-[30px] font-semibold tracking-tight text-[#092344]">
            Customize your monthly scope &amp; ad budget
          </h3>
          <p className="mt-1 text-[14px] text-[#526074] max-w-2xl">
            Combine a core package with pay-as-you-go extras and see your separate direct-to-platform ad budget clearly—GST extra as applicable.
          </p>
        </div>

        <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white border border-[#092344]/[0.08] text-[12.5px] font-semibold text-[#092344] cursor-pointer shrink-0 select-none">
          <input
            type="checkbox"
            checked={threeMonthGrowthOffer}
            onChange={(e) => setThreeMonthGrowthOffer(e.target.checked)}
            className="w-4 h-4 accent-[#092344] rounded cursor-pointer"
          />
          <span>20% off Month 1 (3-mo Growth)</span>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Step 1 Base Plan + Step 2 Add-Ons + Step 3 Paid Ad Spend */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Select Base Plan */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#092344] mb-2.5">
              1. Choose core monthly package
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="Core monthly package">
              {PRICING_PLANS.map((plan) => {
                const active = selectedPlanId === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`rounded-2xl p-3.5 text-left border transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] cursor-pointer ${
                      active
                        ? 'bg-[#092344] text-white border-[#092344] shadow-md'
                        : 'bg-white text-[#092344] border-[#092344]/[0.08] hover:border-[#092344]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold">{plan.name}</span>
                      {plan.popular && (
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            active ? 'bg-[#FFD21E] text-[#092344]' : 'bg-[#FFF6CF] text-[#092344]'
                          }`}
                        >
                          Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-[18px] font-semibold font-mono-tabular ${
                        active ? 'text-[#FFD21E]' : 'text-[#092344]'
                      }`}
                    >
                      {plan.price}
                      <span className={`text-[11px] font-normal ${active ? 'text-white/70' : 'text-[#526074]'}`}>
                        /mo
                      </span>
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Pay-as-you-go Add-ons */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#092344] mb-2.5">
              2. Pay-as-you-go add-ons (optional)
            </p>
            <div className="space-y-2">
              {ADDON_ITEMS.map((item) => {
                const qty = quantities[item.id] || 0;
                const isQuotedSelected = !!customQuotes[item.id];
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#092344]/[0.07] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-[13.5px] font-semibold text-[#092344]">
                          {item.name}
                        </span>
                        <span className="text-[12px] font-mono-tabular font-semibold text-[#132C68]">
                          {item.rateLabel}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#526074] mt-0.5">{item.note}</p>
                    </div>

                    {item.estimateInr !== null ? (
                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1, item.maxQty)}
                          disabled={qty === 0}
                          aria-label={`Remove ${item.name}`}
                          className="w-10 h-10 rounded-full border border-[#092344]/15 bg-[#F7F5EF] text-[#092344] flex items-center justify-center disabled:opacity-35 hover:bg-[#092344] hover:text-white active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-[13.5px] font-semibold font-mono-tabular text-[#092344]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1, item.maxQty)}
                          disabled={qty >= item.maxQty}
                          aria-label={`Add ${item.name}`}
                          className="w-10 h-10 rounded-full border border-[#092344]/15 bg-[#F7F5EF] text-[#092344] flex items-center justify-center hover:bg-[#092344] hover:text-white active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleQuoted(item.id)}
                        aria-pressed={isQuotedSelected}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-semibold border transition-colors duration-150 active:scale-[0.96] cursor-pointer ${
                          isQuotedSelected
                            ? 'bg-[#092344] text-[#FFD21E] border-[#092344]'
                            : 'bg-[#F7F5EF] text-[#092344] border-[#092344]/12 hover:border-[#092344]/30'
                        }`}
                      >
                        {isQuotedSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        <span>{isQuotedSelected ? 'Included in quote' : 'Add to quote'}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Direct Platform Ad Budget */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#092344] mb-2.5">
              3. Monthly ad spend (paid directly by you to Meta / YouTube / LinkedIn)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PAID_AD_TIERS.map((tier) => {
                const active = adTierId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setAdTierId(tier.id)}
                    className={`rounded-2xl p-3.5 text-left border transition-[background-color,border-color] duration-150 cursor-pointer ${
                      active
                        ? 'bg-[#FFF6CF] border-[#092344]/35'
                        : 'bg-white border-[#092344]/[0.07] hover:border-[#092344]/20'
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-[#092344]">{tier.label}</p>
                    <p className="text-[11.5px] text-[#526074] mt-0.5">{tier.suggestedNote}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 5 cols: Sticky Live INR Breakdown */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-[24px] bg-[#092344] text-white p-6 md:p-7 shadow-[0_24px_56px_-24px_rgba(9,35,68,0.45)]">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/12">
            <div>
              <p className="text-[12px] text-white/65">Estimated monthly creative fee</p>
              <p className="text-[36px] font-semibold font-mono-tabular tracking-tight text-[#FFD21E] leading-none mt-1">
                {formatInr(totalEstimate)}
                <span className="text-[13px] font-normal text-white/70 ml-1">+ GST</span>
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-white">
              {selectedPlan.name}
            </span>
          </div>

          <dl className="mt-4 space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between">
              <dt className="text-white/75">{selectedPlan.name} package</dt>
              <dd className="font-mono-tabular font-semibold">
                {formatInr(basePrice)}
                {selectedPlan.id === 'growth' && threeMonthGrowthOffer && (
                  <span className="ml-1.5 text-[11px] text-[#FFD21E]">(-20% Mo 1)</span>
                )}
              </dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-white/75">Pay-as-you-go add-ons (est.)</dt>
              <dd className="font-mono-tabular font-semibold">{formatInr(addonsEstimate)}</dd>
            </div>

            {selectedQuotedNames.length > 0 && (
              <div className="rounded-xl bg-white/8 px-3 py-2 text-[12px] text-[#FFD21E]">
                Custom quote requested: {selectedQuotedNames.join(', ')}
              </div>
            )}

            <div className="pt-2.5 border-t border-white/12 flex items-start justify-between gap-3">
              <dt className="text-white/75">Direct platform ad budget</dt>
              <dd className="text-right font-mono-tabular font-semibold text-white">
                {adTier.range}
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-[11.5px] text-white/65 leading-relaxed">
            Ad spend is paid directly to the ad platform—never bundled into IDM’s fee. Growth &amp; Premium include setup and optimization; management fee terms above spend thresholds are confirmed upfront.
          </p>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() =>
                onProceedToContact({
                  planName: selectedPlan.name,
                  details: summaryText,
                })
              }
              className="w-full py-3 px-5 rounded-full idm-btn-gold text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Book discovery call with this plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-full bg-white/10 hover:bg-white/18 text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4 text-[#FFD21E]" />
              <span>Send estimate on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
