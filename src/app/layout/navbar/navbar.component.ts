import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  template: `
    <header class="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur-sm">
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-2 text-emerald-800 transition hover:text-emerald-600">
          <img src="logo.jpeg" alt="Vanam Home" class="h-10 w-10">
          <span class="text-xl font-bold tracking-tight">Vanam Home</span>
        </a>

        <!-- Right side -->
        <div class="flex items-center gap-3 sm:gap-4">
          <!-- Cart -->
          <a
            routerLink="/cart"
            class="relative rounded-lg p-2 text-stone-600 transition hover:bg-emerald-50 hover:text-emerald-700"
            aria-label="Shopping cart"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            @if (cartService.itemCount() > 0) {
              <span class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                {{ cartService.itemCount() }}
              </span>
            }
          </a>

          <!-- Auth -->
          @if (authService.isAuthenticated()) {
            <div class="relative">
              <button
                type="button"
                (click)="toggleMenu($event)"
                class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-emerald-50"
              >
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  {{ initials() }}
                </span>
                <span class="hidden sm:inline">{{ authService.currentUser()?.name }}</span>
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              @if (menuOpen()) {
                <div class="absolute right-0 mt-2 w-52 rounded-lg border border-stone-200 bg-white py-1 shadow-lg">
                  <a routerLink="/account/settings" (click)="closeMenu()"
                    class="block px-4 py-2 text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-700">
                    Account Settings
                  </a>
                  <a routerLink="/account/addresses" (click)="closeMenu()"
                    class="block px-4 py-2 text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-700">
                    Saved Addresses
                  </a>
                  <hr class="my-1 border-stone-100" />
                  <button type="button" (click)="logout()"
                    class="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                    Logout
                  </button>
                </div>
              }
            </div>
          } @else {
            <a routerLink="/login"
              class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">
              Login / Sign Up
            </a>
          }
        </div>
      </nav>
    </header>
  `,
})
export class NavbarComponent {
  protected readonly cartService = inject(CartService);
  protected readonly authService = inject(AuthService);

  private readonly router = inject(Router);

  menuOpen = signal(false);

  initials(): string {
    const name = this.authService.currentUser()?.name ?? '';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  toggleMenu(event?: Event): void {
    event?.stopPropagation();
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
    this.closeMenu();
    this.router.navigate(['/']);
  }
}
