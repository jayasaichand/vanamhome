import { Injectable, computed, inject, signal } from '@angular/core';
import { Address } from '../models/address.model';
import { AuthService } from './auth.service';

const ADDRESSES_STORAGE_KEY = 'vanamhome_addresses';

@Injectable({ providedIn: 'root' })
export class AddressService {
  private readonly authService = inject(AuthService);
  private readonly allAddresses = signal<Address[]>(this.loadFromStorage());

  readonly addresses = computed(() => {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return [];
    return this.allAddresses().filter((a) => a.userId === userId);
  });

  addAddress(data: Omit<Address, 'id' | 'userId'>): Address {
    const userId = this.authService.currentUser()?.id;
    if (!userId) throw new Error('Must be logged in to add address');

    const newAddress: Address = {
      ...data,
      id: crypto.randomUUID(),
      userId,
    };

    if (newAddress.isDefault) {
      this.allAddresses.update((current) =>
        current.map((a) => (a.userId === userId ? { ...a, isDefault: false } : a)),
      );
    }

    this.allAddresses.update((current) => [...current, newAddress]);
    this.persist();
    return newAddress;
  }

  updateAddress(id: string, data: Partial<Omit<Address, 'id' | 'userId'>>): void {
    const userId = this.authService.currentUser()?.id;
    if (!userId) return;

    if (data.isDefault) {
      this.allAddresses.update((current) =>
        current.map((a) => (a.userId === userId ? { ...a, isDefault: false } : a)),
      );
    }

    this.allAddresses.update((current) =>
      current.map((a) => (a.id === id ? { ...a, ...data } : a)),
    );
    this.persist();
  }

  deleteAddress(id: string): void {
    this.allAddresses.update((current) => current.filter((a) => a.id !== id));
    this.persist();
  }

  private loadFromStorage(): Address[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const stored = localStorage.getItem(ADDRESSES_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(ADDRESSES_STORAGE_KEY, JSON.stringify(this.allAddresses()));
  }
}
