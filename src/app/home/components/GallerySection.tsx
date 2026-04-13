'use client';
import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface CollectionItem {
  id: string;
  season: string;
  year: string;
  title: string;
  tagline: string;
  coverImage: string;
  coverAlt: string;
  detailImages: {src: string;alt: string;}[];
  artisanName: string;
  artisanLocation: string;
  artisanStory: string;
  contents: string[];
  span?: 'large' | 'normal';
}

const collections: CollectionItem[] = [
{
  id: 'winter-2025',
  season: 'Winter',
  year: '2025',
  title: 'The Fireside Collection',
  tagline: 'Warmth, wool and the quiet of midwinter',
  coverImage: "https://images.unsplash.com/photo-1610701596007-11502861dcfa",
  coverAlt: 'Cozy winter still life with hand-knitted wool blanket, ceramic mug, and dried botanicals',
  detailImages: [
  { src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4", alt: 'Hand-poured soy candle in amber glass vessel' },
  { src: "https://images.unsplash.com/photo-1605218427306-022ba6b2c649", alt: 'Woven coaster in natural wool fibers' },
  { src: "https://images.unsplash.com/photo-1516961642265-531546e84af2", alt: 'Small batch hot cocoa mix in kraft packaging' }],

  artisanName: 'Mara & Co.',
  artisanLocation: 'Portland, Oregon',
  artisanStory: 'Mara learned to dye wool from her grandmother in Vermont. Today she works with small farms across New England, transforming raw fleece into textiles that carry the story of their origin. Each piece is washed, carded, and spun by hand.',
  contents: ['Hand-knit wool throw in natural oatmeal', 'Small-batch drinking chocolate, 8oz', 'Beeswax candle in recycled glass', 'Wool felt coasters, set of 4'],
  span: 'large'
},
{
  id: 'autumn-2025',
  season: 'Autumn',
  year: '2025',
  title: 'The Gathering Collection',
  tagline: 'Harvest table ceramics and spice',
  coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
  coverAlt: 'Autumn table setting with handmade pottery, dried grasses, and warm ambient light',
  detailImages: [
  { src: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61", alt: 'Hand-thrown ceramic bowl with matte glaze' }],

  artisanName: 'Thomas Clay Works',
  artisanLocation: 'Hudson Valley, New York',
  artisanStory: 'Thomas left a career in industrial design to build a wood-fired kiln in an old apple orchard. He throws every piece on a wheel he restored himself, firing only when the moon is right and the weather holds.',
  contents: ['Stoneware serving bowl, ash glaze', 'Spice jar set with cork seals', 'Applewood muddler, hand-carved', 'Letterpress recipe cards'],
  span: 'normal'
},
{
  id: 'spring-2025',
  season: 'Spring',
  year: '2025',
  title: 'The Renewal Collection',
  tagline: 'Botanical skincare and garden tools',
  coverImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136",
  coverAlt: 'Spring arrangement with artisan skincare bottles, linen towel, and fresh herbs',
  detailImages: [
  { src: "https://images.unsplash.com/photo-1607006344380-b6775a0824a7", alt: 'Botanical facial oil in amber dropper bottle' }],

  artisanName: 'Olive & Roots',
  artisanLocation: 'Austin, Texas',
  artisanStory: 'Sarah distills essential oils from plants grown in her urban garden. She formulates each batch in small quantities, testing on her own sensitive skin before anything reaches her customers.',
  contents: ['Rosehip and calendula facial oil', 'Hand-forged copper plant marker set', 'Lavender sachets, organically grown', 'Seed paper greeting cards'],
  span: 'normal'
},
{
  id: 'summer-2025',
  season: 'Summer',
  year: '2025',
  title: 'The Solstice Collection',
  tagline: 'Linen, leather and the long days',
  coverImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd",
  coverAlt: 'Summer essentials flat lay with linen bag, leather goods, and wildflowers',
  detailImages: [
  { src: "https://images.unsplash.com/photo-1544816155-12df9643f363", alt: 'Hand-stitched leather card wallet' }],

  artisanName: 'Wren Leather Studio',
  artisanLocation: 'Santa Fe, New Mexico',
  artisanStory: 'Wren sources vegetable-tanned leather from a family tannery in Italy. Each piece is cut and sewn by hand in her adobe studio, where the dry air cures the leather to a perfect patina.',
  contents: ['Vegetable-tanned leather card case', 'Linen market tote with leather handles', 'Beeswax wrap set, handmade', 'Sun-dried herbal tea blend'],
  span: 'normal'
}];


const FolioPanel: React.FC<{collection: CollectionItem;onClose: () => void;}> = ({ collection, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="folio-overlay fixed inset-0 z-50 flex items-start justify-end"
      onClick={(e) => {if (e.target === e.currentTarget) onClose();}}
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${collection.title}`}>
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-ink-deep/70" onClick={onClose} />

      {/* Folio panel */}
      <div className="folio-panel relative z-10 h-full w-full max-w-xl bg-ink-light border-l border-stone/30 overflow-y-auto flex flex-col">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-9 h-9 rounded-full border border-stone/40 flex items-center justify-center text-sand/50 hover:text-coral hover:border-coral/50 transition-all duration-300"
          aria-label="Close folio panel">
          
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Hero image */}
        <div className="relative h-72 flex-shrink-0 overflow-hidden">
          <AppImage
            src={collection.coverImage}
            alt={collection.coverAlt}
            fill
            className="object-cover"
            style={{ filter: 'brightness(0.7) saturate(0.75)' } as React.CSSProperties} />

          <div className="absolute inset-0 bg-gradient-to-t from-ink-light via-transparent to-transparent" />
          <div className="absolute bottom-6 left-8">
            <span className="maker-tag mb-3 inline-block">{collection.season} {collection.year}</span>
            <h3 className="font-display text-2xl font-light italic text-sand">{collection.title}</h3>
            <p className="font-sans text-sm text-sand/60 mt-1">{collection.tagline}</p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 space-y-8">
          {/* Detail images */}
          <div className="grid grid-cols-3 gap-2">
            {collection.detailImages.map((img: {src: string; alt: string}, i: number) =>
            <div key={i} className="aspect-square rounded overflow-hidden img-frame">
                <AppImage
                src={img.src}
                alt={img.alt}
                width={200}
                height={200}
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.75) saturate(0.7)' } as React.CSSProperties} />

              </div>
            )}
          </div>

          {/* Divider */}
          <div className="divider-accent" />

          {/* Artisan story */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="maker-tag">Artisan</span>
              <span className="font-sans text-sm font-medium text-sand">{collection.artisanName}</span>
              <span className="font-sans text-xs text-stone-light">— {collection.artisanLocation}</span>
            </div>
            <p className="font-display text-base font-light italic leading-relaxed text-sand/75">
              "{collection.artisanStory}"
            </p>
          </div>

          {/* Divider */}
          <div className="divider-accent" />

          {/* Contents */}
          <div>
            <h4 className="font-sans text-xs font-medium tracking-widest uppercase text-stone-light mb-4">
              Included in this collection
            </h4>
            <ul className="space-y-3">
              {collection.contents.map((item: string, i: number) =>
              <li key={i} className="flex items-start gap-3">
                  <span className="w-1 h-1 rounded-full bg-coral mt-2 flex-shrink-0" />
                  <span className="font-sans text-sm font-light text-sand/70">{item}</span>
                </li>
              )}
            </ul>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <button
              onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary w-full font-sans font-medium text-sm tracking-widest uppercase py-4 rounded">
              Reserve This Collection
            </button>
            <p className="text-center font-sans text-xs text-stone/60 mt-3">
              Limited availability for Winter 2025
            </p>
          </div>
        </div>
      </div>
    </div>);

};

const GallerySection: React.FC = () => {
  const [activeCollection, setActiveCollection] = useState<CollectionItem | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-32 px-6 md:px-10 relative"
      style={{ background: 'linear-gradient(to bottom, #0f1419, #1a1f2e 20%, #1a1f2e 80%, #0f1419)' }}>
      
      {/* Section header */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="reveal-on-scroll">
            <span className="font-sans text-xs font-medium tracking-[0.4em] uppercase text-coral/70 block mb-4">
              Previous Seasons
            </span>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-tight text-sand">
              Every collection tells<br />
              <span className="italic">a story of craft.</span>
            </h2>
          </div>
          <p className="reveal-on-scroll delay-200 font-sans font-light text-base text-sand/50 max-w-xs md:text-right leading-relaxed border-l border-stone/30 pl-6 md:border-l-0 md:border-r md:pr-6 md:pl-0">
            Select any collection to discover the artisans behind each piece and the journey from raw material to finished object.
          </p>
        </div>
      </div>

      {/* Bento grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 md:min-h-[700px]">
        {/* Large card — spans 2 cols, 2 rows */}
        <div
          className="md:col-span-2 md:row-span-2 gallery-card reveal-left img-frame rounded overflow-hidden relative cursor-pointer group min-h-[420px] md:h-full"
          onClick={() => setActiveCollection(collections[0])}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setActiveCollection(collections[0])}
          aria-label={`Open details for ${collections[0].title}`}>

          <div className="scan-line" />
          <AppImage
            src={collections[0].coverImage}
            alt={collections[0].coverAlt}
            fill
            className="object-cover"
            style={{ filter: 'brightness(0.65) saturate(0.7)' } as React.CSSProperties} />

          <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/20 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10 z-10">
            <span className="maker-tag mb-4 inline-block">{collections[0].season} {collections[0].year}</span>
            <h3 className="font-display text-3xl md:text-4xl font-light italic text-sand mb-3">
              {collections[0].title}
            </h3>
            <p className="font-sans font-light text-sm text-sand/60 mb-6 max-w-sm">
              {collections[0].tagline}
            </p>
            <div className="flex items-center gap-3 text-coral opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="font-sans text-xs tracking-widest uppercase">View collection</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Small cards */}
        {collections.slice(1).map((collection: CollectionItem, i: number) =>
        <div
          key={collection.id}
          className={`gallery-card reveal-on-scroll delay-${(i + 1) * 100} img-frame rounded overflow-hidden relative cursor-pointer group min-h-[280px]`}
          onClick={() => setActiveCollection(collection)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setActiveCollection(collection)}
          aria-label={`View details for ${collection.title}`}>

            <div className="scan-line" />
            <AppImage
            src={collection.coverImage}
            alt={collection.coverAlt}
            fill
            className="object-cover"
            style={{ filter: 'brightness(0.6) saturate(0.65)' } as React.CSSProperties} />

            <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 z-10">
              <span className="maker-tag mb-2 inline-block">{collection.season}</span>
              <h3 className="font-display text-xl font-light italic text-sand">{collection.title}</h3>
            </div>
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-8 h-8 rounded-full border border-coral/50 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-coral">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Collection panel */}
      {activeCollection &&
      <FolioPanel collection={activeCollection} onClose={() => setActiveCollection(null)} />
      }
    </section>);

};

export default GallerySection;