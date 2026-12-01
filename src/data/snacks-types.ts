export interface PackSize {
  size: string;
  weight: string;
  price: number;
}

export interface Snack {
  id: string;
  name: string;
  category: 'Legumes' | 'Snacks' | 'Specials';
  description: string;
  image: string;
  basePrice: number;
  packSizes: PackSize[];
}

export const categories = ['All Items', 'Legumes', 'Snacks', 'Specials'] as const;