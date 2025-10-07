import { Routes } from '@angular/router';
import { RegisterComponent } from './component/register/register';
import { LoginComponent } from './component/login/login';
import { Checkout } from './component/checkout/checkout';
import { CartComponent } from './component/cart/cart';
import { WishlistComponent } from './component/wishlist/wishlist.component';
import { OrderConfirmation } from './component/order-confirmation/order-confirmation';
import { OrderTrackingComponent } from './component/order-tracking/order-tracking';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProductsComponent } from './component/admin/products/products.component';
import { ProductFormComponent } from './component/admin/product-form/product-form.component';
import { UsersComponent } from './component/admin/users/users.component';
import { OrdersComponent } from './component/admin/orders/orders.component';
import { ProductsListingComponent } from './pages/products-listing/products-listing.component';
import { ProductDetailListingComponent } from './pages/product-detail-listing/product-detail-listing.component';
import { HomeComponent } from './component/home/home.component';
import { ProfileComponent } from './component/profile/profile';
import { UserOrdersComponent } from './component/user-orders/user-orders.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'my-orders', component: UserOrdersComponent },
  { path: 'home', component: HomeComponent },
  { path: 'cart', component: CartComponent },
  { path: 'wishlist', component: WishlistComponent },
  { path: 'checkout', component: Checkout, canActivate: [AuthGuard] },
  { path: 'order-confirmation/:id', component: OrderConfirmation },
  { path: 'order-confirmation', component: OrderConfirmation },
  { path: 'order-tracking/:id', component: OrderTrackingComponent },

  // Product listing routes (customer-facing)
  { path: 'product-listing', component: ProductsListingComponent },
  { path: 'product-listing/:id', component: ProductDetailListingComponent },

  // Admin routes
  { path: 'admin', redirectTo: '/admin/dashboard', pathMatch: 'full' },
  { 
    path: 'admin/dashboard', 
    component: DashboardComponent
  },
  { 
    path: 'admin/products', 
    component: ProductsComponent
  },
  { 
    path: 'admin/products/new', 
    component: ProductFormComponent
  },
  { 
    path: 'admin/products/edit/:id', 
    component: ProductFormComponent
  },
  { 
    path: 'admin/users', 
    component: UsersComponent
  },
  { 
    path: 'admin/orders', 
    component: OrdersComponent
  },

];
