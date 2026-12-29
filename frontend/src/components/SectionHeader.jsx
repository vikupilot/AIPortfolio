import React from 'react';

const SectionHeader = ({ eyebrow, title, subtitle, align = 'left' }) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 md:mb-14 ${alignment}`}>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400 mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-zinc-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
