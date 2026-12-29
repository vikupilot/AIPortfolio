import React from 'react';
import { ArrowUp } from 'lucide-react';
import SocialIcon from '../components/SocialIcon';
import { getExternalLinkProps, isSafeUrl } from '../utils/urls';

const Footer = ({ brand, footer, navigation, socialLinks }) => {
  const year = new Date().getFullYear();
  const visibleSocials = socialLinks.filter((link) => isSafeUrl(link.url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-zinc-900">
          <div className="max-w-md space-y-3">
            <p className="font-mono text-lg font-bold text-zinc-50">
              {brand.name || brand.shortName || 'Portfolio'}
              <span className="text-sky-400">{brand.logoAccent || '.'}</span>
            </p>
            {brand.tagline && (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-sky-400">
                {brand.tagline}
              </p>
            )}
            {footer.bio && (
              <p className="text-sm text-zinc-400 leading-relaxed">
                {footer.bio}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-10">
            {navigation.length > 0 && (
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-3">
                  Sections
                </h4>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-zinc-400">
                  {navigation.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="hover:text-sky-400 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {visibleSocials.length > 0 && (
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-3">
                  Profiles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {visibleSocials.map((link) => (
                    <a
                      key={link.id || link.platform}
                      {...getExternalLinkProps(link.url)}
                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-sky-400 hover:border-zinc-700 transition-colors"
                      aria-label={link.platform}
                      title={link.platform}
                    >
                      <SocialIcon name={link.icon || link.platform} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>
              © {year} {footer.copyrightHolder || brand.name}. All rights reserved.
            </span>
            {footer.lastUpdated && (
              <span className="text-zinc-600">Updated {footer.lastUpdated}</span>
            )}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={13} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
