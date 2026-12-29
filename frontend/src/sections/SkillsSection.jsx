import React from 'react';
import SectionHeader from '../components/SectionHeader';
import CategoryIcon from '../components/CategoryIcon';
import { useInView } from '../hooks/useInView';

const SkillsSection = ({ skills }) => {
  const [ref, isVisible] = useInView();

  if (!skills.categories.length) return null;

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-zinc-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={skills.eyebrow || 'Technical Skills'}
          title={skills.title || 'Skills & Engineering Stack'}
          subtitle={skills.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.categories.map((category) => {
            const items = Array.isArray(category.items) ? category.items : [];
            return (
              <article key={category.id || category.name} className="surface-card p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-zinc-800/80 border border-zinc-700/70 flex items-center justify-center text-sky-400 shrink-0">
                    <CategoryIcon name={category.icon} className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100 leading-snug">
                    {category.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-950/80 border border-zinc-800 text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
