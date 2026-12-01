'use client';

import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';

interface StorefrontImage {
  src: string;
  alt: string;
  caption: string;
}

interface VisitStoreSectionProps {
  images?: StorefrontImage[];
}

export function VisitStoreSection({ images: propImages }: VisitStoreSectionProps = {}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const images: StorefrontImage[] = propImages ?? [
    {
      src: '/images/shop.jpg',
      alt: 'Dhiraj Chana Shop store front',
      caption: 'Our Store Front'
    },
  ];

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(() => (index + images.length) % images.length);
  }, [images.length]);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);
  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    setTouchStart(null);
  };

  return (
    <section id="visit-store" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Visual Content */}
          <div className="relative order-2 lg:order-1">
            <div
              className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl bg-neutral-100 border-[8px] border-neutral-50"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="absolute inset-0 transition-transform duration-1000 cubic-bezier(0.4, 0, 0.2, 1)" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                <div className="flex h-full w-[300%]">
                  {images.map((image, index) => (
                    <div key={index} className="w-full h-full relative">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-secondary-900/80 via-secondary-900/20 to-transparent">
                        <p className="text-white font-bold tracking-wide">{image.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Controls */}
              <div className="absolute bottom-8 right-8 flex gap-2">
                 <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-secondary-900 transition-all active:scale-90">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                 </button>
                 <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-secondary-900 transition-all active:scale-90">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                 </button>
              </div>
            </div>
            {/* Floating Detail */}
            <div className="absolute -top-4 -right-4 bg-primary-500 text-white px-4 py-2 rounded-2xl shadow-lg border-2 border-white hidden sm:block rotate-6">
               <p className="text-base font-black leading-none italic">EST. 1960</p>
            </div>
          </div>

          {/* Info Column */}
          <div className="space-y-10 order-1 lg:order-2">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-secondary-900 mb-6 tracking-tight leading-tight">About Us: <br/><span className="text-primary-500">Stay for the Quality.</span></h2>
              <p className="text-lg text-neutral-600 leading-relaxed max-w-xl">
                Experience the authentic taste of traditional roasting. Visit our landmark store in Goregaon East and pick up your snacks fresh from the batch.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
