import React, { useMemo, useRef, useState } from 'react';
import { Calendar, Eye, FileText } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ContentCalendar from '../components/ContentCalendar';
import PromptModal from '../components/PromptModal';
import SmartImage from '../components/SmartImage';
import SocialIcon from '../components/SocialIcon';
import { formatDisplayDate, getExternalLinkProps, isSafeUrl } from '../utils/urls';
import { useInView } from '../hooks/useInView';

const ContentLibrarySection = ({ contentLibrary, config }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [activePromptEntry, setActivePromptEntry] = useState(null);
  const cardsRef = useRef(null);
  const [ref, isVisible] = useInView();

  const entries = useMemo(() => contentLibrary.entries || [], [contentLibrary.entries]);
  const categories = contentLibrary.categories || ['All'];

  const handleSelectDate = (isoDate) => {
    setSelectedDate(isoDate);
    if (isoDate) {
      setSelectedCategory('All');
      setTimeout(() => {
        cardsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedDate('');
  };

  const filteredEntries = useMemo(() => {
    if (selectedDate) {
      return entries.filter((entry) => (entry.publishedDate || '').trim() === selectedDate);
    }
    if (selectedCategory === 'All') return entries;
    return entries.filter((entry) => entry.category === selectedCategory);
  }, [entries, selectedCategory, selectedDate]);

  const countByCategory = useMemo(() => {
    const counts = { All: entries.length };
    entries.forEach((entry) => {
      if (entry.category) {
        counts[entry.category] = (counts[entry.category] || 0) + 1;
      }
    });
    return counts;
  }, [entries]);

  const reportLabel = config?.defaultReportLabel || 'Report';
  const videoLabel = config?.defaultVideoLabel || 'YouTube';
  const reelLabel = config?.defaultReelLabel || 'Reel';
  const unavailableLabel = config?.unavailableLabel || 'Soon';

  return (
    <section
      ref={ref}
      className={`py-16 sm:py-20 border-b border-stone-200/80 dark:border-slate-800/80 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div id="calendar" className="scroll-mt-28">
          <SectionHeader
            eyebrow={config?.eyebrow || 'Published Series'}
            title={config?.title || 'Reels, Videos & Research Reports'}
            subtitle={config?.subtitle}
          />

          {/* Interactive Content Calendar with green ticks */}
          <ContentCalendar
            entries={entries}
            selectedDate={selectedDate}
            onSelectDate={handleSelectDate}
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          id="content"
          className="scroll-mt-28 flex flex-wrap items-center gap-2 mb-6"
          role="tablist"
          aria-label="Filter content by category"
        >
          {categories.map((category) => {
            const isActive = !selectedDate && selectedCategory === category;
            const count = countByCategory[category] || 0;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors border ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-600 text-white dark:bg-indigo-500 dark:border-indigo-500'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-indigo-300 hover:text-zinc-900 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-700'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? 'text-indigo-100' : 'text-stone-400 dark:text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Date Notice */}
        {selectedDate && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-400/30 dark:text-emerald-200">
            <span>
              Showing content posted on{' '}
              <strong className="font-semibold">{formatDisplayDate(selectedDate)}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedDate('')}
              className="text-xs font-mono underline hover:opacity-80"
            >
              View all posts
            </button>
          </div>
        )}

        {/* Content Cards */}
        <div ref={cardsRef}>
          {filteredEntries.length === 0 ? (
            <div className="surface-card p-10 text-center text-stone-500 dark:text-slate-400 text-sm">
              {config?.emptyMessage || 'No entries published in this category yet.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEntries.map((item) => {
                const tags = Array.isArray(item.tags) ? item.tags : [];
                const hasReport = isSafeUrl(item.reportUrl);
                const hasPrompt = Boolean(
                  (typeof item.reportPrompt === 'string' && item.reportPrompt.trim()) ||
                    (item.reportPrompt && typeof item.reportPrompt === 'object' && item.reportPrompt.text)
                );
                const hasVideo = isSafeUrl(item.videoUrl);
                const hasReel = isSafeUrl(item.reelUrl);

                return (
                  <article
                    key={item.id || item.title}
                    className={`surface-card flex flex-col overflow-hidden group ${
                      selectedDate === item.publishedDate
                        ? 'ring-2 ring-emerald-500/60 border-emerald-400 dark:border-emerald-400/60'
                        : ''
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video border-b border-stone-200 dark:border-slate-800 bg-slate-900 overflow-hidden">
                      <SmartImage
                        src={item.thumbnail}
                        alt={item.title}
                        fallbackText={item.category || 'TECH'}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        fallbackClassName="w-full h-full text-sm tracking-widest uppercase"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        {item.seriesTag && (
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-indigo-600 text-white shadow-sm">
                            {item.seriesTag}
                          </span>
                        )}
                        {item.category && (
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono uppercase tracking-wide bg-zinc-950/80 backdrop-blur-sm text-white">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        {item.publishedDate && (
                          <time
                            dateTime={item.publishedDate}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-indigo-50 text-indigo-700 border border-indigo-200/70 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-400/20"
                          >
                            <Calendar size={12} aria-hidden="true" />
                            {formatDisplayDate(item.publishedDate)}
                          </time>
                        )}

                        {item.stats?.views && (
                          <div className="flex items-center gap-1 text-xs font-mono text-stone-500 dark:text-slate-400" title="Views">
                            <Eye size={12} aria-hidden="true" />
                            <span>{item.stats.views}</span>
                          </div>
                        )}
                      </div>

                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-slate-50 leading-snug mb-2">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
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

                      {/* Always 3 consistent buttons: Report | YouTube | Reel */}
                      <div className="mt-auto pt-4 border-t border-stone-200/80 dark:border-slate-800 grid grid-cols-3 gap-2">
                        {hasReport ? (
                          <a
                            {...getExternalLinkProps(item.reportUrl)}
                            className="btn-solid !px-2 !py-2 !text-xs !gap-1.5"
                            title="Open Report"
                          >
                            <FileText size={13} aria-hidden="true" />
                            <span>{reportLabel}</span>
                          </a>
                        ) : hasPrompt ? (
                          <button
                            type="button"
                            onClick={() => setActivePromptEntry(item)}
                            className="btn-solid !px-2 !py-2 !text-xs !gap-1.5"
                            title="View & copy prompt"
                          >
                            <FileText size={13} aria-hidden="true" />
                            <span>{reportLabel}</span>
                          </button>
                        ) : (
                          <span
                            className="btn-disabled"
                            title="Report link coming soon"
                            aria-disabled="true"
                          >
                            <FileText size={13} aria-hidden="true" />
                            <span>{unavailableLabel}</span>
                          </span>
                        )}

                        {hasVideo ? (
                          <a
                            {...getExternalLinkProps(item.videoUrl)}
                            className="btn-outline !px-2 !py-2 !text-xs !gap-1.5"
                            title="Watch on YouTube"
                          >
                            <SocialIcon name="youtube" className="w-4 h-4" />
                            <span>{videoLabel}</span>
                          </a>
                        ) : (
                          <span
                            className="btn-disabled"
                            title="YouTube video coming soon"
                            aria-disabled="true"
                          >
                            <SocialIcon name="youtube" monochrome className="w-3.5 h-3.5 opacity-50" />
                            <span>{unavailableLabel}</span>
                          </span>
                        )}

                        {hasReel ? (
                          <a
                            {...getExternalLinkProps(item.reelUrl)}
                            className="btn-outline !px-2 !py-2 !text-xs !gap-1.5"
                            title="Watch Instagram Reel"
                          >
                            <SocialIcon name="instagram" className="w-3.5 h-3.5" />
                            <span>{reelLabel}</span>
                          </a>
                        ) : (
                          <span
                            className="btn-disabled"
                            title="Instagram reel coming soon"
                            aria-disabled="true"
                          >
                            <SocialIcon name="instagram" monochrome className="w-3.5 h-3.5 opacity-50" />
                            <span>{unavailableLabel}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {activePromptEntry && (
        <PromptModal
          promptData={activePromptEntry.reportPrompt}
          entryTitle={activePromptEntry.title}
          onClose={() => setActivePromptEntry(null)}
        />
      )}
    </section>
  );
};

export default ContentLibrarySection;
