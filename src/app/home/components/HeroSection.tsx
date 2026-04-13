'use client';
import React, { useEffect, useRef, useState } from 'react';

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Parallax on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${scrollY * 0.35}px) scale(1.15)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translateY(${scrollY * 0.18}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cursor parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      aria-label="Hero — Curated goods for intentional living">

      {/* Layer 1: Background image — slowest parallax */}
      <div
        ref={bgRef}
        className="parallax-bg absolute inset-0 z-0 scale-110"
        style={{
          transform: `translateY(0px) scale(1.15) translate(${mousePos.x * -8}px, ${mousePos.y * -6}px)`,
          transition: 'transform 0.1s linear'
        }}>

        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
          alt="Artisan workspace with handmade ceramics and natural materials in warm light"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.5) saturate(0.65)' }} />

      </div>

      {/* Layer 2: Bokeh depth blur — midground */}
      <div
        ref={midRef}
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * 4}px, ${mousePos.y * 3}px)`,
          transition: 'transform 0.15s ease-out'
        }}>

        {/* Coral sand bokeh orbs */}
        <div
          className="absolute rounded-full"
          style={{
            width: '300px',
            height: '300px',
            top: '15%',
            left: '8%',
            background: 'radial-gradient(circle, rgba(201,123,99,0.08) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }} />

        <div
          className="absolute rounded-full"
          style={{
            width: '400px',
            height: '400px',
            bottom: '20%',
            right: '10%',
            background: 'radial-gradient(circle, rgba(139,143,152,0.12) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }} />

        <div
          className="absolute rounded-full"
          style={{
            width: '200px',
            height: '200px',
            top: '60%',
            left: '20%',
            background: 'radial-gradient(circle, rgba(201,123,99,0.06) 0%, transparent 70%)',
            filter: 'blur(30px)'
          }} />

      </div>

      {/* Layer 3: Vignette overlay */}
      <div className="hero-vignette absolute inset-0 z-[2] pointer-events-none" />

      {/* Layer 4: Bottom gradient fade to ink */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[3] pointer-events-none"
        style={{
          height: '40%',
          background: 'linear-gradient(to bottom, transparent, #0f1419)'
        }} />


      {/* Layer 5: Top gradient */}
      <div
        className="absolute top-0 left-0 right-0 z-[3] pointer-events-none"
        style={{
          height: '25%',
          background: 'linear-gradient(to top, transparent, rgba(15,20,25,0.6))'
        }} />


      {/* Content — foreground layer */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center">
        {/* Headline */}
        <div className="overflow-hidden mb-6">
          <p
            className="hero-headline font-display text-[clamp(2.2rem,6vw,5.5rem)] font-light italic leading-tight text-sand tracking-tight"
            style={{ textShadow: '0 2px 40px rgba(15,20,25,0.8)' }}>
            Objects with stories worth keeping.
          </p>
        </div>

        {/* Sub line */}
        <p
          className="hero-sub font-sans font-light text-base md:text-lg text-sand/60 tracking-wide max-w-md mb-12"
          style={{ letterSpacing: '0.06em' }}>
          Seasonal collections from independent artisans. Crafted slowly, delivered purposefully.
        </p>

        {/* CTA */}
        <div className="hero-cta flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary font-sans font-medium text-sm tracking-widest uppercase px-10 py-4 rounded">
            Reserve Your Spot
          </button>
          <button
            onClick={scrollToGallery}
            className="btn-ghost font-sans font-light text-sm tracking-widest uppercase px-8 py-4 rounded">
            Explore Collections
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span
          className="font-sans text-[10px] tracking-[0.4em] uppercase text-sand/30">
          Discover
        </span>
        <div
          className="scroll-indicator w-px h-10 bg-gradient-to-b from-coral/60 to-transparent" />

      </div>
    </section>);

};

export default HeroSection;