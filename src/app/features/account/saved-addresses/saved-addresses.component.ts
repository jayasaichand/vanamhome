import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddressService } from '../../../core/services/address.service';
import { Address } from '../../../core/models/address.model';

@Component({
  selector: 'app-saved-addresses',
  imports: [FormsModule],
  template: `
    <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-stone-800">Saved Addresses</h1>
          <p class="mt-1 text-stone-500">Manage your delivery addresses</p>
        </div>
        @if (!showForm()) {
          <button type="button" (click)="openForm()"
            class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">
            Add Address
          </button>
        }
      </div>

      @if (showForm()) {
        <form (ngSubmit)="saveAddress()" class="mt-6 space-y-4 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 class="font-semibold text-stone-800">{{ editingId() ? 'Edit Address' : 'New Address' }}</h2>
          <div>
            <label class="block text-sm font-medium text-stone-700">Label</label>
            <input type="text" [(ngModel)]="form.label" name="label" placeholder="Home, Garden Shed, etc." required
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-stone-700">Street</label>
            <input type="text" [(ngModel)]="form.street" name="street" required
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-stone-700">City</label>
              <input type="text" [(ngModel)]="form.city" name="city" required
                class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label class="block text-sm font-medium text-stone-700">State</label>
              <input type="text" [(ngModel)]="form.state" name="state" required
                class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-stone-700">ZIP Code</label>
            <input type="text" [(ngModel)]="form.zip" name="zip" required
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
          </div>
          <label class="flex items-center gap-2 text-sm text-stone-700">
            <input type="checkbox" [(ngModel)]="form.isDefault" name="isDefault"
              class="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500" />
            Set as default address
          </label>
          <div class="flex gap-3">
            <button type="submit"
              class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">
              Save
            </button>
            <button type="button" (click)="cancelForm()"
              class="rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-600 hover:bg-stone-50">
              Cancel
            </button>
          </div>
        </form>
      }

      <div class="mt-6 space-y-4">
        @for (address of addressService.addresses(); track address.id) {
          <div class="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-semibold text-stone-800">{{ address.label }}</span>
                  @if (address.isDefault) {
                    <span class="rounded bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">Default</span>
                  }
                </div>
                <p class="mt-1 text-sm text-stone-600">{{ address.street }}</p>
                <p class="text-sm text-stone-600">{{ address.city }}, {{ address.state }} {{ address.zip }}</p>
              </div>
              <div class="flex gap-2">
                <button type="button" (click)="editAddress(address)"
                  class="text-sm text-emerald-600 hover:underline">Edit</button>
                <button type="button" (click)="deleteAddress(address.id)"
                  class="text-sm text-red-600 hover:underline">Delete</button>
              </div>
            </div>
          </div>
        } @empty {
          <div class="rounded-xl border border-dashed border-stone-300 bg-white p-8 text-center">
            <p class="text-stone-500">No saved addresses yet</p>
          </div>
        }
      </div>
    </div>
  `,
})
export class SavedAddressesComponent {
  protected readonly addressService = inject(AddressService);

  showForm = signal(false);
  editingId = signal<string | null>(null);

  form = {
    label: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    isDefault: false,
  };

  openForm(): void {
    this.resetForm();
    this.editingId.set(null);
    this.showForm.set(true);
  }

  editAddress(address: Address): void {
    this.form = {
      label: address.label,
      street: address.street,
      city: address.city,
      state: address.state,
      zip: address.zip,
      isDefault: address.isDefault,
    };
    this.editingId.set(address.id);
    this.showForm.set(true);
  }

  saveAddress(): void {
    const id = this.editingId();
    if (id) {
      this.addressService.updateAddress(id, { ...this.form });
    } else {
      this.addressService.addAddress({ ...this.form });
    }
    this.cancelForm();
  }

  deleteAddress(id: string): void {
    this.addressService.deleteAddress(id);
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.resetForm();
  }

  private resetForm(): void {
    this.form = { label: '', street: '', city: '', state: '', zip: '', isDefault: false };
  }
}
