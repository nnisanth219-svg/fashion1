import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import MakersSection from './components/MakersSection';
import TestimonialsSection from './components/TestimonialsSection';
import WaitlistSection from './components/WaitlistSection';
import StickyCTA from './components/StickyCTA';

export default function HomePage() {
  return (
    <main className="relative bg-ink min-h-screen">
      <Header />
      <HeroSection />
      <GallerySection />
      <MakersSection />
      <TestimonialsSection />
      <WaitlistSection />
      <Footer />
      <StickyCTA />
    </main>
  );
}