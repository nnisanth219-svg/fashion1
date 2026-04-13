'use client';
import React, { useState, useEffect, useRef } from 'react';

const TOTAL_SPOTS = 52;

const seasons = [
  {
    id: 'spring',
    label: 'Spring',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7" aria-hidden="true">
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M20 4v4M20 32v4M4 20h4M32 20h4M7.5 7.5l3 3M29.5 29.5l3 3M7.5 32.5l3-3M29.5 10.5l3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M15 16c0-2.8 2.2-5 5-5s5 2.2 5 5c0 1.5-.7 2.9-1.7 3.8L20 26l-3.3-6.2A5 5 0 0115 16z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      </svg>
    ),
    description: 'Growth',
  },
  {
    id: 'summer',
    label: 'Summer',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7" aria-hidden="true">
        <circle cx="20" cy="20" r="7" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M20 5v5M20 30v5M5 20h5M30 20h5M9.4 9.4l3.5 3.5M27.1 27.1l3.5 3.5M9.4 30.6l3.5-3.5M27.1 12.9l3.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    description: 'Abundance',
  },
  {
    id: 'autumn',
    label: 'Autumn',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7" aria-hidden="true">
        <path d="M20 8c-4 4-8 8-8 14a8 8 0 0016 0c0-6-4-10-8-14z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M20 22c0 0-4-4-6-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M20 32v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    description: 'Harvest',
  },
  {
    id: 'winter',
    label: 'Winter',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7" aria-hidden="true">
        <path d="M20 6v28M6 20h28M9.4 9.4l21.2 21.2M30.6 9.4L9.4 30.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="20" cy="6" r="1.5" stroke="currentColor" strokeWidth="1"/>
        <circle cx="20" cy="34" r="1.5" stroke="currentColor" strokeWidth="1"/>
        <circle cx="6" cy="20" r="1.5" stroke="currentColor" strokeWidth="1"/>
        <circle cx="34" cy="20" r="1.5" stroke="currentColor" strokeWidth="1"/>
      </svg>
    ),
    description: 'Reflection',
  },
];

