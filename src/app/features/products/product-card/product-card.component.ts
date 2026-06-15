import { CurrencyPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <article
      class="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-md"
    >
      <a [routerLink]="['/products', product.slug]" class="block flex-1">
        <div class="relative aspect-[4/3] overflow-hidden bg-stone-100">
          <img
            [src]="product.imageUrl"
            [alt]="product.name"
            class="h-full w-full object-cover transition group-hover:scale-105"
          />
          @if (!product.inStock) {
            <span class="absolute left-2 top-2 rounded bg-stone-800/80 px-2 py-1 text-xs font-medium text-white">
              Out of stock
            </span>
          }
        </div>
        <div class="p-4">
          <span class="text-xs font-medium uppercase tracking-wide text-emerald-600">
            {{ product.category }}
          </span>
          <h3 class="mt-1 font-semibold text-stone-800 group-hover:text-emerald-700">
            {{ product.name }}
          </h3>
          <p class="mt-1 line-clamp-2 text-sm text-stone-500">{{ product.shortDescription }}</p>
          <p class="mt-2 text-lg font-bold text-emerald-700">{{ product.price | currency }}</p>
        </div>
      </a>
      <div class="border-t border-stone-100 p-4 pt-0">
        <button
          type="button"
          (click)="addToCart($event)"
          [disabled]="!product.inStock"
          class="w-full rounded-lg bg-emerald-600 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          Add to Cart
        </button>
      </div>
    </article>
  `,
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  private readonly cartService = inject(CartService);

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.product.inStock) {
      this.cartService.addItem(this.product.id);
    }
  }
}
