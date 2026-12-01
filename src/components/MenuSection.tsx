'use client';

import { useMemo, useCallback, useState } from 'react';
import { categories, Snack } from '@/data/snacks-types';
import { ProductCard } from '@/components/ProductCard';

export function MenuSection({ initialSnacks }: { initialSnacks: Snack[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'name' | 'price-low' | 'price-high'>('name');
  const [displayCount, setDisplayCount] = useState(12);
  const [snacks] = useState<Snack[]>(initialSnacks);

  // Filter and sort snacks
  const filteredSnacks = useMemo(() => {
    let result = selectedCategory === 'All Items'
      ? snacks
      : snacks.filter(s => s.category === selectedCategory);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(snack =>
        snack.name.toLowerCase().includes(query) ||
        snack.description.toLowerCase().includes(query) ||
        snack.category.toLowerCase().includes(query)
      );
    }

    switch (sortOrder) {
      case 'price-low':
        return [...result].sort((a, b) => a.basePrice - b.basePrice);
      case 'price-high':
        return [...result].sort((a, b) => b.basePrice - a.basePrice);
      case 'name':
      default:
        return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [selectedCategory, searchQuery, sortOrder, snacks]);

  const displayedSnacks = useMemo(() => {
    return filteredSnacks.slice(0, displayCount);
  }, [filteredSnacks, displayCount]);

  const hasMore = displayCount < filteredSnacks.length;
  const remainingCount = filteredSnacks.length - displayCount;

  const handleLoadMore = useCallback(() => {
    setDisplayCount(prev => Math.min(prev + 12, filteredSnacks.length));
  }, [filteredSnacks.length]);

  return (
    <section id="menu" className="py-8 md:py-12 bg-gradient-to-b from-orange-50/50 to-white pb-20 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Our Menu</h2>
            <span className="text-xs font-bold text-orange-500 bg-orange-100 px-2.5 py-1 rounded-full whitespace-nowrap">{filteredSnacks.length} Items</span>
          </div>

          {/* Search & Sort */}
          <div className="flex items-center gap-2 flex-1 w-full sm:w-auto">
            <div className="relative flex-1 min-w-[200px]">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search snacks..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                aria-label="Search snacks"
              />
            </div>
            <button
              onClick={() => {
                const orders: Array<'name' | 'price-low' | 'price-high'> = ['name', 'price-low', 'price-high'];
                const currentIndex = orders.indexOf(sortOrder);
                setSortOrder(orders[(currentIndex + 1) % orders.length]);
              }}
              className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
              aria-label="Sort options"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m6 4l4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide pl-1 pr-1" role="tablist">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => { setSelectedCategory(category); setDisplayCount(12); }}
              role="tab"
              aria-selected={selectedCategory === category}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {displayedSnacks.map((snack) => (
            <ProductCard key={snack.id} snack={snack} />
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="text-center mt-12">
            <button onClick={handleLoadMore} className="px-8 py-3.5 bg-white border-2 border-orange-500 text-orange-500 font-semibold rounded-xl hover:bg-orange-50 transition-all">
              Load More Snacks ({remainingCount} more)
            </button>
          </div>
        )}

        {filteredSnacks.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg mb-2">No items found.</p>
          </div>
        )}
      </div>
    </section>
  );
}