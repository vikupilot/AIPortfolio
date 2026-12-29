import { useEffect, useState } from 'react';

/**
 * Manages persisted light/dark mode using Tailwind's class strategy.
 */
export function useTheme(defaultMode = 'light', storageKey = 'vk-portfolio-theme') {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return defaultMode;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Ignore storage access issues
    }
    return defaultMode;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {
      // Ignore storage access issues
    }
  }, [theme, storageKey]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme, isDark: theme === 'dark' };
}
