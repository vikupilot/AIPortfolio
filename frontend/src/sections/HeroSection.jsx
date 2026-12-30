import React from 'react';
import { ArrowDown, ArrowRight, Briefcase, Download, FileText, Mail, MapPin, Sparkles } from 'lucide-react';
import SocialIcon from '../components/SocialIcon';
import { getExternalLinkProps, isSafeUrl, resolveAssetPath } from '../utils/urls';

const HeroSection = ({
  profile,
  heroActions,
  socialLinks,
  activeView,
  viewConfig,
  onSwitchView,
}) => {
  const isContentView = activeView === 'content';

  const heroSocials = socialLinks.filter(
    (link) => link.showInHero !== false && isSafeUrl(link.url)
  );

  const resumeHref = resolveAssetPath(profile.resumeUrl);
  const canOpenResume = Boolean(profile.resumeAvailable && isSafeUrl(resumeHref));

  const scrollToTarget = (selector) => {
    const id = (selector || '').replace(/^#/, '');
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-6.75rem)] mt-[6.75rem] flex flex-col justify-center py-14 sm:py-20 scroll-mt-28 border-b border-stone-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        {/* Role pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:border-indigo-400/25 dark:text-indigo-300 mb-6">
          {isContentView ? (
            <Sparkles size={13} aria-hidden="true" />
          ) : (
            <Briefcase size={13} aria-hidden="true" />
          )}
          <span>
            {viewConfig?.eyebrow ||
              (isContentView ? 'Tech Content Creator' : 'Senior Software Engineer')}
          </span>
        </div>

        {/* Expressive display name & headline */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] text-zinc-900 dark:text-slate-50 leading-[1.04]">
          {profile.name}
        </h1>

        <p className="mt-5 font-display text-xl sm:text-2xl lg:text-[1.75rem] font-medium tracking-[-0.015em] text-indigo-600 dark:text-indigo-400 max-w-2xl mx-auto leading-snug">
          {viewConfig?.headline || profile.headline}
        </p>

        {/* Clear, intuitive description */}
        <p className="mt-5 text-base sm:text-lg text-stone-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
          {viewConfig?.description || profile.shortIntro}
        </p>

        {/* Important links directly below description */}
        {heroSocials.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {heroSocials.map((link) => (
              <a
                key={link.id || link.platform}
                {...getExternalLinkProps(link.url)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200 bg-white text-xs sm:text-sm font-medium text-stone-700 shadow-sm shadow-stone-900/[0.02] hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300 transition-colors"
                aria-label={`${link.platform} profile`}
              >
                <SocialIcon name={link.icon || link.platform} className="w-4 h-4" />
                <span>{link.handle || link.platform}</span>
              </a>
            ))}
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {isContentView ? (
            <>
              <button
                type="button"
                onClick={() => scrollToTarget('#calendar')}
                className="btn-solid"
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>Explore Calendar &amp; Content</span>
                <ArrowDown size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSwitchView('professional')}
                className="btn-outline"
              >
                <Briefcase size={15} aria-hidden="true" />
                <span>{viewConfig?.switchButtonLabel || 'View Professional Summary'}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              {canOpenResume ? (
                <>
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid"
                  >
                    <FileText size={16} aria-hidden="true" />
                    <span>{heroActions?.resume?.label || 'View Resume'}</span>
                  </a>
                  <a
                    href={resumeHref}
                    download="Vivek_Kumar_Kushwaha_Resume.pdf"
                    className="btn-outline"
                    aria-label="Download Resume PDF"
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToTarget('#experience')}
                  className="btn-solid"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{heroActions?.resume?.label || 'View Resume'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onSwitchView('content')}
                className="btn-outline"
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>{viewConfig?.switchButtonLabel || 'View Content Creation'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="btn-ghost"
              >
                <Mail size={15} aria-hidden="true" />
                <span>Connect</span>
              </button>
            </>
          )}
        </div>

        {/* Location subtle metadata */}
        {profile.location && (
          <div className="mt-7 flex items-center justify-center gap-4 text-xs font-mono text-stone-500 dark:text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
              {profile.location}
            </span>
            {!isContentView && profile.experienceBadge && (
              <span>· {profile.experienceBadge}</span>
            )}
          </div>
        )}
      </div>

      {/* Subtle scroll cue to next section */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToTarget(isContentView ? '#calendar' : '#about')}
          className="inline-flex flex-col items-center gap-1 text-[11px] font-mono uppercase tracking-[0.16em] text-stone-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-400 transition-colors"
          aria-label={isContentView ? 'Scroll to Content Calendar' : 'Scroll to About'}
        >
          <span>{isContentView ? 'Scroll to Calendar & Content' : 'Scroll to Experience'}</span>
          <ArrowDown size={14} className="animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
