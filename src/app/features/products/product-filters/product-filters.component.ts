import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductCategory, PriceRange } from '../../../core/models/product.model';

export interface FilterState {
  categories: ProductCategory[];
  priceRanges: PriceRange[];
  inStockOnly: boolean;
}

@Component({
  selector: 'app-product-filters',
  template: `
    <div class="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <h3 class="text-lg font-semibold text-stone-800">Filters</h3>

      <!-- Category -->
      <div class="mt-4">
        <p class="text-sm font-medium text-stone-600">Category</p>
        <div class="mt-2 space-y-2">
          @for (cat of categories; track cat) {
            <label class="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                [checked]="filters.categories.includes(cat)"
                (change)="toggleCategory(cat)"
                class="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
              />
              {{ cat }}
            </label>
          }
        </div>
      </div>

      <!-- Price -->
      <div class="mt-5">
        <p class="text-sm font-medium text-stone-600">Price Range</p>
        <div class="mt-2 space-y-2">
          @for (range of priceRangeOptions; track range.value) {
            <label class="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                [checked]="filters.priceRanges.includes(range.value)"
                (change)="togglePriceRange(range.value)"
                class="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
              />
              {{ range.label }}
            </label>
          }
        </div>
      </div>

      <!-- In stock -->
      <div class="mt-5">
        <label class="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
          <input
            type="checkbox"
            [checked]="filters.inStockOnly"
            (change)="toggleInStock()"
            class="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
          />
          In stock only
        </label>
      </div>

      @if (hasActiveFilters()) {
        <button
          type="button"
          (click)="clearFilters()"
          class="mt-5 w-full rounded-lg border border-stone-300 py-2 text-sm text-stone-600 transition hover:bg-stone-50"
        >
          Clear all filters
        </button>
      }
    </div>
  `,
})
export class ProductFiltersComponent {
  @Input({ required: true }) filters!: FilterState;
  @Output() filtersChange = new EventEmitter<FilterState>();

  protected readonly categories: ProductCategory[] = [
    'Seeds',
    'Tools',
    'Pots & Planters',
    'Soil & Fertilizer',
    'Gloves & Gear',
  ];

  protected readonly priceRangeOptions: { value: PriceRange; label: string }[] = [
    { value: 'under-15', label: 'Under $15' },
    { value: '15-30', label: '$15 – $30' },
    { value: '30-plus', label: '$30+' },
  ];

  toggleCategory(cat: ProductCategory): void {
    const categories = this.filters.categories.includes(cat)
      ? this.filters.categories.filter((c) => c !== cat)
      : [...this.filters.categories, cat];
    this.emit({ ...this.filters, categories });
  }

  togglePriceRange(range: PriceRange): void {
    const priceRanges = this.filters.priceRanges.includes(range)
      ? this.filters.priceRanges.filter((r) => r !== range)
      : [...this.filters.priceRanges, range];
    this.emit({ ...this.filters, priceRanges });
  }

  toggleInStock(): void {
    this.emit({ ...this.filters, inStockOnly: !this.filters.inStockOnly });
  }

  clearFilters(): void {
    this.emit({ categories: [], priceRanges: [], inStockOnly: false });
  }

  hasActiveFilters(): boolean {
    return (
      this.filters.categories.length > 0 ||
      this.filters.priceRanges.length > 0 ||
      this.filters.inStockOnly
    );
  }

  private emit(state: FilterState): void {
    this.filtersChange.emit(state);
  }
}
