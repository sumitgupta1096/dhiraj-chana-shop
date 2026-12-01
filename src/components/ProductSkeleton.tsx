'use client';

export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm h-[380px] flex flex-col animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-square bg-gray-200 w-full" />

      {/* Info Skeleton */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-1/2" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-4">
          <div className="space-y-1">
            <div className="h-6 bg-gray-200 rounded w-16" />
            <div className="h-3 bg-gray-200 rounded w-10" />
          </div>
          <div className="h-9 bg-gray-200 rounded-xl w-16" />
        </div>
      </div>
    </div>
  );
}

export function MenuSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}