const WaitlistSection: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedSeason, setSelectedSeason] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [spotCount, setSpotCount] = useState(TOTAL_SPOTS);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Simulate live counter ticking down slowly
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotCount((prev: number) => {
        if (prev <= 45) {
          clearInterval(interval);
          return prev;
        }
        return prev - 1;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    sectionRef.current?.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;
    // Form submission would connect to backend here
    setSubmitted(true);
  };

  return (
    <section
      id="waitlist"
      ref={sectionRef}
      className="letter-section py-32 px-6 md:px-10 relative overflow-hidden"
    >
      {/* Atmospheric bokeh */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(201,123,99,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(139,143,152,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Letter header */}
        <div className="text-center mb-16 reveal-on-scroll">
          <div className="divider-accent mb-10" />
          <span className="font-sans text-xs font-medium tracking-[0.4em] uppercase text-coral/70 block mb-6">
            Join the community
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-light italic leading-tight text-sand mb-8">
            Winter 2025<br />is taking shape.
          </h2>

          {/* Scarcity counter */}
          <div
            className="inline-flex items-center gap-4 px-6 py-3 rounded border border-stone/30 mb-8"
            style={{ background: 'rgba(26, 31, 46, 0.6)', backdropFilter: 'blur(10px)' }}
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-coral"
                style={{ boxShadow: '0 0 8px rgba(201,123,99,0.6)' }}
              />
              <span className="font-display text-2xl font-light text-sand counter-display">
                {spotCount}
              </span>
            </div>
            <span className="font-sans text-xs text-sand/50 leading-tight max-w-[160px]">
              member spots remaining for Winter 2025
            </span>
          </div>

          <p className="font-sans font-light text-base text-sand/55 leading-relaxed max-w-md mx-auto">
            Membership is limited by what our artisans can craft. Share your details and we'll notify you when your collection is ready.
          </p>
        </div>

        {/* Form — styled as a handwritten letter */}
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="reveal-on-scroll delay-200 space-y-6"
            noValidate
          >
            {/* Letter salutation */}
            <div
              className="p-8 rounded border border-stone/25 space-y-6"
              style={{ background: 'rgba(37, 43, 61, 0.4)', backdropFilter: 'blur(12px)' }}
            >
              <p className="font-display text-base font-light italic text-sand/50 mb-6">
                Hello Kindred,
              </p>

              {/* Name + email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="first-name"
                    className="font-sans text-xs font-medium tracking-widest uppercase text-stone-light block mb-2"
                  >
                    First name
                  </label>
                  <input
                    id="first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Your first name"
                    required
                    className="kindred-input w-full px-4 py-3 rounded font-sans text-sm"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="font-sans text-xs font-medium tracking-widest uppercase text-stone-light block mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="kindred-input w-full px-4 py-3 rounded font-sans text-sm"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Season selector */}
              <div>
                <label className="font-sans text-xs font-medium tracking-widest uppercase text-stone-light block mb-4">
                  Which season resonates most?{' '}
                  <span className="text-stone/50 normal-case tracking-normal font-light">
                    (optional)
                  </span>
                </label>
                <div className="grid grid-cols-4 gap-3" role="group" aria-label="Season preference">
                  {seasons.map((season) => (
                    <button
                      key={season.id}
                      type="button"
                      onClick={() =>
                        setSelectedSeason(
                          selectedSeason === season.id ? null : season.id
                        )
                      }
                      className={`season-btn flex flex-col items-center gap-2 py-4 px-2 rounded ${
                        selectedSeason === season.id ? 'selected' : ''
                      }`}
                      aria-pressed={selectedSeason === season.id}
                      aria-label={`${season.label} — ${season.description}`}
                    >
                      <span
                        className={`transition-colors duration-300 ${
                          selectedSeason === season.id
                            ? 'text-coral' :'text-sand/40'
                        }`}
                      >
                        {season.icon}
                      </span>
                      <span
                        className={`font-sans text-[10px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                          selectedSeason === season.id
                            ? 'text-coral' :'text-stone-light'
                        }`}
                      >
                        {season.label}
                      </span>
                      <span
                        className={`font-display text-xs italic transition-colors duration-300 ${
                          selectedSeason === season.id
                            ? 'text-sand/70' :'text-stone/50'
                        }`}
                      >
                        {season.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Letter closing */}
              <div className="pt-2 border-t border-stone/20">
                <p className="font-display text-sm font-light italic text-sand/40 mb-6">
                  Count me in. — {firstName || 'A future member'}
                </p>

                <button
                  type="submit"
                  className="btn-primary w-full font-sans font-medium text-sm tracking-widest uppercase py-4 rounded"
                >
                  Reserve My Spot
                </button>

                <p className="text-center font-sans text-xs text-stone/50 mt-4 leading-relaxed">
                  No spam. Just one notification when your collection is ready.
                </p>
              </div>
            </div>
          </form>
        ) : (
          /* Success state */
          <div
            className="reveal-on-scroll is-visible text-center p-12 rounded border border-coral/30"
            style={{ background: 'rgba(37, 43, 61, 0.5)', backdropFilter: 'blur(12px)' }}
          >
            <div className="w-12 h-12 rounded-full border border-coral/50 flex items-center justify-center mx-auto mb-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-coral">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <h3 className="font-display text-2xl font-light italic text-sand mb-3">
              You're on the list.
            </h3>
            <p className="font-sans font-light text-base text-sand/55 leading-relaxed max-w-sm mx-auto">
              We'll reach out to{' '}
              <span className="text-coral">{firstName}</span>{' '}
              when Winter 2025 launches. Until then — stay inspired.
            </p>
          </div>
        )}

        {/* Craft note */}
        <p className="reveal-on-scroll delay-400 text-center font-display text-sm font-light italic text-stone/50 mt-10">
          "Limited only by the time our artisans need to create."
        </p>
      </div>
    </section>
  );
};

export default WaitlistSection;