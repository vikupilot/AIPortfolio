import React, { useEffect, useState } from 'react';
import { portfolioData } from '../utils/portfolioData';
import { useTheme } from '../hooks/useTheme';
import Header from '../sections/Header';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import ExperienceSection from '../sections/ExperienceSection';
import SkillsSection from '../sections/SkillsSection';
import ProjectsSection from '../sections/ProjectsSection';
import AchievementsSection from '../sections/AchievementsSection';
import ContentLibrarySection from '../sections/ContentLibrarySection';
import CreatorSection from '../sections/CreatorSection';
import Footer from '../sections/Footer';

const getInitialView = (defaultView) => {
  if (typeof window === 'undefined') return defaultView;
  const hash = window.location.hash.replace('#', '');
  if (hash === 'professional' || hash === 'engineering') return 'professional';
  if (hash === 'content' || hash === 'creator') return 'content';
  return defaultView;
};

const Portfolio = () => {
  const {
    siteConfig,
    profile,
    experience,
    skills,
    projects,
    achievements,
    certifications,
    education,
    socialLinks,
    contentLibrary,
  } = portfolioData;

  const sections = siteConfig.sections || {};
  const defaultView = siteConfig.defaultView || 'content';

  const [activeView, setActiveView] = useState(() => getInitialView(defaultView));
  const { isDark, toggleTheme } = useTheme(
    siteConfig.theme?.defaultMode || 'light',
    siteConfig.theme?.storageKey || 'vk-portfolio-theme'
  );

  const handleViewChange = (nextView) => {
    setActiveView(nextView);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${nextView}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (siteConfig.seo?.title) {
      document.title = siteConfig.seo.title;
    }
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && siteConfig.seo?.description) {
      metaDescription.setAttribute('content', siteConfig.seo.description);
    }
  }, [siteConfig.seo]);

  const currentViewConfig = siteConfig.views?.[activeView] || {};

  return (
    <div className="min-h-screen bg-[#fafaf9] text-zinc-900 dark:bg-[#0b0f17] dark:text-slate-100 relative overflow-x-clip transition-colors duration-200">
      <div className="ambient-grid" aria-hidden="true" />

      <Header
        brand={siteConfig.brand}
        activeView={activeView}
        onViewChange={handleViewChange}
        views={siteConfig.views}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="relative z-10">
        {sections.hero !== false && (
          <HeroSection
            profile={profile}
            heroActions={siteConfig.heroActions}
            socialLinks={socialLinks}
            activeView={activeView}
            viewConfig={currentViewConfig}
            onSwitchView={handleViewChange}
            contentEntries={contentLibrary.entries}
          />
        )}

        {activeView === 'content' ? (
          <>
            {sections.contentLibrary !== false && (
              <ContentLibrarySection
                contentLibrary={contentLibrary}
                config={siteConfig.contentLibrary}
              />
            )}

            {sections.creator !== false && (
              <CreatorSection
                socialLinks={socialLinks}
                profile={profile}
                onSwitchView={handleViewChange}
                switchLabel={currentViewConfig?.switchButtonLabel}
                switchTarget="professional"
              />
            )}
          </>
        ) : (
          <>
            {sections.about !== false && <AboutSection about={profile.about} />}

            {sections.experience !== false && (
              <ExperienceSection experience={experience} />
            )}

            {sections.skills !== false && <SkillsSection skills={skills} />}

            {sections.projects !== false && <ProjectsSection projects={projects} />}

            <AchievementsSection
              achievements={achievements}
              certifications={certifications}
              education={education}
              showAchievements={sections.achievements !== false}
              showCertifications={sections.certifications !== false}
              showEducation={sections.education !== false}
            />

            {sections.creator !== false && (
              <CreatorSection
                socialLinks={socialLinks}
                profile={profile}
                onSwitchView={handleViewChange}
                switchLabel={currentViewConfig?.switchButtonLabel}
                switchTarget="content"
              />
            )}
          </>
        )}
      </main>

      <Footer
        brand={siteConfig.brand}
        footer={siteConfig.footer}
        activeView={activeView}
        onViewChange={handleViewChange}
        views={siteConfig.views}
        socialLinks={socialLinks}
      />
    </div>
  );
};

export default Portfolio;
