import React from 'react';
import { ArrowRight, BookOpen, Play, TrendingUp } from 'lucide-react';
import { ResourceItem, getResourcePath } from '../../data/resourcesData';
import { ResourceLink } from './ResourceLink';

interface ResourceCardProps {
  item: ResourceItem;
}

const TYPE_META = {
  guide: {
    pill: 'Guide',
    cta: 'Read guide',
    pillClass: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  video: {
    pill: 'Video',
    cta: 'Watch video',
    pillClass: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  },
  'case-study': {
    pill: 'Case study',
    cta: 'Read case study',
    pillClass: 'bg-violet-50 text-violet-700 border-violet-200'
  }
} as const;

export const ResourceCard: React.FC<ResourceCardProps> = ({ item }) => {
  const href = getResourcePath(item);
  const meta = TYPE_META[item.type];
  const secondaryMeta = item.type === 'video' ? item.level : item.readTime;

  return (
    <ResourceLink
      href={href}
      className="group rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      <div>
        {item.type === 'video' && (
          <div className="relative aspect-video bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 flex items-center justify-center overflow-hidden">
            {item.youtubeId ? (
              <img
                src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-300"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-blue-100/90 px-4 text-center">
                <div className="w-12 h-12 rounded-full bg-white/15 border border-white/25 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-blue-100">Product tutorial</span>
              </div>
            )}
            {item.youtubeId && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-600/95 shadow-lg flex items-center justify-center">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" aria-hidden="true" />
                </div>
              </div>
            )}
            {item.duration && (
              <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-slate-950/85 text-white text-xs font-mono font-semibold">
                {item.duration}
              </span>
            )}
          </div>
        )}

        <div className="p-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.pillClass}`}
              >
                {item.type === 'guide' && <BookOpen className="w-3 h-3" aria-hidden="true" />}
                {item.type === 'video' && <Play className="w-3 h-3" aria-hidden="true" />}
                {item.type === 'case-study' && <TrendingUp className="w-3 h-3" aria-hidden="true" />}
                <span>{meta.pill}</span>
              </span>
              {item.isSample && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  Sample
                </span>
              )}
            </div>
            {secondaryMeta && (
              <span className="text-xs font-medium text-slate-600">{secondaryMeta}</span>
            )}
          </div>

          <div className="text-xs font-semibold text-blue-700 mb-1.5">{item.category}</div>

          <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-2 leading-snug">
            {item.title}
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <span className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-blue-700 group-hover:text-blue-800">
          <span>{meta.cta}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </span>
      </div>
    </ResourceLink>
  );
};
