import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart-page',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-stone-800">Shopping Cart</h1>

      @if (cartService.lineItems().length === 0) {
        <div class="mt-12 rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <svg class="mx-auto h-16 w-16 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          <p class="mt-4 text-lg font-medium text-stone-600">Your cart is empty</p>
          <a routerLink="/" class="mt-4 inline-block text-emerald-600 hover:underline">
            Continue shopping
          </a>
        </div>
      } @else {
        <div class="mt-8 space-y-4">
          @for (item of cartService.lineItems(); track item.product.id) {
            <div class="flex gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <img
                [src]="item.product.imageUrl"
                [alt]="item.product.name"
                class="h-24 w-24 shrink-0 rounded-lg object-cover"
              />
              <div class="min-w-0 flex-1">
                <a [routerLink]="['/products', item.product.slug]"
                  class="font-semibold text-stone-800 hover:text-emerald-700">
                  {{ item.product.name }}
                </a>
                <p class="text-sm text-stone-500">{{ item.product.price | currency }} each</p>
                <div class="mt-2 flex items-center gap-3">
                  <div class="flex items-center rounded border border-stone-300">
                    <button type="button" (click)="updateQty(item.product.id, item.quantity - 1)"
                      class="px-2 py-1 text-stone-600 hover:bg-stone-50">−</button>
                    <span class="w-8 text-center text-sm">{{ item.quantity }}</span>
                    <button type="button" (click)="updateQty(item.product.id, item.quantity + 1)"
                      class="px-2 py-1 text-stone-600 hover:bg-stone-50">+</button>
                  </div>
                  <button type="button" (click)="remove(item.product.id)"
                    class="text-sm text-red-600 hover:underline">Remove</button>
                </div>
              </div>
              <p class="shrink-0 font-semibold text-stone-800">
                {{ item.product.price * item.quantity | currency }}
              </p>
            </div>
          }
        </div>

        <div class="mt-8 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between text-lg font-semibold">
            <span>Subtotal</span>
            <span class="text-emerald-700">{{ cartService.subtotal() | currency }}</span>
          </div>
          <button type="button" disabled
            class="mt-4 w-full cursor-not-allowed rounded-lg bg-stone-300 py-3 font-medium text-stone-500">
            Checkout (Coming Soon)
          </button>
        </div>
      }
    </div>
  `,
})
export class CartPageComponent {
  protected readonly cartService = inject(CartService);

  updateQty(productId: string, qty: number): void {
    this.cartService.updateQuantity(productId, qty);
  }

  remove(productId: string): void {
    this.cartService.removeItem(productId);
  }
}
