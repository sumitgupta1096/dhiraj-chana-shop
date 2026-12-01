'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { CartButton } from '@/components/CartButton';
import { scrollToSection } from '@/lib/utils';

interface HeaderProps {
  logoUrl?: string;
}

export function Header({ logoUrl }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Menu', id: 'menu' },
    { label: 'About Us', id: 'visit-store' },
    { label: 'Reviews', id: 'testimonials' },
  ];

  return (
    <header className="relative z-50">
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200/60 h-14'
          : 'bg-white/60 backdrop-blur-sm h-14 border-b border-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo Lockup */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 group transition-transform active:scale-95"
              aria-label="DhirajChanaShop - Home"
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-neutral-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Image
                  src={logoUrl || "/images/logo.png"}
                  alt=""
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                  unoptimized
                  priority
                />
              </div>
              <div className="block text-left whitespace-nowrap">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-secondary-900 block leading-none truncate">Dhiraj Chana Shop</span>
                <span className="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mt-0.5 block truncate">Est. 1960</span>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
              <CartButton />
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <CartButton />
              <button
                className="p-2 text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu Drawer */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-neutral-100 shadow-lg animate-fade-in px-3 py-2 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { scrollToSection(item.id); setIsMenuOpen(false); }}
                  className="w-full text-left px-3 py-2.5 text-neutral-700 font-medium hover:bg-neutral-50 hover:text-primary-600 rounded-lg text-sm transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
