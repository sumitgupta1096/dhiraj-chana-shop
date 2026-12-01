'use client';

export default function ProductImage({
  src,
  alt,
  category,
  className = "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
}: {
  src: string;
  alt: string;
  category?: string;
  className?: string;
}) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-neutral-100 flex items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={className}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/images/placeholder.svg';
        }}
      />
      {category && (
        <div className="absolute top-2 left-2 z-10">
          <span className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 bg-white/95 backdrop-blur-md text-neutral-800 text-[8px] sm:text-[9px] font-bold uppercase tracking-wider rounded shadow-sm border border-neutral-200/60 max-w-[80px] sm:max-w-none truncate">
            {category}
          </span>
        </div>
      )}
    </div>
  );
}
