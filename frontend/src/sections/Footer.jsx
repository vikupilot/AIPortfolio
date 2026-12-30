import React from 'react';
import { ArrowUp } from 'lucide-react';
import SocialIcon from '../components/SocialIcon';
import { getExternalLinkProps, isSafeUrl } from '../utils/urls';

const Footer = ({ brand, footer, activeView, onViewChange, views, socialLinks }) => {
  const year = new Date().getFullYear();

  // Deduplicate cleanly by icon type so footer shows crisp buttons for Instagram, LinkedIn, YouTube, GitHub
  const FOOTER_ORDER = ['instagram', 'linkedin', 'youtube', 'github'];
  const footerSocials = FOOTER_ORDER.map((key) =>
    socialLinks.find((link) => (link.icon || link.platform || '').toLowerCase() === key && isSafeUrl(link.url))
  ).filter(Boolean);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-stone-200 dark:border-slate-800/80 bg-white dark:bg-[#0b0f17] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-8 border-b border-stone-200/80 dark:border-slate-800/80">
          <div className="max-w-md space-y-2.5">
            <p className="font-mono text-lg font-bold text-zinc-900 dark:text-slate-50">
              {brand.name || brand.shortName || 'Portfolio'}
              <span className="text-indigo-600 dark:text-indigo-400">
                {brand.logoAccent || '.'}
              </span>
            </p>
            {brand.tagline && (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
                {brand.tagline}
              </p>
            )}
            {footer.bio && (
              <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                {footer.bio}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-slate-500 mb-3">
                Portfolio Parts
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onViewChange('content')}
                    className={`transition-colors ${
                      activeView === 'content'
                        ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                        : 'text-stone-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400'
                    }`}
                  >
                    {views?.content?.label || 'Content Creation'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onViewChange('professional')}
                    className={`transition-colors ${
                      activeView === 'professional'
                        ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                        : 'text-stone-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400'
                    }`}
                  >
                    {views?.professional?.label || 'Professional Summary'}
                  </button>
                </li>
              </ul>
            </div>

            {footerSocials.length > 0 && (
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-slate-500 mb-3">
                  Connect
                </h4>
                <div className="flex flex-wrap gap-2">
                  {footerSocials.map((link) => (
                    <a
                      key={link.id || link.platform}
                      {...getExternalLinkProps(link.url)}
                      className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-indigo-400 hover:-translate-y-0.5 dark:bg-slate-900 dark:border-slate-800 dark:hover:border-indigo-400/60 transition-all"
                      aria-label={link.platform}
                      title={`${link.platform}${link.handle ? ` (${link.handle})` : ''}`}
                    >
                      <SocialIcon name={link.icon || link.platform} className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500 dark:text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>
              © {year} {footer.copyrightHolder || brand.name}. All rights reserved.
            </span>
            {footer.lastUpdated && <span>Updated {footer.lastUpdated}</span>}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {footerSocials.map((link) => (
                <a
                  key={`bar-${link.id || link.platform}`}
                  {...getExternalLinkProps(link.url)}
                  className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400/60 transition-colors"
                  aria-label={link.platform}
                  title={link.platform}
                >
                  <SocialIcon name={link.icon || link.platform} className="w-4 h-4" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-colors"
              aria-label="Scroll back to top"
            >
              <ArrowUp size={13} aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
