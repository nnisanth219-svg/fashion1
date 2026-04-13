'use client';
import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        scrolled
          ? 'py-3 bg-ink-deep/80 backdrop-blur-xl border-b border-stone/20' :'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            text="Kindred"
            iconName="SparklesIcon"
            size={28}
            className="text-sand font-display text-xl tracking-wide"
          />
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-10 text-xs font-sans font-medium tracking-widest uppercase text-sand/50">
          <a
            href="#gallery"
            className="hover:text-coral transition-colors duration-300"
          >
            Collections
          </a>
          <a
            href="#makers"
            className="hover:text-coral transition-colors duration-300"
          >
            Artisans
          </a>
          <a
            href="#waitlist"
            className="hover:text-coral transition-colors duration-300"
          >
            Reserve
          </a>
        </div>

        {/* CTA */}
        <button
          onClick={scrollToWaitlist}
          className="btn-primary font-sans font-medium text-xs tracking-widest uppercase px-6 py-2.5 rounded"
        >
          Request Access
        </button>
      </div>
    </nav>
  );
};

export default Header;