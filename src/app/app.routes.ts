import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { ShellComponent } from './layout/shell/shell.component';
import { HomePageComponent } from './features/home/home-page/home-page.component';
import { ProductDetailComponent } from './features/products/product-detail/product-detail.component';
import { LoginPageComponent } from './features/auth/login-page/login-page.component';
import { AccountSettingsComponent } from './features/account/account-settings/account-settings.component';
import { SavedAddressesComponent } from './features/account/saved-addresses/saved-addresses.component';
import { CartPageComponent } from './features/cart/cart-page/cart-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', component: HomePageComponent },
      { path: 'products/:slug', component: ProductDetailComponent },
      { path: 'login', component: LoginPageComponent },
      { path: 'cart', component: CartPageComponent },
      { path: 'account/settings', component: AccountSettingsComponent, canActivate: [authGuard] },
      { path: 'account/addresses', component: SavedAddressesComponent, canActivate: [authGuard] },
    ],
  },
  { path: '**', redirectTo: '' },
];
