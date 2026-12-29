import React from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SocialIcon from '../components/SocialIcon';
import SmartImage from '../components/SmartImage';
import { getExternalLinkProps, isSafeUrl } from '../utils/urls';
import { useInView } from '../hooks/useInView';

const ProjectsSection = ({ projects }) => {
  const [ref, isVisible] = useInView();

  if (!projects.length) return null;

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-16 sm:py-20 scroll-mt-28 border-b border-stone-200/80 dark:border-slate-800/80 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects & Technical Contributions"
          subtitle="Production platforms, microservices, and automation frameworks engineered across enterprise and AI-assisted workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => {
            const achievements = Array.isArray(project.achievements)
              ? project.achievements
              : [];
            const technologies = Array.isArray(project.technologies)
              ? project.technologies
              : [];
            const hasGithub = isSafeUrl(project.githubUrl);
            const hasExternal = isSafeUrl(project.externalUrl);

            return (
              <article
                key={project.id || project.name}
                className="surface-card flex flex-col overflow-hidden"
              >
                {project.image && (
                  <div className="h-44 border-b border-stone-200 dark:border-slate-800 overflow-hidden">
                    <SmartImage
                      src={project.image}
                      alt={project.name}
                      fallbackText={project.name?.slice(0, 2).toUpperCase()}
                      className="w-full h-full object-cover"
                      fallbackClassName="w-full h-full text-2xl"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start gap-3 min-w-0">
                      {project.logo && (
                        <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-stone-200 dark:border-slate-800">
                          <SmartImage
                            src={project.logo}
                            alt={`${project.name} logo`}
                            fallbackText={project.name?.slice(0, 2).toUpperCase()}
                            className="w-full h-full object-contain p-1"
                            fallbackClassName="w-full h-full text-xs"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          {project.category && (
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-indigo-600 dark:text-indigo-400">
                              {project.category}
                            </span>
                          )}
                          {project.featured && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-indigo-500/10 dark:border-indigo-400/25 dark:text-indigo-300">
                              Featured
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-slate-50 leading-snug">
                          {project.name}
                        </h3>
                        <p className="text-xs text-stone-500 dark:text-slate-500 mt-1">
                          {project.organization}
                          {project.duration ? ` · ${project.duration}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {hasGithub && (
                        <a
                          {...getExternalLinkProps(project.githubUrl)}
                          className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:text-indigo-600 hover:border-indigo-300 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-300 dark:hover:border-slate-700 transition-colors"
                          aria-label={`${project.name} on GitHub`}
                        >
                          <SocialIcon name="github" className="w-4 h-4" />
                        </a>
                      )}
                      {hasExternal && (
                        <a
                          {...getExternalLinkProps(project.externalUrl)}
                          className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:text-indigo-600 hover:border-indigo-300 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-300 dark:hover:border-slate-700 transition-colors"
                          aria-label={`Open ${project.name}`}
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {project.description && (
                    <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  )}

                  {achievements.length > 0 && (
                    <ul className="space-y-2 text-sm text-stone-700 dark:text-slate-300 leading-relaxed mb-5">
                      {achievements.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto pt-4 border-t border-stone-200/80 dark:border-slate-800 space-y-3">
                    {technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {technologies.map((tech) => (
                          <span key={tech} className="tag-pill-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {!hasGithub && !hasExternal && project.visibilityNote && (
                      <p className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-slate-500">
                        <Lock size={12} aria-hidden="true" />
                        <span>{project.visibilityNote}</span>
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
