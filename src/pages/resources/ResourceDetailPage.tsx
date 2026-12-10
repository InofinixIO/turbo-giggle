import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Play,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { ModalType } from '../../types';
import {
  ResourceBlock,
  ResourceItem,
  getResource,
  getResourcePath,
  getResources
} from '../../data/resourcesData';
import { ResourceLink } from '../../components/resources/ResourceLink';
import { YouTubeLite } from '../../components/resources/YouTubeLite';

interface ResourceDetailPageProps {
  type: 'guide' | 'video' | 'case-study';
  itemSlug: string;
  onOpenModal: (type: ModalType) => void;
}

const DEFAULT_ROBOTS_CONTENT =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function toIsoDuration(duration?: string): string | undefined {
  if (!duration) return undefined;
  const parts = duration.split(':').map((n) => Number.parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return undefined;
  if (parts.length === 2) {
    return `PT${parts[0]}M${parts[1]}S`;
  }
  if (parts.length === 3) {
    return `PT${parts[0]}H${parts[1]}M${parts[2]}S`;
  }
  return undefined;
}

function buildResourceJsonLd(item: ResourceItem): Record<string, unknown> {
  if (item.type === 'video') {
    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: item.title,
      description: item.summary,
      thumbnailUrl: item.youtubeId
        ? `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`
        : 'https://www.cocoonmail.com/favicon.png',
      uploadDate: item.publishedAt
    };
    const isoDuration = toIsoDuration(item.duration);
    if (isoDuration) {
      schema.duration = isoDuration;
    }
    if (item.youtubeId) {
      schema.embedUrl = `https://www.youtube-nocookie.com/embed/${item.youtubeId}`;
    }
    return schema;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: item.summary,
    datePublished: item.publishedAt,
    dateModified: item.updatedAt || item.publishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'Cocoonmail'
    }
  };
}

