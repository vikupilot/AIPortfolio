import React, { useMemo } from 'react';
import { ArrowRight, Briefcase, Download, FileText, Mail, MapPin, Sparkles } from 'lucide-react';
import SocialIcon from '../components/SocialIcon';
import SmartImage from '../components/SmartImage';
import { getExternalLinkProps, isSafeUrl, resolveAssetPath } from '../utils/urls';

const parseStat = (val) => {
  if (!val) return 0;
  const num = Number(String(val).replace(/[^0-9]/g, ''));
  return Number.isNaN(num) ? 0 : num;
};

const HeroSection = ({
  profile,
  heroActions,
  socialLinks,
  activeView,
  viewConfig,
  onSwitchView,
  contentEntries = [],
}) => {
  const isContentView = activeView === 'content';

  const heroSocials = socialLinks.filter(
    (link) => link.showInHero !== false && isSafeUrl(link.url)
  );

  const creatorMetrics = useMemo(() => {
    const totalPosts = contentEntries.length;
    const totalViews = contentEntries.reduce((sum, item) => sum + parseStat(item.stats?.views), 0);
    const totalLikes = contentEntries.reduce((sum, item) => sum + parseStat(item.stats?.likes), 0);
    return {
      totalPosts,
      totalViews: totalViews > 0 ? totalViews.toLocaleString('en-US') : '',
      totalLikes: totalLikes > 0 ? totalLikes.toLocaleString('en-US') : '',
    };
  }, [contentEntries]);

  const initials = (profile.name || 'VK')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const resumeHref = resolveAssetPath(profile.resumeUrl);
  const canOpenResume = Boolean(profile.resumeAvailable && isSafeUrl(resumeHref));

  const scrollToTarget = (selector) => {
    const id = (selector || '').replace(/^#/, '');
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-36 pb-16 sm:pt-40 sm:pb-20 scroll-mt-28 border-b border-stone-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Intro Copy */}
          <div className="lg:col-span-7 space-y-5">
            {/* Friendly mode indicator pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:border-indigo-400/25 dark:text-indigo-300">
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

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-zinc-900 dark:text-slate-50 leading-[1.08]">
                {profile.name}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-stone-700 dark:text-slate-300 leading-snug max-w-2xl">
                {viewConfig?.headline || profile.headline}
              </p>
            </div>

            <p className="text-base text-stone-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {viewConfig?.description || profile.shortIntro}
            </p>

            {/* Quick metadata line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-500 dark:text-slate-400">
              {profile.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  {profile.location}
                </span>
              )}
              {!isContentView && profile.experienceBadge && (
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-stone-100 border border-stone-200 text-stone-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300">
                  {profile.experienceBadge}
                </span>
              )}
            </div>

            {/* Primary Actions — prominently includes the View Switcher Button */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isContentView ? (
                <>
                  <button
                    type="button"
                    onClick={() => onSwitchView('professional')}
                    className="btn-solid"
                  >
                    <Briefcase size={16} aria-hidden="true" />
                    <span>{viewConfig?.switchButtonLabel || 'View Professional Summary'}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToTarget('#content')}
                    className="btn-outline"
                  >
                    <Sparkles size={15} aria-hidden="true" />
                    <span>Browse Reels &amp; Reports</span>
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
                        title="Download Resume PDF"
                      >
                        <Download size={15} aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToTarget('#experience')}
                      className="btn-solid"
                      title={profile.resumePlaceholderNote}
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

            {/* Dynamic summary strip for Content Creation mode */}
            {isContentView && creatorMetrics.totalPosts > 0 && (
              <div className="pt-3 flex flex-wrap gap-3">
                <div className="px-4 py-2.5 rounded-xl border border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
                  <span className="text-lg font-bold text-zinc-900 dark:text-slate-50">
                    {creatorMetrics.totalPosts}
                  </span>
                  <span className="ml-2 text-xs text-stone-500 dark:text-slate-400">
                    Published Posts
                  </span>
                </div>
                {creatorMetrics.totalViews && (
                  <div className="px-4 py-2.5 rounded-xl border border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
                    <span className="text-lg font-bold text-zinc-900 dark:text-slate-50">
                      {creatorMetrics.totalViews}
                    </span>
                    <span className="ml-2 text-xs text-stone-500 dark:text-slate-400">
                      Reel Views
                    </span>
                  </div>
                )}
                {creatorMetrics.totalLikes && (
                  <div className="px-4 py-2.5 rounded-xl border border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
                    <span className="text-lg font-bold text-zinc-900 dark:text-slate-50">
                      {creatorMetrics.totalLikes}
                    </span>
                    <span className="ml-2 text-xs text-stone-500 dark:text-slate-400">
                      Reel Likes
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Quick Socials */}
            {heroSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {heroSocials.map((link) => (
                  <a
                    key={link.id || link.platform}
                    {...getExternalLinkProps(link.url)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-stone-200 bg-white text-xs font-medium text-stone-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300 transition-colors"
                    aria-label={`${link.platform} profile`}
                  >
                    <SocialIcon name={link.icon || link.platform} className="w-3.5 h-3.5" />
                    <span>{link.handle || link.platform}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Profile Portrait */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem] rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-xl shadow-stone-900/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <SmartImage
                src={profile.profileImage}
                alt={profile.profileImageAlt || profile.name}
                fallbackText={initials || 'VK'}
                loading="eager"
                className="w-full h-full object-cover"
                fallbackClassName="w-full h-full text-6xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
