import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { fetchSnacksFromNeon, getSnackById } from '@/data/snacks';
import { ProductCard } from '@/components/ProductCard';
import ProductActions from '@/components/ProductActions';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return [];
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const allSnacks = await fetchSnacksFromNeon();
  const snack = getSnackById(allSnacks, id);

  if (!snack) {
    notFound();
  }

  const oneKgPrice = snack.packSizes.find((p) => p.size === '1kg');
  const relatedSnacks = allSnacks.filter((s) => s.id !== id).slice(0, 8);

  return (
    <div className="min-h-screen bg-[#FDF8F3] pt-20 md:pt-24">
      <div className="sticky top-20 md:top-24 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none">
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-colors shadow-sm"
        >
          ← Back to Menu
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="relative aspect-square lg:h-[500px] overflow-hidden bg-gray-50 rounded-2xl shadow-sm border border-gray-100">
            <Image
              src={snack.image}
              alt={snack.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full uppercase">
                {snack.category}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <ProductActions snack={snack} />
            {oneKgPrice && (
              <div className="text-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                Bulk Order: <span className="font-semibold text-gray-900">₹{oneKgPrice.price} / kg</span>
              </div>
            )}
          </div>
        </div>

        {relatedSnacks.length > 0 && (
          <div className="mt-16 lg:mt-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Snacks</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-6">
              {relatedSnacks.map((related) => (
                <ProductCard key={related.id} snack={related} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}