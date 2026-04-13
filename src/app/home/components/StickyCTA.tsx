'use client';
import React, { useEffect, useState } from 'react';

const StickyCTA: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [pastForm, setPastForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Show after one viewport scroll
      setVisible(scrollY > windowHeight * 0.8);

      // Hide when waitlist section is visible
      const waitlistEl = document.getElementById('waitlist');
      if (waitlistEl) {
        const rect = waitlistEl.getBoundingClientRect();
        setPastForm(rect.top < windowHeight * 0.5);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shouldShow = visible && !pastForm;

  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="sticky-cta fixed bottom-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between"
      style={{
        transform: shouldShow ? 'translateY(0)' : 'translateY(100%)',
        opacity: shouldShow ? 1 : 0,
        pointerEvents: shouldShow ? 'auto' : 'none',
      }}
    >
      <div className="hidden md:flex items-center gap-4">
        <div
          className="w-2 h-2 rounded-full bg-coral"
          style={{ boxShadow: '0 0 8px rgba(201,123,99,0.6)', animation: 'pulse 2s ease-in-out infinite' }}
        />
        <p className="font-sans text-sm font-light text-sand/60">
          <span className="text-sand font-medium">52 member spots</span> remaining for Winter 2025
        </p>
      </div>

      <button
        onClick={scrollToWaitlist}
        className="float-glow btn-primary font-sans font-medium text-sm tracking-widest uppercase px-8 py-3 rounded ml-auto"
        aria-label="Reserve your spot on the waitlist"
      >
        Reserve Your Spot
      </button>
    </div>
  );
};

export default StickyCTA;