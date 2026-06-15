import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-account-settings',
  imports: [FormsModule],
  template: `
    <div class="mx-auto max-w-lg px-4 py-10 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-stone-800">Account Settings</h1>
      <p class="mt-1 text-stone-500">Manage your profile information</p>

      <form (ngSubmit)="save()" class="mt-8 space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <div>
          <label class="block text-sm font-medium text-stone-700">Display Name</label>
          <input type="text" [(ngModel)]="name" name="name"
            class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-stone-700">Email</label>
          <input type="email" [value]="authService.currentUser()?.email" disabled
            class="mt-1 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-500" />
          <p class="mt-1 text-xs text-stone-400">Email cannot be changed in demo mode</p>
        </div>
        <div>
          <label class="block text-sm font-medium text-stone-700">Sign-in Method</label>
          <p class="mt-1 text-sm capitalize text-stone-600">
            {{ authService.currentUser()?.provider }}
          </p>
        </div>

        @if (saved()) {
          <p class="text-sm text-emerald-600">Profile updated!</p>
        }

        <button type="submit"
          class="rounded-lg bg-emerald-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">
          Save Changes
        </button>
      </form>
    </div>
  `,
})
export class AccountSettingsComponent {
  protected readonly authService = inject(AuthService);

  name = this.authService.currentUser()?.name ?? '';
  saved = signal(false);

  save(): void {
    this.authService.updateProfile(this.name);
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 2000);
  }
}
