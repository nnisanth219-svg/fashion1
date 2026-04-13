'use client';
import React, { useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: "Opening my first collection felt like unwrapping something precious. The ceramic bowl alone—perfect glaze, substantial weight—made me realize how rare true craftsmanship has become.",
    name: 'Eleanor Reese',
    context: 'Member since Fall 2024 · Portland, OR',
    initials: 'ER',
  },
  {
    quote: "I now own five pieces from the same ceramicist. Each one is slightly different, and that's the point. You can feel the intention in every curve.",
    name: 'Samuel Chen',
    context: 'Interior designer · San Francisco, CA',
    initials: 'SC',
  },
  {
    quote: "Gifted the Winter collection to my sister. She said it was the first time in years a present made her feel truly seen. That's the Kindred difference.",
    name: 'Margaret Oduya',
    context: 'Annual gift member · Chicago, IL',
    initials: 'MO',
  },
];

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    sectionRef.current?.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 md:px-10"
      style={{ background: 'linear-gradient(to bottom, #0f1419, #1a1f2e)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 reveal-on-scroll">
          <span className="font-sans text-xs font-medium tracking-[0.4em] uppercase text-coral/70 block mb-4">
            From our community
          </span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light italic text-sand">
            What members discover
          </h2>
          <div className="divider-accent mt-6" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i: number) => (
            <div
              key={i}
              className={`testimonial-card reveal-on-scroll delay-${(i + 1) * 150} rounded p-8 flex flex-col`}
            >
              {/* Quote mark */}
              <div className="mb-6 text-stone/40">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.736-1.325-.972V12.5c0-1.584.655-2.826 1.966-3.728l-1.326-1.58c-1.339.891-2.217 1.993-2.634 3.31-.383 1.205-.291 2.47-.291 4.296h4.3zM18.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.736-1.325-.972V12.5c0-1.584.655-2.826 1.966-3.728l-1.326-1.58c-1.339.891-2.217 1.993-2.634 3.31-.383 1.205-.291 2.47-.291 4.296h4.3z"/>
                </svg>
              </div>

              {/* Quote */}
              <p className="font-display text-lg font-light italic leading-relaxed text-sand/75 flex-1 mb-8">
                {t.quote}
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-display text-sm font-light text-sand border border-stone/40"
                  style={{ background: 'rgba(139, 143, 152, 0.3)' }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-sand">{t.name}</p>
                  <p className="font-sans text-xs text-stone-light mt-0.5">{t.context}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;