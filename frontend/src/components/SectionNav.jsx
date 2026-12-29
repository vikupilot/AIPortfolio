import React, { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';

/**
 * Compact sticky section jump-bar with scroll-spy highlighting and a subtle
 * scroll-progress hairline so visitors can jump directly to any section
 * (e.g. Introduction, Calendar, Content, Contact) without scrolling.
 */
const SectionNav = ({ items, activeView }) => {
  const [progress, setProgress] = useState(0);
  const [elevated, setElevated] = useState(false);

  const sectionIds = items.map((item) => item.id);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const nextProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(nextProgress);
      setElevated(scrollTop > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeView]);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!items.length) return null;

  return (
    <nav
      aria-label="Page sections"
      className={`fixed top-16 left-0 right-0 z-40 h-11 border-b transition-all duration-300 ${
        elevated
          ? 'bg-[#fafaf9]/95 dark:bg-[#0b0f17]/95 backdrop-blur-md border-stone-200 dark:border-slate-800 shadow-sm shadow-stone-900/[0.03]'
          : 'bg-[#fafaf9]/80 dark:bg-[#0b0f17]/80 backdrop-blur-sm border-stone-200/60 dark:border-slate-800/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-full flex items-center justify-start sm:justify-center gap-1 overflow-x-auto no-scrollbar">
        {items.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`relative shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 dark:bg-indigo-500 scale-[1.02]'
                  : 'text-stone-600 hover:text-zinc-900 hover:bg-stone-200/60 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Animated scroll-progress indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-500 origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </nav>
  );
};

export default SectionNav;
