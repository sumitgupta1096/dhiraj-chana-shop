import { pool } from '@/lib/neon';
import type { Snack, PackSize } from './snacks-types';
import { categories } from './snacks-types';

export { categories };
export type { Snack, PackSize };

// Simple in-memory dedup cache so fetchSnacksFromNeon only hits Neon once per render cycle
let cache: { data: Snack[]; timestamp: number } | null = null;
const CACHE_TTL_MS = 60_000; // 1 minute

export async function fetchSnacksFromNeon(): Promise<Snack[]> {
  const now = Date.now();
  if (cache && now - cache.timestamp < CACHE_TTL_MS) {
    return cache.data;
  }

  try {
    const { rows } = await pool.query('SELECT * FROM snacks');

    if (!rows || rows.length === 0) {
      console.warn('Neon returned 0 rows from snacks table.');
      return [];
    }

    interface NeonSnackRow {
      id: string | number;
      name: string;
      category?: string;
      description?: string;
      image?: string;
      base_price?: number;
      pack_sizes?: PackSize[];
    }

    const result = rows.map((item: NeonSnackRow) => ({
      id: String(item.id || ''),
      name: String(item.name || ''),
      category: (item.category as Snack['category']) || 'Snacks',
      description: String(item.description || ''),
      image: String(item.image || ''),
      basePrice: Number(item.base_price ?? 25),
      packSizes: item.pack_sizes ?? [],
    }));

    cache = { data: result, timestamp: now };
    return result;
  } catch (err) {
    console.error('Failed to fetch from Neon:', err);
    return [];
  }
}

export function getSnacksByCategory(snacks: Snack[], category: string): Snack[] {
  if (category === 'All Items') return snacks;
  return snacks.filter(snack => snack.category === category);
}

export function getSnackById(snacks: Snack[], id: string): Snack | undefined {
  return snacks.find(snack => snack.id === id);
}
