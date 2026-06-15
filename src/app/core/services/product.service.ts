import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { PLACEHOLDER_PRODUCTS } from '../data/placeholder-products';
import { Product, ProductFilters, PriceRange } from '../models/product.model';

export abstract class ProductService {
  abstract getProducts(filters?: ProductFilters): Observable<Product[]>;
  abstract getProductBySlug(slug: string): Observable<Product | undefined>;
}

function matchesPriceRange(price: number, range: PriceRange): boolean {
  switch (range) {
    case 'under-15':
      return price < 15;
    case '15-30':
      return price >= 15 && price <= 30;
    case '30-plus':
      return price > 30;
  }
}

function applyFilters(products: Product[], filters?: ProductFilters): Product[] {
  if (!filters) return products;

  return products.filter((product) => {
    if (filters.categories?.length && !filters.categories.includes(product.category)) {
      return false;
    }
    if (filters.priceRanges?.length) {
      const matchesAny = filters.priceRanges.some((range) => matchesPriceRange(product.price, range));
      if (!matchesAny) return false;
    }
    if (filters.inStockOnly && !product.inStock) {
      return false;
    }
    return true;
  });
}

@Injectable({ providedIn: 'root' })
export class MockProductService extends ProductService {
  getProducts(filters?: ProductFilters): Observable<Product[]> {
    return of(applyFilters(PLACEHOLDER_PRODUCTS, filters)).pipe(delay(100));
  }

  getProductBySlug(slug: string): Observable<Product | undefined> {
    const product = PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug);
    return of(product).pipe(delay(100));
  }
}

export const productServiceProvider = {
  provide: ProductService,
  useClass: MockProductService,
};
