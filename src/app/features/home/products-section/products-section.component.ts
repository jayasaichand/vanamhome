import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs/operators';
import { ProductService } from '../../../core/services/product.service';
import { ProductFiltersComponent, FilterState } from '../../products/product-filters/product-filters.component';
import { ProductListComponent } from '../../products/product-list/product-list.component';

@Component({
  selector: 'app-products-section',
  imports: [ProductFiltersComponent, ProductListComponent],
  template: `
    <section id="products" class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="mb-8">
        <h2 class="text-3xl font-bold text-stone-800">Garden Products</h2>
        <p class="mt-2 text-stone-600">Seeds, tools, and supplies for your perfect garden</p>
      </div>

      <button
        type="button"
        (click)="filtersOpen.update(v => !v)"
        class="mb-4 flex w-full items-center justify-between rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700 lg:hidden"
      >
        <span>Filters</span>
        <svg class="h-5 w-5 transition" [class.rotate-180]="filtersOpen()" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>

      <div class="flex flex-col gap-8 lg:flex-row">
        <aside
          class="w-full shrink-0 lg:block lg:w-64 lg:sticky lg:top-20 lg:self-start"
          [class.hidden]="!filtersOpen()"
        >
          <app-product-filters
            [filters]="filterState()"
            (filtersChange)="onFiltersChange($event)"
          />
        </aside>

        <div class="min-w-0 flex-1">
          <p class="mb-4 text-sm text-stone-500">
            {{ products().length }} product{{ products().length === 1 ? '' : 's' }}
          </p>
          <app-product-list [products]="products()" />
        </div>
      </div>
    </section>
  `,
})
export class ProductsSectionComponent {
  private readonly productService = inject(ProductService);

  filterState = signal<FilterState>({
    categories: [],
    priceRanges: [],
    inStockOnly: false,
  });

  filtersOpen = signal(false);

  products = toSignal(
    toObservable(this.filterState).pipe(
      switchMap((filters) =>
        this.productService.getProducts({
          categories: filters.categories.length ? filters.categories : undefined,
          priceRanges: filters.priceRanges.length ? filters.priceRanges : undefined,
          inStockOnly: filters.inStockOnly || undefined,
        }),
      ),
    ),
    { initialValue: [] },
  );

  onFiltersChange(state: FilterState): void {
    this.filterState.set(state);
  }
}
