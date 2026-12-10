import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ModalType } from '../../types';
import { getResources } from '../../data/resourcesData';
import { HubFilter, ResourceFilterChips } from './ResourceFilterChips';
import { ResourceCard } from './ResourceCard';

interface ResourcesHubProps {
  activeFilter: HubFilter;
  onOpenModal: (type: ModalType) => void;
}

const HUB_COPY: Record<HubFilter, { badge: string; heading: string; description: string }> = {
  all: {
    badge: 'Cocoonmail Resources Hub',
    heading: 'Guides, Video Walkthroughs & Case Studies',
    description:
      'Practical playbooks, product tutorials, and workflow breakdowns for Email deliverability, WhatsApp Cloud API, and conversational commerce.'
  },
  guide: {
    badge: 'Growth Knowledge & Best Practices',
    heading: 'Guides, Benchmarks & Best Practices',
    description:
      'Step-by-step playbooks on WhatsApp commerce, domain authentication, and cross-channel lifecycle automation.'
  },
  video: {
    badge: 'Product Walkthroughs & Tutorials',
    heading: 'Video Tutorials & Product Walkthroughs',
    description:
      'Focused video sessions showing how to launch WhatsApp campaigns, build automation flows, and sync product catalogs.'
  },
  'case-study': {
    badge: 'Customer Stories & Playbooks',
    heading: 'Case Studies & Implementation Workflows',
    description:
      'Practical workflow breakdowns across WhatsApp reorders, email migrations, and unified shared inbox operations.'
  }
};

export const ResourcesHub: React.FC<ResourcesHubProps> = ({ activeFilter, onOpenModal }) => {
  const copy = HUB_COPY[activeFilter];
  const items = getResources(activeFilter === 'all' ? undefined : activeFilter);

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            {copy.heading}
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">{copy.description}</p>
        </div>

        {/* Filter Chips */}
        <div className="mb-12">
          <ResourceFilterChips activeFilter={activeFilter} />
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {items.map((item) => (
            <ResourceCard key={`${item.type}-${item.slug}`} item={item} />
          ))}
        </div>

        {/* Closing CTA Band */}
        <section
          aria-label="Get started with Cocoonmail"
          className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl"
        >
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Put these workflows to work in one workspace
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Connect your sending domain, official WhatsApp Business API, and product catalog with zero setup fees.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('start-free')}
              className="min-h-[44px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <span>Start Free</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('book-demo')}
              className="min-h-[44px] px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Book a Demo
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
