import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../data/idmData';
import type { AppRoute } from '../components/Navbar';

interface LegalPageProps {
  doc: 'privacy' | 'terms' | 'cookies';
  onNavigate: (route: AppRoute) => void;
}

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated November 2026',
    sections: [
      {
        heading: '01. Information we collect',
        body: `When you request a free social media audit, book a discovery call, or subscribe to notes from ${BRAND_INFO.name}, we collect only the contact details you submit—such as your name, WhatsApp number, email address, social handle, and optional campaign notes.`,
      },
      {
        heading: '02. How we use it',
        body: 'We use your social handle to prepare your profile audit and your contact information strictly to schedule your discovery call, share package proposals, or send updates you opted into. We never sell or rent your data.',
      },
      {
        heading: '03. Contact & deletion requests',
        body: `You can opt out or request deletion of your enquiry data anytime by writing to ${BRAND_INFO.email} or contacting our studio at ${BRAND_INFO.phoneDisplay}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated November 2026',
    sections: [
      {
        heading: '01. Commitment & billing',
        body: 'A minimum commitment of 3 months is recommended so organic and paid growth compounds over time (a 1-month trial may be offered at a premium). Payment is monthly in advance, and GST is charged extra as applicable.',
      },
      {
        heading: '02. Client approvals & deliverables',
        body: 'Clients provide account access, brand assets, and timely approvals (content calendars approved by Day 25 of the previous month, with 2 revision rounds included per piece); delays in approvals may shift deliverable timelines.',
      },
      {
        heading: '03. Performance & transparency',
        body: `${BRAND_INFO.name} makes no guarantees of fixed follower counts or likes. Instead, we commit strictly to agreed deliverables, creative quality, transparent reporting, and ongoing optimization toward leads and engagement. Ad spend is paid directly to the ad platform by the client.`,
      },
      {
        heading: '04. Ownership & notice period',
        body: `Content ownership transfers to the client upon full payment; ${BRAND_INFO.name} may showcase completed work in its portfolio unless the client opts out. Either party may terminate after the minimum term with 30 days' written notice.`,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Last updated November 2026',
    sections: [
      {
        heading: '01. Essential storage',
        body: 'We use minimal browser functionality strictly to support smooth navigation and form interactions while you browse the IDM Creative Space website.',
      },
      {
        heading: '02. Enquiries & external links',
        body: 'Clicking WhatsApp enquiry links opens WhatsApp externally with your chosen estimate summary; no invasive third-party advertising trackers are embedded here.',
      },
    ],
  },
};

export function LegalPage({ doc, onNavigate }: LegalPageProps) {
  const data = LEGAL_CONTENT[doc];

  return (
    <div className="pt-12 md:pt-18 pb-20">
      <div className="max-w-[780px] mx-auto px-5 md:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#526074] hover:text-[#092344] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </button>

        <p className="text-[13px] font-mono-tabular text-[#526074]">
          {BRAND_INFO.name} · {data.updated}
        </p>
        <h1 className="mt-2 text-[36px] md:text-[48px] font-semibold tracking-[-0.03em] text-[#092344]">
          {data.title}
        </h1>

        <div className="mt-10 space-y-8 border-t border-[#092344]/[0.08] pt-8">
          {data.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-[19px] font-semibold text-[#092344]">{sec.heading}</h2>
              <p className="mt-2.5 text-[15.5px] text-[#526074] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#F7F5EF] border border-[#092344]/[0.08] p-5 text-[13.5px] text-[#526074]">
          <strong className="text-[#092344]">{BRAND_INFO.name}</strong> · {BRAND_INFO.addressFull} ·{' '}
          {BRAND_INFO.email} · {BRAND_INFO.phoneDisplay}
        </div>
      </div>
    </div>
  );
}
