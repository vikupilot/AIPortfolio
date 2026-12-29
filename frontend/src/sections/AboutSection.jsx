import React from 'react';
import SectionHeader from '../components/SectionHeader';
import CategoryIcon from '../components/CategoryIcon';
import { useInView } from '../hooks/useInView';

const AboutSection = ({ about }) => {
  const [ref, isVisible] = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-16 sm:py-20 scroll-mt-28 border-b border-stone-200/80 dark:border-slate-800/80 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={about.eyebrow || 'About Me'}
              title={about.title || 'About Me'}
            />

            <div className="space-y-4 text-stone-600 dark:text-slate-400 leading-relaxed">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {about.interests.length > 0 && (
              <div className="mt-7">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-slate-500 mb-3">
                  Focus Areas &amp; Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {about.interests.map((topic) => (
                    <span key={topic} className="tag-pill">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.pillars.map((pillar) => (
              <article key={pillar.title} className="surface-card p-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 dark:bg-indigo-500/10 dark:border-indigo-400/20 dark:text-indigo-400 mb-4">
                  <CategoryIcon name={pillar.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-slate-100 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {about.stats.length > 0 && (
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-stone-200 bg-white px-5 py-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-slate-50">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-stone-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutSection;
