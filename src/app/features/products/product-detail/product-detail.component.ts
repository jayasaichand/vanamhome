import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <a routerLink="/" fragment="products"
        class="inline-flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-700">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to products
      </a>

      @if (product(); as p) {
        <div class="mt-6 grid gap-10 lg:grid-cols-2">
          <div class="overflow-hidden rounded-xl bg-stone-100">
            <img [src]="p.imageUrl" [alt]="p.name" class="h-full w-full object-cover aspect-square" />
          </div>

          <div>
            <span class="text-sm font-medium uppercase tracking-wide text-emerald-600">{{ p.category }}</span>
            <h1 class="mt-2 text-3xl font-bold text-stone-800">{{ p.name }}</h1>
            <p class="mt-4 text-2xl font-bold text-emerald-700">{{ p.price | currency }}</p>

            @if (!p.inStock) {
              <span class="mt-2 inline-block rounded bg-stone-200 px-3 py-1 text-sm font-medium text-stone-600">
                Out of stock
              </span>
            }

            <p class="mt-6 leading-relaxed text-stone-600">{{ p.description }}</p>

            <div class="mt-8 flex items-center gap-4">
              <div class="flex items-center rounded-lg border border-stone-300">
                <button type="button" (click)="decrement()" class="px-3 py-2 text-stone-600 hover:bg-stone-50">−</button>
                <span class="w-10 text-center font-medium">{{ quantity() }}</span>
                <button type="button" (click)="increment()" class="px-3 py-2 text-stone-600 hover:bg-stone-50">+</button>
              </div>
              <button
                type="button"
                (click)="addToCart()"
                [disabled]="!p.inStock"
                class="flex-1 rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-stone-300"
              >
                Add to Cart
              </button>
            </div>

            @if (added()) {
              <p class="mt-3 text-sm text-emerald-600">Added to cart!</p>
            }
          </div>
        </div>
      } @else {
        <div class="mt-12 text-center">
          <p class="text-lg text-stone-600">Product not found</p>
          <a routerLink="/" class="mt-4 inline-block text-emerald-600 hover:underline">Return home</a>
        </div>
      }
    </div>
  `,
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  quantity = signal(1);
  added = signal(false);

  product = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const slug = params.get('slug');
        return slug ? this.productService.getProductBySlug(slug) : of(undefined);
      }),
    ),
  );

  increment(): void {
    this.quantity.update((q) => q + 1);
  }

  decrement(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }

  addToCart(): void {
    const p = this.product();
    if (p?.inStock) {
      this.cartService.addItem(p.id, this.quantity());
      this.added.set(true);
      setTimeout(() => this.added.set(false), 2000);
    }
  }
}
