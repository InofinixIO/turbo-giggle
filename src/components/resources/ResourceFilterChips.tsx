import React from 'react';
import { ResourceLink } from './ResourceLink';

export type HubFilter = 'all' | 'guide' | 'video' | 'case-study';

interface ResourceFilterChipsProps {
  activeFilter: HubFilter;
}

const FILTER_OPTIONS: { key: HubFilter; label: string; href: string }[] = [
  { key: 'all', label: 'All', href: '/resources' },
  { key: 'guide', label: 'Guides', href: '/resources/guides' },
  { key: 'video', label: 'Videos', href: '/resources/videos' },
  { key: 'case-study', label: 'Case studies', href: '/resources/case-studies' }
];

export const ResourceFilterChips: React.FC<ResourceFilterChipsProps> = ({ activeFilter }) => {
  return (
    <nav aria-label="Resource categories" className="flex flex-wrap items-center justify-center gap-2.5">
      {FILTER_OPTIONS.map((chip) => {
        const isActive = chip.key === activeFilter;
        return (
          <ResourceLink
            key={chip.key}
            href={chip.href}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              isActive
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/20'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/50'
            }`}
          >
            {chip.label}
          </ResourceLink>
        );
      })}
    </nav>
  );
};
