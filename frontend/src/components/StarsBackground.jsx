import React, { useEffect, useRef } from 'react';

const StarsBackground = () => {
  const starsRef = useRef(null);
  const cosmicDustRef = useRef(null);

  useEffect(() => {
    const createStar = (size = 'small') => {
      const star = document.createElement('div');
      star.className = `star ${size}`;
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 3 + 's';
      star.style.animationDuration = (Math.random() * 3 + 2) + 's';
      return star;
    };

    const createCosmicDust = () => {
      const dust = document.createElement('div');
      dust.className = 'cosmic-dust';
      dust.style.left = Math.random() * 100 + '%';
      dust.style.top = Math.random() * 100 + '%';
      dust.style.animationDelay = Math.random() * 15 + 's';
      dust.style.animationDuration = (Math.random() * 10 + 15) + 's';
      return dust;
    };

    const createShootingStar = () => {
      const shootingStar = document.createElement('div');
      shootingStar.className = 'shooting-star';
      shootingStar.style.top = Math.random() * 50 + '%';
      shootingStar.style.right = '0px';
      shootingStar.style.animationDelay = Math.random() * 10 + 's';
      shootingStar.style.animationDuration = (Math.random() * 2 + 3) + 's';
      return shootingStar;
    };

    const starsContainer = starsRef.current;
    const dustContainer = cosmicDustRef.current;

    if (starsContainer) {
      // Create different sizes of stars
      for (let i = 0; i < 150; i++) {
        starsContainer.appendChild(createStar('small'));
      }
      for (let i = 0; i < 50; i++) {
        starsContainer.appendChild(createStar('medium'));
      }
      for (let i = 0; i < 20; i++) {
        starsContainer.appendChild(createStar('large'));
      }

      // Create shooting stars
      for (let i = 0; i < 3; i++) {
        starsContainer.appendChild(createShootingStar());
      }
    }

    if (dustContainer) {
      // Create cosmic dust particles
      for (let i = 0; i < 30; i++) {
        dustContainer.appendChild(createCosmicDust());
      }
    }

    return () => {
      if (starsContainer) {
        starsContainer.innerHTML = '';
      }
      if (dustContainer) {
        dustContainer.innerHTML = '';
      }
    };
  }, []);

  return (
    <>
      {/* Space background with gradient */}
      <div className="space-background" />
      
      {/* Stars */}
      <div ref={starsRef} className="stars" />
      
      {/* Cosmic dust */}
      <div ref={cosmicDustRef} className="stars" />
      
      {/* Moon */}
      <div className="moon" />
      
      {/* Planets */}
      <div className="planet small" />
      <div className="planet medium" />
      
      {/* Aurora effect */}
      <div className="aurora" />
      
      {/* Grid overlay */}
      <div className="space-grid" />
    </>
  );
};

export default StarsBackground;