import { Routes } from '@angular/router';

export const routes: Routes = [
  // User Shop Routes (Default)
  { path: '', redirectTo: '/shop', pathMatch: 'full' },
  { 
    path: 'shop', 
    loadComponent: () => import('./components/shop/shop.component').then(m => m.ShopComponent)
  },
  { 
    path: 'shop/product/:id', 
    loadComponent: () => import('./components/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
  },
  { 
    path: 'shop/cart', 
    loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent)
  },
  { 
    path: 'shop/checkout', 
    loadComponent: () => import('./components/checkout/checkout.component').then(m => m.CheckoutComponent)
  },

  // Admin Routes
  { 
    path: 'admin', 
    redirectTo: '/admin/products', 
    pathMatch: 'full' 
  },
  { 
    path: 'admin/products', 
    loadComponent: () => import('./components/product-list/product-list.component').then(m => m.ProductListComponent)
  },
  { 
    path: 'admin/products/add', 
    loadComponent: () => import('./components/product-form/product-form.component').then(m => m.ProductFormComponent)
  },
  { 
    path: 'admin/products/edit/:id', 
    loadComponent: () => import('./components/product-form/product-form.component').then(m => m.ProductFormComponent)
  },
  { 
    path: 'admin/products/:id', 
    loadComponent: () => import('./components/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
  },
  
  { path: '**', redirectTo: '/shop' }
];