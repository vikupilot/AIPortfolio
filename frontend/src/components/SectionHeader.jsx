import React from 'react';

const SectionHeader = ({ eyebrow, title, subtitle, align = 'left' }) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-10 md:mb-12 ${alignment}`}>
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2.5">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-900 dark:text-slate-50 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-stone-600 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
