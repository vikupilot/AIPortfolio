import React from 'react';
import { ArrowDownRight, FileText, MapPin, Mail } from 'lucide-react';
import SocialIcon from '../components/SocialIcon';
import SmartImage from '../components/SmartImage';
import { getExternalLinkProps, isSafeUrl, resolveAssetPath } from '../utils/urls';

const HeroSection = ({ profile, heroActions, socialLinks }) => {
  const heroSocials = socialLinks.filter(
    (link) => link.showInHero !== false && isSafeUrl(link.url)
  );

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
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 border-b border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Primary Intro */}
          <div className="lg:col-span-7 space-y-6">
            {profile.availability?.show && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{profile.availability.label}</span>
              </div>
            )}

            <div className="space-y-3">
              {profile.greeting && (
                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-sky-400">
                  {profile.greeting}
                </p>
              )}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.08]">
                {profile.name}
              </h1>
              {profile.headline && (
                <p className="text-xl sm:text-2xl font-medium text-zinc-300 leading-snug max-w-2xl">
                  {profile.headline}
                </p>
              )}
            </div>

            {profile.shortIntro && (
              <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
                {profile.shortIntro}
              </p>
            )}

            {profile.location && (
              <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-sky-400" aria-hidden="true" />
                  {profile.location}
                </span>
                {profile.experienceBadge && (
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {profile.experienceBadge}
                  </span>
                )}
              </div>
            )}

            {/* Required CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {canOpenResume ? (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{heroActions?.resume?.label || 'View Resume'}</span>
                </a>
              ) : (
                <a
                  href="#experience"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#experience');
                  }}
                  className="btn-solid"
                  title={profile.resumePlaceholderNote || 'Resume PDF can be configured in profile.json'}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{heroActions?.resume?.label || 'View Resume'}</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => scrollToTarget(heroActions?.primary?.target || '#projects')}
                className="btn-outline"
              >
                <span>{heroActions?.primary?.label || 'Explore My Work'}</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget(heroActions?.secondary?.target || '#creator')}
                className="btn-ghost"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{heroActions?.secondary?.label || 'Connect With Me'}</span>
              </button>
            </div>

            {/* Social quick links */}
            {heroSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-3">
                {heroSocials.map((link) => (
                  <a
                    key={link.id || link.platform}
                    {...getExternalLinkProps(link.url)}
                    className="p-2.5 rounded-lg bg-zinc-900/70 border border-zinc-800 text-zinc-400 hover:text-sky-400 hover:border-zinc-700 transition-colors"
                    aria-label={`${link.platform} profile`}
                    title={link.platform}
                  >
                    <SocialIcon name={link.icon || link.platform} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Profile Image */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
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
