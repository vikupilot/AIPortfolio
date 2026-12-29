import React, { useEffect, useMemo } from 'react';
import { portfolioData } from '../utils/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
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

  const navigation = useMemo(() => {
    const items = siteConfig.navigation || [];
    return items.filter((item) => {
      if (item.id === 'home') return sections.hero !== false;
      if (item.id === 'about') return sections.about !== false;
      if (item.id === 'experience') return sections.experience !== false;
      if (item.id === 'skills') return sections.skills !== false;
      if (item.id === 'projects') return sections.projects !== false;
      if (item.id === 'content') return sections.contentLibrary !== false;
      if (item.id === 'creator') return sections.creator !== false;
      return true;
    });
  }, [siteConfig.navigation, sections]);

  const navIds = useMemo(() => navigation.map((item) => item.id), [navigation]);
  const activeSection = useActiveSection(navIds);

  useEffect(() => {
    if (siteConfig.seo?.title) {
      document.title = siteConfig.seo.title;
    }

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && siteConfig.seo?.description) {
      metaDescription.setAttribute('content', siteConfig.seo.description);
    }
  }, [siteConfig.seo]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-x-clip">
      {/* Subtle architectural dot/grid backdrop */}
      <div className="ambient-grid" aria-hidden="true" />

      <Header
        brand={siteConfig.brand}
        navigation={navigation}
        activeSection={activeSection}
      />

      <main id="main-content" className="relative z-10">
        {sections.hero !== false && (
          <HeroSection
            profile={profile}
            heroActions={siteConfig.heroActions}
            socialLinks={socialLinks}
          />
        )}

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

        {sections.contentLibrary !== false && (
          <ContentLibrarySection
            contentLibrary={contentLibrary}
            config={siteConfig.contentLibrary}
          />
        )}

        {sections.creator !== false && (
          <CreatorSection socialLinks={socialLinks} profile={profile} />
        )}
      </main>

      <Footer
        brand={siteConfig.brand}
        footer={siteConfig.footer}
        navigation={navigation}
        socialLinks={socialLinks}
      />
    </div>
  );
};

export default Portfolio;
