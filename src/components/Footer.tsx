'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

interface FooterProps {
  logoUrl?: string;
}

export function Footer({ logoUrl }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Dhiraj+Chana+Shop+Goregaon+Mumbai";

  return (
    <>
      <footer className="bg-[#0f172a] text-neutral-400 pt-16 pb-36 md:py-20 border-t border-neutral-800" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">

            {/* Brand Column */}
            <div className="space-y-6 pb-6 border-b border-neutral-800 md:border-b-0 md:pb-0">
              <div className="flex items-center gap-3">
                <Image
                  src={logoUrl || "/images/logo.png"}
                  alt="DhirajChanaShop logo"
                  width={40}
                  height={40}
                  className="rounded-full bg-white/10"
                  unoptimized
                />
                <span className="text-lg font-bold text-white whitespace-nowrap flex-shrink-0">DhirajChanaShop</span>
              </div>
              <p className="text-sm leading-relaxed text-neutral-300">
                Serving the best quality roasted snacks and legumes since 1960. Your health and taste is our priority.
              </p>

              <a
                href="https://wa.me/917021175392"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#16c60c] text-white font-medium rounded-full hover:bg-[#15a80a] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Visit Us Column */}
            <div className="space-y-5 pb-6 border-b border-neutral-800 md:border-b-0 md:pb-0">
              <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Visit Us</h4>
              <div className="space-y-4 text-sm">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 text-[#ff4500] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span className="text-neutral-300">Dhiraj Chana Shop No.1,<br/>Radheshyam Bhavan, Aarey Rd,<br/>Goregaon East, Mumbai, 400063</span>
                </a>
                <div className="flex items-center gap-3 py-1">
                  <svg className="w-4 h-4 text-[#ff4500] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <a href="tel:+917021175392" className="text-neutral-300 hover:text-white transition-colors">+91 7021175392</a>
                </div>
                <div className="flex items-center gap-3 py-1">
                  <svg className="w-4 h-4 text-[#ff4500] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>Everyday: 9:00 AM - 10:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-neutral-800 text-xs flex flex-col sm:flex-row justify-between items-center gap-4 text-neutral-400">
           <p>© {currentYear} DhirajChanaShop. All rights reserved.</p>
           <div className="flex gap-6 pb-8 md:pb-0">
              <a href="/privacy" className="py-2 hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="py-2 hover:text-white transition-colors">Terms of Service</a>
           </div>
        </div>
      </footer>

      {showScrollTop && (
        <button onClick={scrollToTop} className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-[#ff4500] text-white shadow-xl flex items-center justify-center z-40 hover:bg-[#e84b00] transition-transform active:scale-95" aria-label="Scroll to top">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
        </button>
      )}
    </>
  );
}
