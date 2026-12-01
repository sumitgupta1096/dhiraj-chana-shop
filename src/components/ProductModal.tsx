'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { Snack, PackSize } from '@/data/snacks';
import { useCart } from '@/components/CartContext';
import { formatPrice } from '@/lib/utils';

interface ProductModalProps {
  snack: Snack | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ snack, isOpen, onClose }: ProductModalProps) {
  const { addItem, closeCart } = useCart();
  const [selectedPackSize, setSelectedPackSize] = useState<PackSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const prevSnackRef = useRef<string | null>(null);

  // Reset when snack changes - using a ref to track previous snack
  useEffect(() => {
    if (snack && prevSnackRef.current !== snack.id) {
      setSelectedPackSize(snack.packSizes[1] || snack.packSizes[0]);
      setQuantity(1);
      prevSnackRef.current = snack.id;
    }
  }, [snack?.id, snack?.packSizes, snack]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !snack) return null;

  const handleAddToCart = () => {
    if (selectedPackSize) {
      addItem(snack, selectedPackSize);
      onClose();
      closeCart();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/95 backdrop-blur-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-lg"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="lg:w-1/2 relative min-h-[300px] bg-gray-50">
            <Image
              src={snack.image}
              alt={snack.name}
              className="w-full h-full object-cover"
              fill
              sizes="(max-width: 768px) 50vw, 30vw"
              unoptimized
            />
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 bg-orange-500 text-white text-xs font-semibold rounded-full uppercase tracking-wide shadow-lg">
                {snack.category}
              </span>
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[90vh]">
            <h2 id="modal-title" className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{snack.name}</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">{snack.description}</p>

            {/* Price Display */}
            <div className="mb-6 p-4 bg-orange-50 rounded-xl border border-orange-100">
              <div className="flex items-baseline justify-between">
                <span className="text-gray-600">Price ({selectedPackSize?.weight})</span>
                <span className="text-3xl font-bold text-orange-500">
                  {selectedPackSize ? formatPrice(selectedPackSize.price) : ''}
                </span>
              </div>
            </div>

            {/* Pack Size Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Pack Size</label>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Pack size options">
                {snack.packSizes.map((packSize) => (
                  <button
                    key={packSize.size}
                    onClick={() => {
                      setSelectedPackSize(packSize);
                      setQuantity(1);
                    }}
                    className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border-2 ${
                      selectedPackSize?.size === packSize.size
                        ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-lg shadow-orange-500/20'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    role="radio"
                    aria-checked={selectedPackSize?.size === packSize.size}
                  >
                    {packSize.size}
                    <span className="ml-1 text-xs font-normal text-gray-500">({packSize.weight})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">Quantity</label>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-16 text-center text-xl font-bold text-gray-900 border-x border-gray-200 bg-gray-50">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                <span className="text-lg font-semibold text-gray-900 self-center">
                  Total: {selectedPackSize ? formatPrice(selectedPackSize.price * quantity) : '₹0'}
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedPackSize}
              className="w-full py-4 bg-orange-500 text-white font-semibold text-lg rounded-xl hover:bg-orange-600 active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}