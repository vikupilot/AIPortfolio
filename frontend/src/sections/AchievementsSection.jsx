import React from 'react';
import { Award, BadgeCheck, GraduationCap, ExternalLink } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { getExternalLinkProps, isSafeUrl } from '../utils/urls';
import { useInView } from '../hooks/useInView';

const AchievementsSection = ({
  achievements,
  certifications,
  education,
  showAchievements = true,
  showCertifications = true,
  showEducation = true,
}) => {
  const [ref, isVisible] = useInView();

  const hasAny =
    (showAchievements && achievements.length > 0) ||
    (showCertifications && certifications.length > 0) ||
    (showEducation && education.length > 0);

  if (!hasAny) return null;

  return (
    <section
      id="recognition"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-zinc-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Achievements, Certifications & Education"
          subtitle="Awards, competitive milestones, verified learning credentials, and academic background."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Achievements */}
          {showAchievements && achievements.length > 0 && (
            <div className="surface-card p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                  <Award size={18} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-zinc-100">
                  Achievements
                </h3>
              </div>

              <div className="space-y-4">
                {achievements.map((item) => (
                  <div
                    key={item.id || item.title}
                    className="pb-4 last:pb-0 border-b last:border-b-0 border-zinc-800/80"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-zinc-100 leading-snug">
                        {item.title}
                      </h4>
                      {item.highlight && (
                        <span className="shrink-0 font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20 text-amber-300">
                          {item.highlight}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-zinc-500 mt-1">
                      {item.issuer}
                      {item.date ? ` · ${item.date}` : ''}
                    </p>
                    {item.description && (
                      <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {showCertifications && certifications.length > 0 && (
            <div className="surface-card p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
                  <BadgeCheck size={18} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-zinc-100">
                  Certifications
                </h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.id || cert.name}
                    className="pb-4 last:pb-0 border-b last:border-b-0 border-zinc-800/80"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-zinc-100 leading-snug">
                        {cert.name}
                      </h4>
                      {isSafeUrl(cert.credentialUrl) && (
                        <a
                          {...getExternalLinkProps(cert.credentialUrl)}
                          className="text-zinc-400 hover:text-sky-400 transition-colors shrink-0"
                          aria-label={`View credential for ${cert.name}`}
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs font-mono text-zinc-500 mt-1">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {showEducation && education.length > 0 && (
            <div className="surface-card p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-400">
                  <GraduationCap size={18} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-zinc-100">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id || edu.degree}
                    className="pb-4 last:pb-0 border-b last:border-b-0 border-zinc-800/80"
                  >
                    <h4 className="text-sm font-semibold text-zinc-100 leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-zinc-400 mt-1">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-500 mt-1.5">
                      {edu.board && <span>{edu.board}</span>}
                      {edu.year && <span>· {edu.year}</span>}
                      {edu.score && (
                        <span className="text-sky-400">· {edu.score}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
