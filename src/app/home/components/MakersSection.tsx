'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const stats = [
{ value: '32', label: 'Independent artisans' },
{ value: '4', label: 'Seasonal releases' },
{ value: '100%', label: 'Small batch only' },
{ value: '52', label: 'Winter spots available' }];


const MakersSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="makers"
      ref={sectionRef}
      className="py-32 px-6 md:px-10 relative overflow-hidden"
      style={{ background: '#0f1419' }}>

      {/* Atmospheric glow */}
      <div
        className="absolute top-1/2 left-1/4 pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(201,123,99,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'translate(-50%, -50%)'
        }} />


      <div className="max-w-7xl mx-auto">
        {/* Marquee — featured artisans */}
        <div className="mb-24 overflow-hidden">
          <p className="reveal-on-scroll font-sans text-[10px] font-medium tracking-[0.5em] uppercase text-stone/60 text-center mb-8">
            Artisans in our network
          </p>
          <div className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #0f1419, transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #0f1419, transparent)' }} />
            <div className="overflow-hidden">
              <div className="animate-marquee inline-flex">
                {[
                'Mara & Co. · Textiles',
                'Thomas Clay Works · Ceramics',
                'Olive & Roots · Apothecary',
                'Wren Leather Studio · Leather',
                'Hearth & Hammer · Metalwork',
                'Stillwater Weavers · Fiber',
                'Wildcraft Paper · Stationery',
                'Foundry Goods · Woodwork',
                'Mara & Co. · Textiles',
                'Thomas Clay Works · Ceramics',
                'Olive & Roots · Apothecary',
                'Wren Leather Studio · Leather',
                'Hearth & Hammer · Metalwork',
                'Stillwater Weavers · Fiber',
                'Wildcraft Paper · Stationery',
                'Foundry Goods · Woodwork'].
                map((artisan: string, i: number) =>
                <span
                  key={i}
                  className="font-display text-xl font-light italic text-sand/30 mx-10 whitespace-nowrap hover:text-sand/60 transition-colors duration-300 cursor-default">

                    {artisan}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left — image composition */}
          <div className="reveal-left relative">
            <div className="relative rounded overflow-hidden img-frame aspect-[4/5]">
              <AppImage
                src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b"
                alt="Artisan shaping wood in a sunlit workshop surrounded by tools and raw materials"
                fill
                className="object-cover"
                style={{ filter: 'brightness(0.6) saturate(0.65)' } as React.CSSProperties} />

              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/60 via-transparent to-transparent" />
              <div className="scan-line" />
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -bottom-8 -right-6 md:-right-12 p-6 rounded border border-stone/30 max-w-[200px]"
              style={{
                background: 'rgba(37, 43, 61, 0.9)',
                backdropFilter: 'blur(20px)'
              }}>

              <p className="font-display text-4xl font-light italic text-coral mb-1">32</p>
              <p className="font-sans text-xs font-medium tracking-widest uppercase text-sand/50">
                Independent<br />Artisans
              </p>
            </div>

            {/* Small accent image */}
            <div
              className="absolute -top-6 -left-6 md:-left-10 w-28 h-28 rounded overflow-hidden img-frame border border-stone/30">

              <AppImage
                src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9"
                alt="Close-up of hands weaving natural fibers on a wooden loom"
                width={112}
                height={112}
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.65) saturate(0.7)' } as React.CSSProperties} />

            </div>
          </div>

          {/* Right — text content */}
          <div className="space-y-10 reveal-right delay-200">
            <div>
              <span className="font-sans text-xs font-medium tracking-[0.4em] uppercase text-coral/70 block mb-5">
                Our Approach
              </span>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight text-sand mb-6">
                We curate only what<br />
                <span className="italic">artisans can create</span><br />
                with care.
              </h2>
              <p className="font-sans font-light text-base text-sand/55 leading-relaxed max-w-md">
                Every artisan in the Kindred community works independently or in small studios. We partner only after visiting their workspace and understanding their process. When an artisan reaches capacity, we wait. Quality over quantity, always.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-8 pt-4">
              {stats.map((stat, i: number) =>
              <div key={i} className={`stat-accent reveal-on-scroll delay-${(i + 1) * 100}`}>
                  <p className="font-display text-3xl font-light text-sand mb-1 counter-display">
                    {stat.value}
                  </p>
                  <p className="font-sans text-xs font-medium tracking-wider uppercase text-stone-light">
                    {stat.label}
                  </p>
                </div>
              )}
            </div>

            {/* Quote */}
            <blockquote className="border-l-2 border-coral/40 pl-6 reveal-on-scroll delay-400">
              <p className="font-display text-lg font-light italic text-sand/70 leading-relaxed">
                "The best objects carry the quiet imprint of the hands that shaped them."
              </p>
              <cite className="font-sans text-xs text-stone/60 tracking-wider uppercase mt-3 block not-italic">
                — The Kindred philosophy
              </cite>
            </blockquote>
          </div>
        </div>
      </div>
    </section>);

};

export default MakersSection;