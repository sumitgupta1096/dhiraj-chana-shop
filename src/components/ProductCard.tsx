'use client';

import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import { Snack } from '@/data/snacks';
import { formatPrice } from '@/lib/utils';
import ProductImage from '@/components/ProductImage';

interface ProductCardProps {
  snack: Snack;
}

export function ProductCard({ snack }: ProductCardProps) {
  const { addItem } = useCart();
  const defaultPackSize = snack.packSizes.find(p => p.size === '250g') || snack.packSizes[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(snack, defaultPackSize);
  };

  return (
    <article className="group bg-white rounded-xl sm:rounded-2xl border border-neutral-200/60 overflow-hidden shadow-card hover:shadow-card-hover hover:border-primary-500/30 transition-all duration-300 h-full flex flex-col">
      {/* Product Image - links to product page */}
      <Link href={`/product/${snack.id}`} className="block" aria-label={`View ${snack.name} details`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 flex-shrink-0">
          <ProductImage src={snack.image} alt={snack.name} category={snack.category} />
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5 sm:space-y-2">
          {/* Name - links to product page */}
          <Link href={`/product/${snack.id}`} className="block">
            <h3 className="font-bold text-secondary-900 text-sm sm:text-lg group-hover:text-primary-600 transition-colors leading-tight line-clamp-1">
              {snack.name}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed hidden sm:block">
            {snack.description}
          </p>

          {/* Pack Size Selectors */}
          <div className="flex gap-1 sm:gap-2 pt-1" aria-label="Available pack sizes">
            {snack.packSizes.slice(0, 3).map((packSize) => {
              const isDefault = packSize.size === defaultPackSize.size;
              return (
                <span
                  key={packSize.size}
                  className={`px-1.5 py-0.5 sm:px-2 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider rounded border transition-colors ${
                    isDefault
                      ? 'bg-primary-50 text-primary-600 border-primary-200'
                      : 'bg-neutral-50 text-neutral-400 border-neutral-100'
                  }`}
                >
                  {packSize.size}
                </span>
              );
            })}
          </div>
        </div>

        {/* Footer Area */}
        <div className="flex items-end justify-between mt-3 sm:mt-6 pt-3 sm:pt-5 border-t border-neutral-100">
          <div className="flex flex-col">
            <span className="text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-wider mb-0.5 hidden sm:block">Price</span>
            <span className="text-sm sm:text-lg font-extrabold text-secondary-900 leading-none">{formatPrice(defaultPackSize.price)}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto px-4 py-2 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors shadow-sm active:scale-95 text-sm"
            aria-label={`Add ${snack.name} (${defaultPackSize.size}) to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
