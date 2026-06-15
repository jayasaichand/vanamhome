import { Component, Input } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent],
  template: `
    @if (products.length === 0) {
      <div class="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
        <p class="text-lg font-medium text-stone-600">No products match your filters</p>
        <p class="mt-1 text-sm text-stone-400">Try adjusting your filter selections</p>
      </div>
    } @else {
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        @for (product of products; track product.id) {
          <app-product-card [product]="product" />
        }
      </div>
    }
  `,
})
export class ProductListComponent {
  @Input({ required: true }) products: Product[] = [];
}
