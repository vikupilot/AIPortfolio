import React from 'react';
import { Briefcase, Moon, Sparkles, Sun } from 'lucide-react';

const Header = ({ brand, activeView, onViewChange, views, isDark, onToggleTheme }) => {
  const contentLabel = views?.content?.label || 'Content Creation';
  const profLabel = views?.professional?.label || 'Professional Summary';
  const contentShort = views?.content?.shortLabel || 'Content';
  const profShort = views?.professional?.shortLabel || 'Engineering';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200/80 bg-[#fafaf9]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b0f17]/90 transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:font-medium"
      >
        Skip to content
      </a>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            onViewChange('content');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-mono text-lg font-bold tracking-tight text-zinc-900 dark:text-slate-50 shrink-0"
          aria-label={`${brand.name || 'Portfolio'} home`}
        >
          {brand.shortName || 'VK'}
          <span className="text-indigo-600 dark:text-indigo-400">
            {brand.logoAccent || '.'}
          </span>
        </button>

        {/* Dual-Part View Switcher */}
        <div
          role="tablist"
          aria-label="Switch portfolio section"
          className="inline-flex items-center p-1 rounded-xl border border-stone-200 bg-stone-100/90 dark:border-slate-800 dark:bg-slate-900/90"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'content'}
            onClick={() => onViewChange('content')}
            className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeView === 'content'
                ? 'bg-white text-indigo-700 shadow-sm dark:bg-indigo-500 dark:text-white'
                : 'text-stone-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span className="hidden sm:inline">{contentLabel}</span>
            <span className="sm:hidden">{contentShort}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'professional'}
            onClick={() => onViewChange('professional')}
            className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeView === 'professional'
                ? 'bg-white text-indigo-700 shadow-sm dark:bg-indigo-500 dark:text-white'
                : 'text-stone-600 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Briefcase size={14} aria-hidden="true" />
            <span className="hidden sm:inline">{profLabel}</span>
            <span className="sm:hidden">{profShort}</span>
          </button>
        </div>

        {/* Light / Dark Mode Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="p-2 rounded-xl border border-stone-200 bg-white text-stone-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:text-indigo-300 transition-colors shrink-0"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
