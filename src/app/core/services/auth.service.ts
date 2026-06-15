import { Injectable, computed, signal } from '@angular/core';
import { User } from '../models/user.model';

const SESSION_STORAGE_KEY = 'vanamhome_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly user = signal<User | null>(this.loadFromStorage());

  readonly currentUser = this.user.asReadonly();
  readonly isAuthenticated = computed(() => this.user() !== null);

  login(email: string, _password: string): Promise<User> {
    const existing = this.user();
    const loggedInUser: User = existing?.email === email
      ? existing
      : {
          id: crypto.randomUUID(),
          name: email.split('@')[0],
          email,
          provider: 'email',
        };
    this.setUser(loggedInUser);
    return Promise.resolve(loggedInUser);
  }

  signup(name: string, email: string, _password: string): Promise<User> {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      provider: 'email',
    };
    this.setUser(newUser);
    return Promise.resolve(newUser);
  }

  loginWithGoogle(): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const googleUser: User = {
          id: crypto.randomUUID(),
          name: 'Google User',
          email: 'google.user@gmail.com',
          provider: 'google',
        };
        this.setUser(googleUser);
        resolve(googleUser);
      }, 800);
    });
  }

  logout(): void {
    this.user.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }

  updateProfile(name: string): void {
    const current = this.user();
    if (!current) return;
    const updated = { ...current, name };
    this.setUser(updated);
  }

  private setUser(user: User): void {
    this.user.set(user);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    }
  }

  private loadFromStorage(): User | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const stored = localStorage.getItem(SESSION_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }
}
