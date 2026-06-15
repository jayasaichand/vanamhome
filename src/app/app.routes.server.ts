import { RenderMode, ServerRoute } from '@angular/ssr';
import { PLACEHOLDER_PRODUCTS } from './core/data/placeholder-products';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'products/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      PLACEHOLDER_PRODUCTS.map((product) => ({ slug: product.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
