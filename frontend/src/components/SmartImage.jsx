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
        className={`flex items-center justify-center bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono font-semibold ${fallbackClassName}`}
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
