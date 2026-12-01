'use client';

import { useState } from 'react';
import { Snack, PackSize } from '@/data/snacks';
import { useCart } from '@/components/CartContext';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { formatPrice } from '@/lib/utils';

interface ProductActionsProps {
  snack: Snack;
}

export default function ProductActions({ snack }: ProductActionsProps) {
  const { addItem } = useCart();
  const [selectedPackSize, setSelectedPackSize] = useState<PackSize | null>(
    snack.packSizes.find((p) => p.size === '250g') || snack.packSizes[1] || snack.packSizes[0]
  );
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (selectedPackSize) {
      addItem(snack, selectedPackSize);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {snack.name}
          </h1>
          <p className="text-gray-600 leading-relaxed">{snack.description}</p>
        </div>
      </div>

      {/* Price */}
      <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
        <div className="flex items-baseline justify-between">
          <span className="text-gray-600 text-sm">Price ({selectedPackSize?.weight})</span>
          <span className="text-3xl font-bold text-orange-500">
            {selectedPackSize ? formatPrice(selectedPackSize.price) : ''}
          </span>
        </div>
      </div>

      {/* Pack Size Selector */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wider">
          Pack Size
        </h3>
        <div className="flex flex-wrap gap-2">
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
            >
              {packSize.size}
              <span className="ml-1 text-xs font-normal text-gray-500">
                ({packSize.weight})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wider">
          Quantity
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={quantity <= 1}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="w-14 text-center text-xl font-bold text-gray-900 bg-gray-50 rounded-lg py-1 border-x border-gray-200">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full py-4 bg-orange-500 text-white font-bold text-lg rounded-xl hover:bg-orange-600 active:scale-[0.98] transition-all duration-150 shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        Add to Cart
      </button>

      {/* Order on WhatsApp direct button */}
      <WhatsAppButton
        message={`Hi, I want to order ${snack.name} ${selectedPackSize?.weight ?? ''} Qty:${quantity} Total: ₹${(selectedPackSize?.price ?? 0) * quantity}`}
        variant="primary"
        className="w-full py-4 text-base shadow-lg shadow-green-500/25"
      >
        Order on WhatsApp
      </WhatsAppButton>
    </div>
  );
}