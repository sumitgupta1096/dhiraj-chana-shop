'use client';

import { useState, useEffect } from 'react';
import { scrollToSection } from '@/lib/utils';

export function HeroSection() {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      const hour = now.getHours();
      // Open everyday 9AM - 10PM (hours 9 through 21)
      setIsOpen(hour >= 9 && hour < 22);
    };
    checkOpen();
    const interval = setInterval(checkOpen, 60000); // check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-neutral-50 pt-20 md:pt-24 pb-12 md:pb-16 lg:pt-28 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col items-center text-center space-y-6 md:space-y-8 min-h-[300px] justify-center">

          {/* Content Block */}
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2.5">
              <div className={`w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse shadow-[0_0_0_4px_rgba(242,92,25,0.1)] ${!isOpen ? 'opacity-50 bg-neutral-400 shadow-none' : ''}`}></div>
              <span className={`text-[11px] font-bold uppercase tracking-[0.2em] ${isOpen ? 'text-neutral-500' : 'text-neutral-400'}`}>
                Open Everyday 9AM - 10PM
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.15] tracking-tight text-secondary-900">
              Authentic Roasted Taste <br className="hidden md:block" />
              <span className="text-neutral-400 font-medium">Since 1960</span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto leading-[1.6] font-normal px-4">
              Mumbai&apos;s heritage destination for premium roasted snacks.
              We honor traditional techniques to deliver the perfect crunch in every batch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 px-4">
              <button
                onClick={() => scrollToSection('menu')}
                className="px-10 py-4 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-all shadow-md active:scale-95 text-sm uppercase tracking-wider"
              >
                Shop All Snacks
              </button>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dhiraj+Chana+Shop+Goregaon+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-white text-secondary-900 font-bold rounded-xl border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-all active:scale-95 text-sm uppercase tracking-wider shadow-sm text-center"
              >
                Visit Store
              </a>
            </div>

            {/* Subtle Legacy Stats */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-8 md:gap-16 border-t border-neutral-200/60 max-w-2xl mx-auto">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-secondary-900">66+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mt-1">Years Legacy</span>
              </div>
              <div className="hidden md:block w-px h-8 bg-neutral-200"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-secondary-900">Fresh</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mt-1">Daily Batch</span>
              </div>
              <div className="hidden md:block w-px h-8 bg-neutral-200"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-secondary-900">4.8★</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mt-1">Google Rating</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
