import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart, CartItem } from '../../models/cart.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container py-5">
      <div class="row">
        <div class="col-12">
          <h2 class="mb-4">
            <i class="fas fa-shopping-cart me-3 text-primary"></i>Mon Panier
          </h2>
        </div>
      </div>

      <div class="row" *ngIf="cart.items.length > 0; else emptyCart">
        <!-- Cart Items -->
        <div class="col-lg-8">
          <div class="card cart-card mb-4">
            <div class="card-body p-0">
              <div class="cart-item" *ngFor="let item of cart.items; let last = last" [class.border-bottom]="!last">
                <div class="row align-items-center">
                  <div class="col-md-2 col-3">
                    <img [src]="item.product.image" 
                         class="img-fluid rounded" 
                         [alt]="item.product.name"
                         (error)="onImageError($event)">
                  </div>
                  <div class="col-md-4 col-9">
                    <h5 class="mb-1">{{ item.product.name }}</h5>
                    <span class="badge bg-secondary">{{ item.product.category }}</span>
                  </div>
                  <div class="col-md-2 col-4 mt-2 mt-md-0">
                    <span class="price">{{ item.product.price | currency:'EUR' }}</span>
                  </div>
                  <div class="col-md-2 col-4 mt-2 mt-md-0">
                    <div class="quantity-control d-flex align-items-center">
                      <button class="btn btn-outline-secondary btn-sm" 
                              (click)="updateQuantity(item, -1)">
                        <i class="fas fa-minus"></i>
                      </button>
                      <span class="mx-3 fw-bold">{{ item.quantity }}</span>
                      <button class="btn btn-outline-secondary btn-sm" 
                              (click)="updateQuantity(item, 1)"
                              [disabled]="item.quantity >= item.product.stock">
                        <i class="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                  <div class="col-md-2 col-4 mt-2 mt-md-0 text-end">
                    <div class="d-flex align-items-center justify-content-end">
                      <span class="subtotal me-3">{{ item.product.price * item.quantity | currency:'EUR' }}</span>
                      <button class="btn btn-outline-danger btn-sm" (click)="removeItem(item)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="d-flex justify-content-between">
            <a routerLink="/shop" class="btn btn-outline-primary">
              <i class="fas fa-arrow-left me-2"></i>Continuer les achats
            </a>
            <button class="btn btn-outline-danger" (click)="clearCart()">
              <i class="fas fa-trash me-2"></i>Vider le panier
            </button>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="col-lg-4">
          <div class="card summary-card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0"><i class="fas fa-receipt me-2"></i>Récapitulatif</h5>
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-between mb-3">
                <span>Sous-total ({{ cart.totalItems }} articles)</span>
                <span class="fw-bold">{{ cart.totalPrice | currency:'EUR' }}</span>
              </div>
              <div class="d-flex justify-content-between mb-3">
                <span>Livraison</span>
                <span class="text-success fw-bold">Gratuite</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-4">
                <span class="fs-5 fw-bold">Total</span>
                <span class="fs-4 fw-bold text-primary">{{ cart.totalPrice | currency:'EUR' }}</span>
              </div>
              <a routerLink="/shop/checkout" class="btn btn-primary btn-lg w-100">
                <i class="fas fa-credit-card me-2"></i>Passer la commande
              </a>
            </div>
          </div>

          <!-- Promo Code -->
          <div class="card mt-3">
            <div class="card-body">
              <h6 class="mb-3"><i class="fas fa-tag me-2"></i>Code promo</h6>
              <div class="input-group">
                <input type="text" class="form-control" placeholder="Entrez votre code">
                <button class="btn btn-outline-primary">Appliquer</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="text-center py-5">
          <i class="fas fa-shopping-cart fa-5x text-muted mb-4"></i>
          <h3 class="text-muted">Votre panier est vide</h3>
          <p class="text-muted mb-4">Découvrez nos produits et commencez vos achats !</p>
          <a routerLink="/shop" class="btn btn-primary btn-lg">
            <i class="fas fa-shopping-bag me-2"></i>Voir les produits
          </a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .cart-card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.08);
    }

    .cart-item {
      padding: 1.5rem;
    }

    .cart-item img {
      width: 80px;
      height: 80px;
      object-fit: cover;
    }

    .price {
      color: #667eea;
      font-weight: 600;
    }

    .subtotal {
      font-weight: 700;
      color: #333;
    }

    .quantity-control button {
      width: 30px;
      height: 30px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .summary-card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.08);
      position: sticky;
      top: 100px;
    }

    .summary-card .card-header {
      border-radius: 15px 15px 0 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class CartComponent implements OnInit {
  cart: Cart = { items: [], totalItems: 0, totalPrice: 0 };

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  updateQuantity(item: CartItem, change: number): void {
    const newQuantity = item.quantity + change;
    if (item.product.id) {
      this.cartService.updateQuantity(item.product.id, newQuantity);
    }
  }

  removeItem(item: CartItem): void {
    if (item.product.id) {
      this.cartService.removeFromCart(item.product.id);
    }
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  onImageError(event: any): void {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzZjNzU3ZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OL0E8L3RleHQ+PC9zdmc+';
  }
}
