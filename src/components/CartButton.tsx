'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/CartContext';

export function CartButton() {
  const router = useRouter();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const [isPulsing, setIsPulsing] = useState(false);
  const prevItemsRef = useRef(totalItems);

  useEffect(() => {
    if (totalItems > prevItemsRef.current) {
      setIsPulsing(true);
      const timer = setTimeout(() => setIsPulsing(false), 500);
      prevItemsRef.current = totalItems;
      return () => clearTimeout(timer);
    }
    prevItemsRef.current = totalItems;
  }, [totalItems]);

  return (
    <button
      onClick={() => router.push('/cart')}
      className={`relative p-2.5 rounded-full text-secondary-900 hover:bg-neutral-100 transition-all duration-300 ${
        isPulsing ? 'scale-125 text-primary-500' : 'scale-100'
      }`}
      aria-label={`Shopping cart${totalItems > 0 ? ` with ${totalItems} items` : ''}`}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      {totalItems > 0 && (
        <span className={`absolute -top-1 -right-1 bg-primary-500 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 ${
          isPulsing ? 'scale-125 bg-primary-600' : 'scale-100'
        }`}>
          {totalItems > 99 ? '99+' : totalItems}
        </span>
      )}
    </button>
  );
}
