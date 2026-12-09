import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { AppRoute } from '../components/Navbar';

interface LegalPageProps {
  doc: 'privacy' | 'terms';
  onNavigate: (route: AppRoute) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ doc, onNavigate }) => {
  return (
    <div className="pt-28 pb-24 px-5 md:px-10 bg-white">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium text-[#526074] hover:text-[#092344]"
        >
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </button>

        <h1 className="mt-6 font-display text-3xl sm:text-4xl font-semibold text-[#092344]">
          {doc === 'privacy' ? 'Privacy Policy' : 'Terms of Engagement'}
        </h1>

        <div className="mt-8 space-y-5 text-[15px] text-[#526074] leading-relaxed">
          {doc === 'privacy' ? (
            <>
              <p>
                IDM Creative Space respects business confidentiality across every proposal, audit, and growth engagement. Information shared through brief builders is used solely to prepare consultation scopes.
              </p>
              <p>
                Ad accounts, CRM workspaces, analytics properties, and software integrations remain owned directly by each client organization.
              </p>
            </>
          ) : (
            <>
              <p>
                Deliverables, timelines, revision cycles, and specialist responsibilities are defined in each formal client proposal prior to commencement.
              </p>
              <p>
                Paid advertising budgets, marketplace platform charges, third-party SaaS subscriptions, and external print vendor fees are billed separately from studio execution retainers.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
