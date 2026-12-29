import React from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SocialIcon from '../components/SocialIcon';
import { getExternalLinkProps, isSafeUrl } from '../utils/urls';
import { useInView } from '../hooks/useInView';

const CreatorSection = ({
  socialLinks,
  profile,
  onSwitchView,
  switchLabel,
  switchTarget,
}) => {
  const [ref, isVisible] = useInView();

  const creatorLinks = socialLinks.filter(
    (link) => link.showInCreatorSection !== false && isSafeUrl(link.url)
  );

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-16 sm:py-20 scroll-mt-28 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Connect & Follow"
          title={profile.contact?.title || "Let's Connect & Collaborate"}
          subtitle={profile.contact?.subtitle}
        />

        {creatorLinks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {creatorLinks.map((social) => (
              <a
                key={social.id || social.platform}
                {...getExternalLinkProps(social.url)}
                className="surface-card p-5 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700 group-hover:text-indigo-600 group-hover:border-indigo-300 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:group-hover:text-indigo-400 dark:group-hover:border-indigo-400/40 transition-colors">
                      <SocialIcon name={social.icon || social.platform} className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {social.isPlaceholder && (
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 dark:bg-amber-400/10 dark:border-amber-400/25 dark:text-amber-300">
                          Update URL
                        </span>
                      )}
                      <ArrowUpRight
                        size={16}
                        className="text-stone-400 group-hover:text-indigo-600 dark:text-slate-500 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-zinc-900 dark:text-slate-50">
                    {social.platform}
                  </h3>
                  {social.handle && (
                    <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">
                      {social.handle}
                    </p>
                  )}
                  {social.description && (
                    <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed mt-2.5">
                      {social.description}
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Dual-Purpose CTA Banner: Direct Contact + Switch to the Other Half */}
        <div className="surface-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-gradient-to-br from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-[#111827] dark:to-[#111827]">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
              {profile.contact?.eyebrow || 'Direct Contact'}
            </p>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-slate-50">
              Reach out directly
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-600 dark:text-slate-400 pt-1">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              )}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              )}
              {profile.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onSwitchView && switchLabel && (
              <button
                type="button"
                onClick={() => onSwitchView(switchTarget)}
                className="btn-outline"
              >
                <span>{switchLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}?subject=Hello%20from%20your%20portfolio`}
                className="btn-solid"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Send Email</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorSection;
