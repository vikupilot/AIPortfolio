import React, { useEffect, useRef } from 'react';

const StarsBackground = () => {
  const starsRef = useRef(null);

  useEffect(() => {
    const createStar = () => {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 3 + 's';
      star.style.animationDuration = (Math.random() * 3 + 2) + 's';
      return star;
    };

    const starsContainer = starsRef.current;
    if (starsContainer) {
      // Create stars
      for (let i = 0; i < 100; i++) {
        starsContainer.appendChild(createStar());
      }
    }

    return () => {
      if (starsContainer) {
        starsContainer.innerHTML = '';
      }
    };
  }, []);

  return <div ref={starsRef} className="stars" />;
};

export default StarsBackground;