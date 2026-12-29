import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SmartImage from '../components/SmartImage';
import { useInView } from '../hooks/useInView';

const ExperienceSection = ({ experience }) => {
  const [ref, isVisible] = useInView();

  if (!experience.length) return null;

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-zinc-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Career Timeline"
          subtitle="Roles, systems owned, and measurable engineering outcomes across enterprise platforms, distributed systems, and AI-assisted workflows."
        />

        <div className="relative space-y-6">
          {/* Subtle vertical timeline line */}
          <div
            className="hidden md:block absolute left-6 top-6 bottom-6 w-px bg-zinc-800"
            aria-hidden="true"
          />

          {experience.map((item) => {
            const responsibilities = Array.isArray(item.responsibilities)
              ? item.responsibilities
              : [];
            const achievements = Array.isArray(item.achievements)
              ? item.achievements
              : [];
            const technologies = Array.isArray(item.technologies)
              ? item.technologies
              : [];

            return (
              <article
                key={item.id || `${item.company}-${item.duration}`}
                className="relative md:pl-16"
              >
                {/* Logo / Monogram Node */}
                <div className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-xl overflow-hidden z-10 bg-zinc-950">
                  <SmartImage
                    src={item.logo}
                    alt={`${item.company} logo`}
                    fallbackText={item.monogram || item.company?.slice(0, 2).toUpperCase()}
                    className="w-full h-full object-contain p-1.5"
                    fallbackClassName="w-full h-full text-xs rounded-xl text-sky-400"
                  />
                </div>

                <div className="surface-card p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <div className="md:hidden w-9 h-9 rounded-lg overflow-hidden shrink-0">
                          <SmartImage
                            src={item.logo}
                            alt={`${item.company} logo`}
                            fallbackText={item.monogram || item.company?.slice(0, 2).toUpperCase()}
                            className="w-full h-full object-contain"
                            fallbackClassName="w-full h-full text-[11px] rounded-lg text-sky-400"
                          />
                        </div>
                        <h3 className="text-xl font-semibold text-zinc-50">
                          {item.role}
                        </h3>
                      </div>

                      <p className="text-base font-medium text-sky-400">
                        {item.company}
                        {item.project && (
                          <span className="text-zinc-500 font-normal">
                            {' '}· {item.project}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono text-zinc-400 shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} aria-hidden="true" />
                        {item.duration}
                      </span>
                      <div className="flex items-center gap-3">
                        {item.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} aria-hidden="true" />
                            {item.location}
                          </span>
                        )}
                        {item.employmentType && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-300">
                            <Briefcase size={11} aria-hidden="true" />
                            {item.employmentType}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {item.summary && (
                    <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                      {item.summary}
                    </p>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {responsibilities.length > 0 && (
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 mb-3">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2.5 text-sm text-zinc-300 leading-relaxed">
                          {responsibilities.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-600 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {achievements.length > 0 && (
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 mb-3">
                          Impact &amp; Achievements
                        </h4>
                        <ul className="space-y-2.5 text-sm text-zinc-300 leading-relaxed">
                          {achievements.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {technologies.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
                      {technologies.map((tech) => (
                        <span key={tech} className="tag-pill-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
