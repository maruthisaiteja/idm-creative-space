import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES_SHOWCASE } from '../data/catalogueData';
import { FlowVideo } from '../components/FlowVideo';
import { ArchitecturalKicker, BouncingDotTabs, TextRollLabel } from '../components/craft/CraftPrimitives';
import type { AppRoute } from '../components/Navbar';

import coffeeImg from '../assets/images/reel_bramble_coffee_1796011799288.jpg';
import fitnessImg from '../assets/images/reel_forma_fitness_1796011797679.jpg';
import skinImg from '../assets/images/reel_halcyon_skin_1796011794776.jpg';
import boutiqueImg from '../assets/images/reel_indian_boutique.jpg';
import founderImg from '../assets/images/reel_indian_founder.jpg';
import velaImg from '../assets/images/reel_vela_ugc_1796011799966.jpg';

const PORTFOLIO_SHOWCASES = [
  {
    id: 'skin-clinic-blueprint',
    category: 'Healthcare & Aesthetics',
    title: 'Clinical Skin Care Launch & Booking Loop',
    summary: 'Short-form doctor-led reels paired with local map visibility and WhatsApp appointment bots.',
    img: skinImg,
    divisions: '02 Video · 05 Local SEO · 10 WhatsApp API',
  },
  {
    id: 'handloom-d2c',
    category: 'D2C Retail & Fashion',
    title: 'Boutique Storefront & Creator Feed Engine',
    summary: 'Catalog-tagged product reels, lookbook photography, and automated cart-recovery campaigns.',
    img: boutiqueImg,
    divisions: '03 Collateral · 08 E-commerce · 15 Creators',
  },
  {
    id: 'hospitality-roastery',
    category: 'Cafés & Hospitality',
    title: 'Multi-Location Visual Identity & Local Discovery',
    summary: 'Editorial menu graphics, festival launch kits, and neighborhood Google review momentum.',
    img: coffeeImg,
    divisions: '01 Brand · 03 Menus · 13 Reviews',
  },
  {
    id: 'fitness-retention',
    category: 'Wellness & Fitness',
    title: 'Coach-Led Video Series & Trial Funnel',
    summary: 'High-retention YouTube Shorts and performance lead generation tied straight into trial bookings.',
    img: fitnessImg,
    divisions: '04 Meta Ads · 12 YouTube · 11 CRM Pipeline',
  },
  {
    id: 'executive-b2b',
    category: 'Founder Branding & B2B',
    title: 'Executive Thought Leadership & AI Search Setup',
    summary: 'Structured entity schema, LinkedIn narrative direction, and editorial studio films.',
    img: founderImg,
    divisions: '06 AI Search AEO · 09 LinkedIn · 13 PR',
  },
  {
    id: 'ugc-commerce',
    category: 'Regional Consumer UGC',
    title: 'Regional-Language Product Proof Library',
    summary: 'Multi-language video hooks produced for paid social creative testing and conversion optimization.',
    img: velaImg,
    divisions: '02 Production · 04 Performance · 15 Regional UGC',
  },
];

interface WorkPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<string>('all');
  const filterTabs = [
    { id: 'all', label: 'All Verticals' },
    ...INDUSTRIES_SHOWCASE.map((s) => ({ id: s.sector, label: s.sector })),
  ];

  const visibleCards =
    filter === 'all' ? PORTFOLIO_SHOWCASES : filterBySector(PORTFOLIO_SHOWCASES, filter);

  return (
    <div className="pt-28 pb-24 px-5 md:px-10 bg-white">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#092344]/10">
          <div className="max-w-2xl">
            <ArchitecturalKicker index="Showcase" label="Case Blueprints & Film" className="mb-3" />
            <h1
              className="font-display font-medium text-[#092344] tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)' }}
            >
              Creative craft &amp;{' '}
              <span className="font-editorial italic font-normal">integrated work</span>
            </h1>
            <p className="mt-4 text-[16px] text-[#526074] leading-relaxed">
              Concept blueprints and studio reels demonstrating how our 16 divisions connect into unified brand ecosystems.
            </p>
          </div>

          <button
            type="button"
            data-cursor-snap
            onClick={() => onNavigate({ page: 'contact' })}
            className="idm-corner-cta inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full idm-btn-primary px-6 py-3 text-[14px] font-medium"
          >
            <TextRollLabel>Discuss your project</TextRollLabel>
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Concentric 24px -> p-6 -> 14px navy showcase */}
        <div className="mt-10 rounded-[24px] idm-navy-panel p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="font-mono-tabular text-[12px] text-[#FFD21E]">
              Motion Reel &amp; Cinema Loops
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-white">
              Brand reveal &amp; motion architecture
            </h2>
            <p className="mt-3 text-[14.5px] text-white/78 leading-relaxed">
              Custom 3D brand openers, product films, and scroll-synchronized visual sequences designed cleanly for modern product launches.
            </p>
          </div>
          <div className="lg:col-span-7 overflow-hidden rounded-[12px] border border-white/15 bg-[#04132b] aspect-video">
            <FlowVideo
              src="/flows/work-anthology.mp4"
              priority
              ariaLabel="IDM Creative Space flagship studio craft anthology"
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="mt-12">
          <BouncingDotTabs
            items={filterTabs}
            activeId={filter}
            onChange={setFilter}
            layoutId="work-sector-filter"
            ariaLabel="Filter work by sector"
            variant="minimal"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCards.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-[24px] idm-card-surface p-3"
            >
              <div>
                <div className="overflow-hidden rounded-[12px] outline outline-1 -outline-offset-1 outline-black/10 aspect-[4/3]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="px-2.5 pt-4">
                  <span className="font-mono-tabular text-[12px] text-[#5D6C80]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-medium text-[#092344] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#526074] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="mx-2.5 mt-5 pt-3 border-t border-[#092344]/10 font-mono-tabular text-[12px] text-[#092344]/85">
                {item.divisions}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

function filterBySector(items: typeof PORTFOLIO_SHOWCASES, sector: string) {
  const token = sector.split(' ')[0].toLowerCase();
  const matched = items.filter((item) => item.category.toLowerCase().includes(token));
  return matched.length > 0 ? matched : items;
}
