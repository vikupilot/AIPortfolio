import rawSiteConfig from '../resources/site-config.json';
import rawProfile from '../resources/profile.json';
import rawExperience from '../resources/experience.json';
import rawSkills from '../resources/skills.json';
import rawProjects from '../resources/projects.json';
import rawAchievements from '../resources/achievements.json';
import rawCertifications from '../resources/certifications.json';
import rawEducation from '../resources/education.json';
import rawSocialLinks from '../resources/social-links.json';
import rawContentLibrary from '../resources/content-library.json';
import { toTimestamp } from './urls';

const asArray = (value) => (Array.isArray(value) ? value : []);
const asObject = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});

/**
 * Centralized, validated loader for all JSON-driven portfolio data.
 * Components consume this module rather than hardcoding portfolio values.
 */
function buildPortfolioData() {
  const siteConfig = asObject(rawSiteConfig);
  const profile = asObject(rawProfile);
  const skills = asObject(rawSkills);
  const contentLibrary = asObject(rawContentLibrary);

  const sortedContentEntries = [...asArray(contentLibrary.entries)].sort(
    (a, b) => toTimestamp(b?.publishedDate) - toTimestamp(a?.publishedDate)
  );

  // Derive categories dynamically so adding a new category to any entry works automatically.
  const configuredCategories = asArray(contentLibrary.categories).filter(Boolean);
  const derivedCategories = Array.from(
    new Set([
      'All',
      ...configuredCategories.filter((c) => c !== 'All'),
      ...sortedContentEntries.map((item) => item?.category).filter(Boolean),
    ])
  );

  return {
    siteConfig: {
      brand: asObject(siteConfig.brand),
      seo: asObject(siteConfig.seo),
      defaultView: siteConfig.defaultView || 'content',
      views: asObject(siteConfig.views),
      theme: asObject(siteConfig.theme),
      sections: asObject(siteConfig.sections),
      heroActions: asObject(siteConfig.heroActions),
      contentLibrary: asObject(siteConfig.contentLibrary),
      footer: asObject(siteConfig.footer),
    },
    profile: {
      ...profile,
      roles: asArray(profile.roles),
      about: {
        ...asObject(profile.about),
        paragraphs: asArray(profile.about?.paragraphs),
        pillars: asArray(profile.about?.pillars),
        stats: asArray(profile.about?.stats),
        interests: asArray(profile.about?.interests),
      },
      availability: asObject(profile.availability),
      contact: asObject(profile.contact),
    },
    experience: asArray(rawExperience),
    skills: {
      ...skills,
      categories: asArray(skills.categories),
    },
    projects: asArray(rawProjects),
    achievements: asArray(rawAchievements),
    certifications: asArray(rawCertifications),
    education: asArray(rawEducation),
    socialLinks: asArray(rawSocialLinks),
    contentLibrary: {
      categories: derivedCategories,
      entries: sortedContentEntries,
    },
  };
}

export const portfolioData = buildPortfolioData();
