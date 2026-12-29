import React, { useState } from 'react';
import { resolveAssetPath } from '../utils/urls';

/**
 * Lazy-loaded image wrapper that degrades gracefully to a monogram fallback
 * whenever a configured path is empty or fails to load.
 */
const SmartImage = ({
  src,
  alt,
  fallbackText = 'VK',
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);
  const resolved = resolveAssetPath(src);

  if (!resolved || hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-stone-100 border border-stone-200 text-stone-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 font-mono font-semibold ${fallbackClassName}`}
        aria-label={alt}
      >
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export default SmartImage;
