import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ brand, navigation, activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80'
          : 'bg-zinc-950/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-sky-500 focus:text-zinc-950 focus:font-medium"
      >
        Skip to content
      </a>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <nav
          className="flex items-center justify-between h-16"
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-mono text-lg font-bold tracking-tight text-zinc-50 hover:text-white transition-colors"
            aria-label={`${brand.name || 'Portfolio'} home`}
          >
            {brand.shortName || 'VK'}
            <span className="text-sky-400">{brand.logoAccent || '.'}</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-sky-400 bg-sky-400/10'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-md text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-zinc-800 bg-zinc-950/98 backdrop-blur-md"
        >
          <div className="max-w-6xl mx-auto px-5 py-3 flex flex-col gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-sky-400 bg-sky-400/10'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
