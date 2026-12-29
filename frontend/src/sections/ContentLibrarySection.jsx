import React, { useMemo, useState } from 'react';
import { Calendar, FileText, Info, Play } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SmartImage from '../components/SmartImage';
import SocialIcon from '../components/SocialIcon';
import { formatDisplayDate, getExternalLinkProps, isSafeUrl } from '../utils/urls';
import { useInView } from '../hooks/useInView';

const ContentLibrarySection = ({ contentLibrary, config }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [ref, isVisible] = useInView();

  const entries = contentLibrary.entries || [];
  const categories = contentLibrary.categories || ['All'];

  const hasSampleEntries = entries.some((entry) => entry.isSample);

  const filteredEntries = useMemo(() => {
    if (selectedCategory === 'All') return entries;
    return entries.filter((entry) => entry.category === selectedCategory);
  }, [entries, selectedCategory]);

  const countByCategory = useMemo(() => {
    const counts = { All: entries.length };
    entries.forEach((entry) => {
      if (entry.category) {
        counts[entry.category] = (counts[entry.category] || 0) + 1;
      }
    });
    return counts;
  }, [entries]);

  return (
    <section
      id="content"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-zinc-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={config?.eyebrow || 'Knowledge Base'}
          title={config?.title || 'Latest Content / Reels & Research'}
          subtitle={config?.subtitle}
        />

        {hasSampleEntries && config?.showSampleBanner && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-sky-400/20 bg-sky-400/5 px-4 py-3 text-xs sm:text-sm text-zinc-300">
            <Info size={16} className="text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{config.sampleBannerText}</span>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Filter content by category"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            const count = countByCategory[category] || 0;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  isActive
                    ? 'bg-sky-400/10 border-sky-400/40 text-sky-300'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? 'text-sky-400' : 'text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Cards Grid */}
        {filteredEntries.length === 0 ? (
          <div className="surface-card p-10 text-center text-zinc-400 text-sm">
            {config?.emptyMessage || 'No entries published in this category yet.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEntries.map((item) => {
              const tags = Array.isArray(item.tags) ? item.tags : [];
              const hasReport = isSafeUrl(item.reportUrl);
              const hasReel = isSafeUrl(item.reelUrl);
              const hasVideo = isSafeUrl(item.videoUrl);

              return (
                <article
                  key={item.id || item.title}
                  className="surface-card flex flex-col overflow-hidden group"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video border-b border-zinc-800 bg-zinc-900 overflow-hidden">
                    <SmartImage
                      src={item.thumbnail}
                      alt={item.title}
                      fallbackText={item.category || 'TECH'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackClassName="w-full h-full text-sm tracking-widest uppercase text-sky-400"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      {item.category && (
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-950/85 backdrop-blur-sm border border-zinc-700/80 text-sky-300">
                          {item.category}
                        </span>
                      )}
                      {item.isSample && (
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-950/85 backdrop-blur-sm border border-amber-400/40 text-amber-300">
                          Sample
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    {item.publishedDate && (
                      <time
                        dateTime={item.publishedDate}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 mb-2.5"
                      >
                        <Calendar size={13} aria-hidden="true" />
                        {formatDisplayDate(item.publishedDate)}
                      </time>
                    )}

                    <h3 className="text-lg font-semibold text-zinc-50 leading-snug mb-2">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}

                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {tags.map((tag) => (
                          <span key={tag} className="tag-pill-mono">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Links */}
                    {(hasReport || hasReel || hasVideo) && (
                      <div className="mt-auto pt-4 border-t border-zinc-800/80 flex flex-wrap gap-2.5">
                        {hasReport && (
                          <a
                            {...getExternalLinkProps(item.reportUrl)}
                            className="btn-solid !py-2 !px-3.5 !text-xs"
                          >
                            <FileText size={14} aria-hidden="true" />
                            <span>{config?.defaultReportLabel || 'View Report'}</span>
                          </a>
                        )}
                        {hasReel && (
                          <a
                            {...getExternalLinkProps(item.reelUrl)}
                            className="btn-outline !py-2 !px-3.5 !text-xs"
                          >
                            <Play size={14} aria-hidden="true" />
                            <span>{config?.defaultReelLabel || 'Watch Reel'}</span>
                          </a>
                        )}
                        {hasVideo && (
                          <a
                            {...getExternalLinkProps(item.videoUrl)}
                            className="btn-ghost !py-2 !px-3.5 !text-xs border border-zinc-800"
                          >
                            <SocialIcon name="youtube" className="w-3.5 h-3.5" />
                            <span>{config?.defaultVideoLabel || 'Watch Video'}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentLibrarySection;