export const ResourceDetailPage: React.FC<ResourceDetailPageProps> = ({
  type,
  itemSlug,
  onOpenModal
}) => {
  const item = getResource(type, itemSlug);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    setShowTranscript(false);
  }, [type, itemSlug]);

  useEffect(() => {
    if (!item || typeof document === 'undefined') return;

    const scriptId = 'resource-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildResourceJsonLd(item));

    let robotsEl = document.querySelector('meta[name="robots"]');
    const previousRobots = robotsEl?.getAttribute('content') || DEFAULT_ROBOTS_CONTENT;
    if (item.isSample) {
      if (!robotsEl) {
        robotsEl = document.createElement('meta');
        robotsEl.setAttribute('name', 'robots');
        document.head.appendChild(robotsEl);
      }
      robotsEl.setAttribute('content', 'noindex, nofollow');
    }

    return () => {
      const existingScript = document.getElementById(scriptId);
      if (existingScript) {
        existingScript.remove();
      }
      const existingRobots = document.querySelector('meta[name="robots"]');
      if (existingRobots && item.isSample) {
        existingRobots.setAttribute('content', previousRobots);
      }
    };
  }, [item]);

  if (!item) {
    return null;
  }

  const parentLabel =
    type === 'guide'
      ? 'Guides'
      : type === 'video'
        ? 'Videos'
        : 'Case studies';
  const parentHref =
    type === 'guide'
      ? '/resources/guides'
      : type === 'video'
        ? '/resources/videos'
        : '/resources/case-studies';
  const displayDate = item.updatedAt || item.publishedAt;

  const sidebarCta = (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white p-6 space-y-4 shadow-lg">
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-semibold">
        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Cocoonmail Platform</span>
      </div>
      <h2 className="text-lg font-bold leading-snug">
        Launch Email, WhatsApp &amp; AI in one workspace
      </h2>
      <p className="text-sm text-blue-100 leading-relaxed">
        Start building automated customer journeys and conversational commerce with zero setup fees.
      </p>
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => onOpenModal('start-free')}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          <span>Start Free</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onOpenModal('book-demo')}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          Book a Demo
        </button>
      </div>
    </div>
  );

  const renderGuideBlock = (block: ResourceBlock, idx: number) => {
    if (block.kind === 'h2') {
      return (
        <h2
          key={block.id}
          id={block.id}
          className="scroll-mt-24 text-2xl font-extrabold text-slate-900 tracking-tight pt-6 pb-2"
        >
          {block.text}
        </h2>
      );
    }

    if (block.kind === 'p') {
      return (
        <p key={idx} className="text-base text-slate-700 leading-relaxed pb-4">
          {block.text}
        </p>
      );
    }

    if (block.kind === 'ul') {
      return (
        <ul key={idx} className="list-disc pl-6 space-y-2 text-base text-slate-700 leading-relaxed pb-5">
          {block.items.map((bullet, bulletIdx) => (
            <li key={bulletIdx}>{bullet}</li>
          ))}
        </ul>
      );
    }

    return (
      <div
        key={idx}
        className="my-6 rounded-2xl bg-blue-50/70 border border-blue-200 p-6 space-y-3"
      >
        <h3 className="text-lg font-bold text-slate-900">{block.title}</h3>
        <p className="text-sm text-slate-700 leading-relaxed">{block.text}</p>
        {block.cta && (
          block.cta.href === '#start-free' ? (
            <button
              type="button"
              onClick={() => onOpenModal('start-free')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>{block.cta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <ResourceLink
              href={block.cta.href}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>{block.cta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </ResourceLink>
          )
        )}
      </div>
    );
  };

  if (type === 'video') {
    const moreVideos = getResources('video')
      .filter((v) => v.slug !== item.slug)
      .slice(0, 3);

    return (
      <div className="pt-28 pb-20 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-6">
            <ResourceLink
              href="/resources"
              className="inline-flex items-center min-h-[44px] font-medium hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Resources
            </ResourceLink>
            <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <ResourceLink
              href={parentHref}
              className="inline-flex items-center min-h-[44px] font-medium hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              {parentLabel}
            </ResourceLink>
          </nav>

          {/* Header */}
          <header className="max-w-4xl mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Video</span>
              </span>
              {item.isSample && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold">
                  Sample item
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <span className="font-semibold text-blue-700">{item.category}</span>
              {item.duration && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <span>{item.duration}</span>
                </span>
              )}
              {item.level && <span>{item.level}</span>}
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>Updated {displayDate}</span>
              </span>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-8">
              <YouTubeLite youtubeId={item.youtubeId} title={item.title} />

              <section aria-labelledby="about-video-heading" className="space-y-3">
                <h2 id="about-video-heading" className="text-2xl font-extrabold text-slate-900">
                  About this video
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">{item.summary}</p>
              </section>

              {item.chapters && item.chapters.length > 0 && (
                <section aria-labelledby="chapters-heading" className="space-y-4">
                  <h2 id="chapters-heading" className="text-2xl font-extrabold text-slate-900">
                    Chapters
                  </h2>
                  <div className="rounded-2xl border border-slate-200 divide-y divide-slate-200 bg-slate-50/50">
                    {item.chapters.map((chapter, idx) => (
                      <div key={idx} className="flex items-center gap-4 px-5 py-3.5 text-sm">
                        <span className="font-mono font-semibold text-blue-700 shrink-0">
                          {chapter.time}
                        </span>
                        <span className="font-medium text-slate-800">{chapter.title}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {item.transcript && item.transcript.length > 0 && (
                <section aria-labelledby="transcript-heading" className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 id="transcript-heading" className="text-2xl font-extrabold text-slate-900">
                      Transcript
                    </h2>
                    <button
                      type="button"
                      aria-expanded={showTranscript}
                      onClick={() => setShowTranscript((prev) => !prev)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <span>{showTranscript ? 'Hide full transcript' : 'Show full transcript'}</span>
                      {showTranscript ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {showTranscript && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
                      {item.transcript.map((para, idx) => (
                        <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {sidebarCta}

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">More videos</h2>
                <div className="space-y-3">
                  {moreVideos.map((video) => (
                    <ResourceLink
                      key={video.slug}
                      href={getResourcePath(video)}
                      className="block p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <div className="text-xs font-semibold text-blue-700 mb-1">
                        {video.category}{video.duration ? ` · ${video.duration}` : ''}
                      </div>
                      <div className="text-sm font-bold text-slate-900 leading-snug">
                        {video.title}
                      </div>
                    </ResourceLink>
                  ))}
                </div>
                <ResourceLink
                  href="/resources"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  <span>View all resources</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </ResourceLink>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // Guide Detail Layout
  const headings = (item.body ?? []).filter(
    (block): block is Extract<ResourceBlock, { kind: 'h2' }> => block.kind === 'h2'
  );
  const relatedItems = getResources()
    .filter((candidate) => !(candidate.type === item.type && candidate.slug === item.slug))
    .slice(0, 3);

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-6">
          <ResourceLink
            href="/resources"
            className="inline-flex items-center min-h-[44px] font-medium hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            Resources
          </ResourceLink>
          <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          <ResourceLink
            href={parentHref}
            className="inline-flex items-center min-h-[44px] font-medium hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            {parentLabel}
          </ResourceLink>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Column */}
          <article className="lg:col-span-8">
            <div className="max-w-[720px]">
              <header className="mb-8 pb-8 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${
                      type === 'case-study'
                        ? 'bg-violet-50 text-violet-700 border-violet-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}
                  >
                    {type === 'case-study' ? (
                      <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{type === 'case-study' ? 'Case study' : 'Guide'}</span>
                  </span>
                  {item.isSample && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold">
                      Sample item
                    </span>
                  )}
                  <span className="text-xs font-semibold text-blue-700">{item.category}</span>
                  {item.readTime && (
                    <span className="text-xs font-medium text-slate-600">· {item.readTime}</span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
                  {item.title}
                </h1>

                <p className="text-lg text-slate-600 leading-relaxed">{item.summary}</p>
              </header>

              <div>
                {(item.body ?? []).map((block, idx) => renderGuideBlock(block, idx))}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {headings.length > 0 && (
              <nav
                aria-label="On this page"
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-3"
              >
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  On this page
                </h2>
                <ul className="space-y-1">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="inline-flex items-center min-h-[44px] text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Keep reading</h2>
              <div className="space-y-3">
                {relatedItems.map((rel) => (
                  <ResourceLink
                    key={`${rel.type}-${rel.slug}`}
                    href={getResourcePath(rel)}
                    className="block p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="text-xs font-semibold text-blue-700 mb-1">
                      {rel.type === 'guide' ? 'Guide' : rel.type === 'video' ? 'Video' : 'Case study'} · {rel.category}
                    </div>
                    <div className="text-sm font-bold text-slate-900 leading-snug">
                      {rel.title}
                    </div>
                  </ResourceLink>
                ))}
              </div>
              <ResourceLink
                href="/resources"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                <span>View all resources</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ResourceLink>
            </div>

            {sidebarCta}
          </aside>
        </div>
      </div>
    </div>
  );
};
