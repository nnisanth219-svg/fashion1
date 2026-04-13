import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-stone/20 py-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + links */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <AppLogo
            text="Kindred"
            iconName="SparklesIcon"
            size={22}
            className="text-sand/60 font-display text-base tracking-wide"
          />
          <div className="flex items-center gap-6 text-sm font-sans font-medium text-stone-light">
            <a href="#gallery" className="hover:text-coral transition-colors duration-300">Collections</a>
            <a href="#makers" className="hover:text-coral transition-colors duration-300">Artisans</a>
            <a href="#waitlist" className="hover:text-coral transition-colors duration-300">Reserve</a>
            <a href="#" className="hover:text-coral transition-colors duration-300">Privacy</a>
            <a href="#" className="hover:text-coral transition-colors duration-300">Terms</a>
          </div>
        </div>

        {/* Social + copyright */}
        <div className="flex items-center gap-5 text-stone-light text-sm font-sans">
          <a href="#" aria-label="Instagram" className="hover:text-coral transition-colors duration-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
            </svg>
          </a>
          <a href="#" aria-label="Pinterest" className="hover:text-coral transition-colors duration-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.03-2.83.19-.77 1.26-5.33 1.26-5.33s-.32-.64-.32-1.59c0-1.49.87-2.61 1.94-2.61.92 0 1.36.69 1.36 1.52 0 .93-.59 2.31-.9 3.59-.26 1.07.54 1.94 1.59 1.94 1.91 0 3.19-2.47 3.19-5.39 0-2.22-1.49-3.89-4.18-3.89-3.04 0-4.93 2.27-4.93 4.8 0 .87.25 1.48.64 1.95.18.21.2.3.14.54-.05.17-.15.59-.19.75-.06.24-.25.33-.46.24-1.29-.53-1.9-1.96-1.9-3.57 0-2.66 2.24-5.85 6.7-5.85 3.57 0 5.92 2.59 5.92 5.38 0 3.68-2.04 6.44-5.01 6.44-1 0-1.95-.54-2.27-1.15l-.63 2.45c-.22.83-.66 1.67-1.06 2.32.8.24 1.64.38 2.51.38 5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
            </svg>
          </a>
          <span className="text-xs text-stone/60">© 2026 Kindred Collective</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;