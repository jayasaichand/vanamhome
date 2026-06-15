import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

type AuthMode = 'login' | 'signup';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  template: `
    <div class="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <div class="w-full rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
        <h1 class="text-2xl font-bold text-stone-800">
          {{ mode() === 'login' ? 'Sign In' : 'Create Account' }}
        </h1>
        <p class="mt-1 text-sm text-stone-500">
          {{ mode() === 'login' ? 'Welcome back to Vanam Home' : 'Join our gardening community' }}
        </p>

        <!-- Mode toggle -->
        <div class="mt-6 flex rounded-lg bg-stone-100 p-1">
          <button type="button" (click)="mode.set('login')"
            class="flex-1 rounded-md py-2 text-sm font-medium transition"
            [class.bg-white]="mode() === 'login'"
            [class.shadow-sm]="mode() === 'login'"
            [class.text-emerald-700]="mode() === 'login'"
            [class.text-stone-500]="mode() !== 'login'">
            Sign In
          </button>
          <button type="button" (click)="mode.set('signup')"
            class="flex-1 rounded-md py-2 text-sm font-medium transition"
            [class.bg-white]="mode() === 'signup'"
            [class.shadow-sm]="mode() === 'signup'"
            [class.text-emerald-700]="mode() === 'signup'"
            [class.text-stone-500]="mode() !== 'signup'">
            Sign Up
          </button>
        </div>

        <!-- Google -->
        <button type="button" (click)="googleLogin()" [disabled]="loading()"
          class="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-stone-300 bg-white py-2.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:opacity-50">
          @if (googleLoading()) {
            <svg class="h-5 w-5 animate-spin text-stone-400" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Signing in...
          } @else {
            <svg class="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          }
        </button>

        <div class="my-6 flex items-center gap-3">
          <hr class="flex-1 border-stone-200" />
          <span class="text-xs text-stone-400">or</span>
          <hr class="flex-1 border-stone-200" />
        </div>

        <form (ngSubmit)="submit()" class="space-y-4">
          @if (mode() === 'signup') {
            <div>
              <label class="block text-sm font-medium text-stone-700">Name</label>
              <input type="text" [(ngModel)]="name" name="name" required
                class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
          }
          <div>
            <label class="block text-sm font-medium text-stone-700">Email</label>
            <input type="email" [(ngModel)]="email" name="email" required
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-stone-700">Password</label>
            <input type="password" [(ngModel)]="password" name="password" required minlength="6"
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
          </div>

          @if (error()) {
            <p class="text-sm text-red-600">{{ error() }}</p>
          }

          <button type="submit" [disabled]="loading()"
            class="w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50">
            {{ mode() === 'login' ? 'Sign In' : 'Create Account' }}
          </button>
        </form>
      </div>
    </div>
  `,
})
export class LoginPageComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  mode = signal<AuthMode>('login');
  loading = signal(false);
  googleLoading = signal(false);
  error = signal('');

  name = '';
  email = '';
  password = '';

  async submit(): Promise<void> {
    this.error.set('');
    this.loading.set(true);
    try {
      if (this.mode() === 'login') {
        await this.authService.login(this.email, this.password);
      } else {
        await this.authService.signup(this.name, this.email, this.password);
      }
      this.navigateAfterAuth();
    } catch {
      this.error.set('Something went wrong. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }

  async googleLogin(): Promise<void> {
    this.googleLoading.set(true);
    try {
      await this.authService.loginWithGoogle();
      this.navigateAfterAuth();
    } finally {
      this.googleLoading.set(false);
    }
  }

  private navigateAfterAuth(): void {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';
    this.router.navigateByUrl(returnUrl);
  }
}
