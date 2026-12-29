/**
 * Safe URL, asset resolution, and date formatting helpers.
 */

const SAFE_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

/**
 * Validates that a URL is non-empty and uses a safe protocol or relative path.
 */
export function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return false;

  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('#')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return SAFE_PROTOCOLS.includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Returns safe anchor props for external links.
 */
export function getExternalLinkProps(url) {
  if (!isSafeUrl(url)) return {};
  const trimmed = url.trim();
  const isExternal = /^https?:\/\//i.test(trimmed);
  return isExternal
    ? { href: trimmed, target: '_blank', rel: 'noopener noreferrer' }
    : { href: trimmed };
}

/**
 * Resolves a configured asset path against CRA's PUBLIC_URL so static hosting
 * under subpaths (e.g. GitHub Pages) works cleanly.
 */
export function resolveAssetPath(assetPath) {
  if (!assetPath || typeof assetPath !== 'string') return '';
  const trimmed = assetPath.trim();
  if (!trimmed) return '';
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;

  const base = (process.env.PUBLIC_URL || '').replace(/\/+$/, '');
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${normalized}`;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable date with weekday
 * so visitors can identify which day a post was published.
 */
export function formatDisplayDate(dateString) {
  if (!dateString || typeof dateString !== 'string') return '';
  const parsed = new Date(`${dateString.trim()}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;

  return parsed.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Safely parses a date string into a timestamp for sorting newest-first.
 */
export function toTimestamp(dateString) {
  if (!dateString || typeof dateString !== 'string') return 0;
  const parsed = Date.parse(dateString.trim());
  return Number.isNaN(parsed) ? 0 : parsed;
}
