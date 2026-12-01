import { HeroSection } from '@/components/HeroSection';
import { MenuSection } from '@/components/MenuSection';
import { VisitStoreSection } from '@/components/VisitStoreSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { fetchSnacksFromNeon } from '@/data/snacks';
import type { Snack } from '@/data/snacks';
import { pool } from '@/lib/neon';

interface StorefrontImage {
  src: string;
  alt: string;
  caption: string;
}

export default async function Home() {
  const [snacksResult, imagesResult] = await Promise.all([
    fetchSnacksFromNeon(),
    pool.query<{ setting_key: string; setting_value: string }>(
      `SELECT setting_value FROM brand_settings WHERE setting_key LIKE 'storefront_image_%' ORDER BY setting_key`
    ),
  ]);

  const storefrontImages: StorefrontImage[] = imagesResult.rows.map((row, i) => ({
    src: row.setting_value,
    alt: `Store Front ${i + 1}`,
    caption: 'Our Store Front',
  }));

  return (
    <>
      <HeroSection />
      <MenuSection initialSnacks={snacksResult} />
      <VisitStoreSection images={storefrontImages} />
      <TestimonialsSection />
    </>
  );
}
