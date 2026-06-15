export type ProductCategory =
  | 'Seeds'
  | 'Tools'
  | 'Pots & Planters'
  | 'Soil & Fertilizer'
  | 'Gloves & Gear';

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  inStock: boolean;
}

export type PriceRange = 'under-15' | '15-30' | '30-plus';

export interface ProductFilters {
  categories?: ProductCategory[];
  priceRanges?: PriceRange[];
  inStockOnly?: boolean;
}
