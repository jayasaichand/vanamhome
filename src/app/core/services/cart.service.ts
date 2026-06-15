import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';
import { PLACEHOLDER_PRODUCTS } from '../data/placeholder-products';

const CART_STORAGE_KEY = 'vanamhome_cart';

export interface CartLineItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly items = signal<CartItem[]>(this.loadFromStorage());

  readonly cartItems = computed(() => this.items());

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0),
  );

  readonly lineItems = computed((): CartLineItem[] => {
    return this.items()
      .map((item) => {
        const product = PLACEHOLDER_PRODUCTS.find((p) => p.id === item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((item): item is CartLineItem => item !== null);
  });

  readonly subtotal = computed(() =>
    this.lineItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );

  addItem(productId: string, quantity = 1): void {
    this.items.update((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...current, { productId, quantity }];
    });
    this.persist();
  }

  removeItem(productId: string): void {
    this.items.update((current) => current.filter((item) => item.productId !== productId));
    this.persist();
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    this.items.update((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    );
    this.persist();
  }

  clearCart(): void {
    this.items.set([]);
    this.persist();
  }

  private loadFromStorage(): CartItem[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items()));
  }
}
