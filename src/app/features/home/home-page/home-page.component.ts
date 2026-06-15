import { Component } from '@angular/core';
import { HeroCarouselComponent } from '../hero-carousel/hero-carousel.component';
import { ProductsSectionComponent } from '../products-section/products-section.component';

@Component({
  selector: 'app-home-page',
  imports: [HeroCarouselComponent, ProductsSectionComponent],
  template: `
    <app-hero-carousel />
    <app-products-section />
  `,
})
export class HomePageComponent {}
