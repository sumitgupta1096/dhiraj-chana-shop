'use client';

import { useState, useEffect, useCallback } from 'react';

interface Testimonial {
  id: number;
  name: string;
  title: string;
  rating: number;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sandeep Tondwalkar',
    title: 'Customer',
    rating: 5,
    text: 'Dhiraj ji consistently delivers on the finest quality of chickpeas and peanuts at a reasonable price. Would recommend 10/10',
    avatar: 'https://github.com/sumitgupta1096/cdn/blob/main/sandeep%20tondwalker.png?raw=true',
  },
  {
    id: 2,
    name: 'Shubham K',
    title: 'Customer',
    rating: 5,
    text: 'Quick service and good quality',
    avatar: 'https://github.com/sumitgupta1096/cdn/blob/main/shubam%20k.png?raw=true',
  },
  {
    id: 3,
    name: 'Vinay Padwal',
    title: 'Customer',
    rating: 5,
    text: 'Best quality of chana liked by our office staff',
    avatar: 'https://github.com/sumitgupta1096/cdn/blob/main/vinay%20padwal.png?raw=true',
  },
  {
    id: 4,
    name: 'Dhiraj Solanki',
    title: 'Customer',
    rating: 5,
    text: 'Very good service',
    avatar: 'https://github.com/sumitgupta1096/cdn/blob/main/dhiraj%20solanki.png?raw=true',
  },
];

// AvatarRotator - shows 3 avatars at a time, shuffles through all testimonials every 5 seconds
function AvatarRotator({ testimonials }: { testimonials: Testimonial[] }) {
  const [windowStart, setWindowStart] = useState(0);

  useEffect(() => {
    const total = testimonials.length;
    if (total <= 3) return; // No need to rotate if 3 or fewer

    const interval = setInterval(() => {
      setWindowStart(prev => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Get 3 avatars starting from windowStart (wrapping around)
  const displayAvatars = Array.from({ length: 3 }, (_, i) =>
    testimonials[(windowStart + i) % testimonials.length]
  );

  return (
    <div className="flex -space-x-2">
      {displayAvatars.map((t, i) => (
        <div
          key={t.id}
          className="w-8 h-8 rounded-full border-2 border-white overflow-hidden transition-all duration-500"
        >
          <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateItemsPerView = () => {
      const width = window.innerWidth;
      if (width >= 1024) setItemsPerView(3);
      else if (width >= 768) setItemsPerView(2);
      else setItemsPerView(1);
    };
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const nextSlide = useCallback(() => {
    setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - 1);
  }, [maxIndex]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused, maxIndex]);

  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setTouchStart(null);
  };

  const clampedIndex = Math.min(currentIndex, maxIndex);

  return (
    <section id="testimonials" className="py-24 bg-neutral-100/50" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary-900 mb-4 tracking-tight">Customer Favorites</h2>
            <p className="text-lg text-neutral-600">
              Trusted by the local community for over six decades. Join our growing family of snack lovers.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
             <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-neutral-200 flex items-center gap-3">
                <AvatarRotator testimonials={testimonials} />
                <div className="text-left">
                   <p className="text-sm font-bold text-secondary-900 leading-none">4.8 / 5.0</p>
                   <p className="text-[10px] font-bold text-neutral-500 uppercase mt-1 tracking-wider">50+ Reviews</p>
                </div>
             </div>
          </div>
        </div>

        <div className="relative group/carousel" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <div className="overflow-hidden px-4 -mx-4 cursor-grab active:cursor-grabbing">
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${clampedIndex * (100 / itemsPerView)}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className={`w-full flex-shrink-0 px-3 ${
                    itemsPerView === 3 ? 'lg:w-1/3' : itemsPerView === 2 ? 'md:w-1/2' : 'w-full'
                  }`}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="hidden lg:block">
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 rounded-full bg-white shadow-xl border border-neutral-100 text-secondary-900 flex items-center justify-center hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 outline-none active:scale-90"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 rounded-full bg-white shadow-xl border border-neutral-100 text-secondary-900 flex items-center justify-center hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 outline-none active:scale-90"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="flex justify-center gap-1.5 mt-10">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${clampedIndex === i ? 'bg-primary-500 w-8' : 'bg-neutral-300 w-1.5 hover:bg-neutral-400'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-card border border-neutral-100 max-h-[240px] sm:max-h-none flex flex-col hover:border-primary-100 transition-colors group">
      <div className="flex gap-0.5 mb-3 sm:mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} className={`w-4 h-4 ${i < testimonial.rating ? 'text-primary-500 fill-current' : 'text-neutral-200'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
        ))}
      </div>

      <p className="text-sm sm:text-base text-secondary-900 font-medium italic leading-snug sm:leading-relaxed mb-4 sm:mb-8 flex-1">
        &ldquo;{testimonial.text}&rdquo;
      </p>

        <div className="flex items-center gap-3 sm:gap-4 border-t border-neutral-50 pt-4 sm:pt-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-primary-50 flex-shrink-0 overflow-hidden border border-primary-100 shadow-inner">
            <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-bold text-secondary-900 leading-none mb-1">{testimonial.name}</p>
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{testimonial.title}</p>
          </div>
        </div>
    </div>
  );
}
