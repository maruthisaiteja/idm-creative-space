import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { INSIGHT_BRIEFS } from '../data/catalogueData';
import { ArchitecturalKicker } from '../components/craft/CraftPrimitives';
import type { AppRoute } from '../components/Navbar';

interface InsightsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate }) => {
  const [openSlug, setOpenSlug] = useState<string>(INSIGHT_BRIEFS[0].slug);

  return (
    <div className="pt-28 pb-24 px-5 md:px-10 idm-paper-surface">
      <div className="mx-auto max-w-[1120px]">
        <div className="pb-10 border-b border-[#092344]/10">
          <ArchitecturalKicker index="Notes" label="Field Guides" className="mb-3" />
          <h1
            className="font-display font-medium text-[#092344] tracking-[-0.035em] leading-[1.04]"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)' }}
          >
            Insights &amp;{' '}
            <span className="font-editorial italic font-normal">growth notes</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] text-[#526074] leading-relaxed">
            Practical guides on AI search readiness, automation speed, and measurable creative systems.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {INSIGHT_BRIEFS.map((article) => {
            const expanded = openSlug === article.slug;
            return (
              <article key={article.slug} className="rounded-[24px] idm-card-surface p-6 sm:p-8">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenSlug(expanded ? '' : article.slug)}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[12px] font-mono-tabular text-[#5D6C80]">
                      <span>{article.topic}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl sm:text-2xl font-medium text-[#092344]">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-[15px] text-[#526074] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#092344]/14 bg-[#F7F5EF] transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                {expanded && (
                  <div className="mt-6 pt-5 border-t border-[#092344]/10">
                    <ul className="space-y-2.5 text-[14.5px] text-[#092344]">
                      {article.takeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD21E]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'contact' })}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#092344] hover:underline underline-offset-4 decoration-[#FFD21E]"
                      >
                        <span>Apply this framework with our team</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
