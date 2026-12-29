import React from 'react';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SocialIcon from '../components/SocialIcon';
import { getExternalLinkProps, isSafeUrl } from '../utils/urls';
import { useInView } from '../hooks/useInView';

const CreatorSection = ({ socialLinks, profile }) => {
  const [ref, isVisible] = useInView();

  const creatorLinks = socialLinks.filter(
    (link) => link.showInCreatorSection !== false && isSafeUrl(link.url)
  );

  return (
    <section
      id="creator"
      ref={ref}
      className={`py-20 sm:py-24 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Content Creator & Connect"
          title={profile.contact?.title || "Let's Connect & Collaborate"}
          subtitle={profile.contact?.subtitle}
        />

        {/* Social Platform Cards */}
        {creatorLinks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {creatorLinks.map((social) => (
              <a
                key={social.id || social.platform}
                {...getExternalLinkProps(social.url)}
                className="surface-card p-5 group flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-zinc-800/80 border border-zinc-700/70 flex items-center justify-center text-zinc-200 group-hover:text-sky-400 group-hover:border-sky-400/30 transition-colors">
                      <SocialIcon name={social.icon || social.platform} className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {social.isPlaceholder && (
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/25 text-amber-300">
                          Update URL
                        </span>
                      )}
                      <ArrowUpRight
                        size={16}
                        className="text-zinc-500 group-hover:text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-zinc-50">
                    {social.platform}
                  </h3>
                  {social.handle && (
                    <p className="text-xs font-mono text-sky-400 mt-0.5">
                      {social.handle}
                    </p>
                  )}
                  {social.description && (
                    <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                      {social.description}
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Direct Contact Strip */}
        <div
          id="contact"
          className="surface-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
              {profile.contact?.eyebrow || 'Direct Contact'}
            </p>
            <h3 className="text-2xl font-semibold text-zinc-50">
              Reach out directly
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400 pt-1">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              )}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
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

          {profile.email && (
            <div className="shrink-0">
              <a
                href={`mailto:${profile.email}?subject=Hello%20from%20your%20portfolio`}
                className="btn-solid"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Send an Email</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CreatorSection;
