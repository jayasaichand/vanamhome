import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { CAROUSEL_SLIDES } from '../../../core/data/placeholder-products';

@Component({
  selector: 'app-hero-carousel',
  template: `
    <section class="relative overflow-hidden bg-stone-900" aria-label="Featured promotions">
      <div class="relative aspect-[21/9] min-h-[280px] w-full sm:min-h-[360px]">
        @for (slide of slides; track slide.id; let i = $index) {
          <div
            class="absolute inset-0 transition-opacity duration-700"
            [class.opacity-100]="currentIndex() === i"
            [class.opacity-0]="currentIndex() !== i"
            [class.pointer-events-none]="currentIndex() !== i"
          >
            <img
              [src]="slide.imageUrl"
              [alt]="slide.title"
              class="h-full w-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-emerald-950/80 to-emerald-900/40"></div>
            <div class="absolute inset-0 flex items-center">
              <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 class="max-w-lg text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                  {{ slide.title }}
                </h2>
                <p class="mt-3 max-w-md text-lg text-emerald-100">{{ slide.subtitle }}</p>
                <a
                  href="#products"
                  class="mt-6 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-medium text-white transition hover:bg-emerald-400"
                >
                  {{ slide.cta }}
                </a>
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Prev / Next -->
      <button
        type="button"
        (click)="prev()"
        class="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/30"
        aria-label="Previous slide"
      >
        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <button
        type="button"
        (click)="next()"
        class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/30"
        aria-label="Next slide"
      >
        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>

      <!-- Dots -->
      <div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        @for (slide of slides; track slide.id; let i = $index) {
          <button
            type="button"
            (click)="goTo(i)"
            class="h-2.5 rounded-full transition-all"
            [class.w-8]="currentIndex() === i"
            [class.w-2.5]="currentIndex() !== i"
            [class.bg-emerald-400]="currentIndex() === i"
            [class.bg-white/50]="currentIndex() !== i"
            [attr.aria-label]="'Go to slide ' + (i + 1)"
          ></button>
        }
      </div>
    </section>
  `,
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  protected readonly slides = CAROUSEL_SLIDES;
  currentIndex = signal(0);

  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.intervalId = setInterval(() => this.next(), 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  next(): void {
    this.currentIndex.update((i) => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.currentIndex.update((i) => (i - 1 + this.slides.length) % this.slides.length);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }
}
