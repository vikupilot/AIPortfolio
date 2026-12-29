import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently visible in the viewport for nav highlighting.
 * Uses scroll position fallback so the very top and bottom sections stay accurate.
 */
export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');
  const idsKey = sectionIds.join('|');

  useEffect(() => {
    const ids = idsKey ? idsKey.split('|') : [];
    if (!ids.length || typeof window === 'undefined') return undefined;

    setActiveSection(ids[0]);

    const updateActive = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom, activate the last section (Contact/Connect)
      if (docHeight - viewportBottom < 60) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      const offset = 150; // header (64px) + section nav (44px) + breathing room
      let current = ids[0];

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + offset >= top) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [idsKey]);

  return activeSection;
}
