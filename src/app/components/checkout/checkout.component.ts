import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Cart } from '../../models/cart.model';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container py-5">
      <div class="row">
        <div class="col-12 mb-4">
          <h2><i class="fas fa-credit-card me-3 text-primary"></i>Finaliser la commande</h2>
        </div>
      </div>

      <div class="row" *ngIf="cart.items.length > 0; else emptyCart">
        <!-- Checkout Form -->
        <div class="col-lg-7">
          <form [formGroup]="checkoutForm" (ngSubmit)="onSubmit()">
            <!-- Personal Information -->
            <div class="card mb-4">
              <div class="card-header bg-light">
                <h5 class="mb-0"><i class="fas fa-user me-2"></i>Informations personnelles</h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Prénom *</label>
                    <input type="text" class="form-control" formControlName="firstName"
                           [class.is-invalid]="checkoutForm.get('firstName')?.invalid && checkoutForm.get('firstName')?.touched">
                    <div class="invalid-feedback">Le prénom est requis</div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Nom *</label>
                    <input type="text" class="form-control" formControlName="lastName"
                           [class.is-invalid]="checkoutForm.get('lastName')?.invalid && checkoutForm.get('lastName')?.touched">
                    <div class="invalid-feedback">Le nom est requis</div>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Email *</label>
                    <input type="email" class="form-control" formControlName="email"
                           [class.is-invalid]="checkoutForm.get('email')?.invalid && checkoutForm.get('email')?.touched">
                    <div class="invalid-feedback">Email invalide</div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Téléphone *</label>
                    <input type="tel" class="form-control" formControlName="phone"
                           [class.is-invalid]="checkoutForm.get('phone')?.invalid && checkoutForm.get('phone')?.touched">
                    <div class="invalid-feedback">Le téléphone est requis</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Delivery Address -->
            <div class="card mb-4">
              <div class="card-header bg-light">
                <h5 class="mb-0"><i class="fas fa-map-marker-alt me-2"></i>Adresse de livraison</h5>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Adresse *</label>
                  <input type="text" class="form-control" formControlName="address"
                         [class.is-invalid]="checkoutForm.get('address')?.invalid && checkoutForm.get('address')?.touched">
                  <div class="invalid-feedback">L'adresse est requise</div>
                </div>
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Ville *</label>
                    <input type="text" class="form-control" formControlName="city"
                           [class.is-invalid]="checkoutForm.get('city')?.invalid && checkoutForm.get('city')?.touched">
                    <div class="invalid-feedback">La ville est requise</div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Code postal *</label>
                    <input type="text" class="form-control" formControlName="zipCode"
                           [class.is-invalid]="checkoutForm.get('zipCode')?.invalid && checkoutForm.get('zipCode')?.touched">
                    <div class="invalid-feedback">Le code postal est requis</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Payment Method -->
            <div class="card mb-4">
              <div class="card-header bg-light">
                <h5 class="mb-0"><i class="fas fa-wallet me-2"></i>Mode de paiement</h5>
              </div>
              <div class="card-body">
                <div class="form-check payment-option mb-3" 
                     [class.selected]="checkoutForm.get('paymentMethod')?.value === 'card'">
                  <input class="form-check-input" type="radio" name="paymentMethod" 
                         id="card" value="card" formControlName="paymentMethod">
                  <label class="form-check-label w-100" for="card">
                    <i class="fas fa-credit-card me-2 text-primary"></i>
                    Carte bancaire
                    <span class="float-end">
                      <i class="fab fa-cc-visa me-1"></i>
                      <i class="fab fa-cc-mastercard"></i>
                    </span>
                  </label>
                </div>
                <div class="form-check payment-option mb-3"
                     [class.selected]="checkoutForm.get('paymentMethod')?.value === 'cash'">
                  <input class="form-check-input" type="radio" name="paymentMethod" 
                         id="cash" value="cash" formControlName="paymentMethod">
                  <label class="form-check-label w-100" for="cash">
                    <i class="fas fa-money-bill-wave me-2 text-success"></i>
                    Paiement à la livraison
                  </label>
                </div>
              </div>
            </div>

            <div class="d-flex justify-content-between">
              <a routerLink="/shop/cart" class="btn btn-outline-secondary">
                <i class="fas fa-arrow-left me-2"></i>Retour au panier
              </a>
              <button type="submit" class="btn btn-success btn-lg" 
                      [disabled]="checkoutForm.invalid || isSubmitting">
                <i class="fas fa-check me-2"></i>
                {{ isSubmitting ? 'Traitement...' : 'Confirmer la commande' }}
              </button>
            </div>
          </form>
        </div>

        <!-- Order Summary -->
        <div class="col-lg-5">
          <div class="card summary-card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0"><i class="fas fa-shopping-bag me-2"></i>Votre commande</h5>
            </div>
            <div class="card-body">
              <div class="order-item" *ngFor="let item of cart.items">
                <div class="d-flex align-items-center mb-3">
                  <img [src]="item.product.image" class="order-img me-3" 
                       [alt]="item.product.name" (error)="onImageError($event)">
                  <div class="flex-grow-1">
                    <h6 class="mb-0">{{ item.product.name }}</h6>
                    <small class="text-muted">Qté: {{ item.quantity }}</small>
                  </div>
                  <span class="fw-bold">{{ item.product.price * item.quantity | currency:'EUR' }}</span>
                </div>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-2">
                <span>Sous-total</span>
                <span>{{ cart.totalPrice | currency:'EUR' }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Livraison</span>
                <span class="text-success">Gratuite</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between">
                <span class="fs-5 fw-bold">Total</span>
                <span class="fs-4 fw-bold text-primary">{{ cart.totalPrice | currency:'EUR' }}</span>
              </div>
            </div>
          </div>

          <!-- Security Badge -->
          <div class="card mt-3">
            <div class="card-body text-center">
              <i class="fas fa-shield-alt fa-2x text-success mb-2"></i>
              <p class="mb-0 small text-muted">
                <strong>Paiement 100% sécurisé</strong><br>
                Vos données sont protégées
              </p>
            </div>
          </div>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="text-center py-5">
          <i class="fas fa-shopping-cart fa-5x text-muted mb-4"></i>
          <h3 class="text-muted">Votre panier est vide</h3>
          <a routerLink="/shop" class="btn btn-primary btn-lg mt-3">
            <i class="fas fa-shopping-bag me-2"></i>Voir les produits
          </a>
        </div>
      </ng-template>
    </div>

    <!-- Success Modal -->
    <div class="modal fade" id="successModal" tabindex="-1" [class.show]="showSuccessModal" 
         [style.display]="showSuccessModal ? 'block' : 'none'">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-body text-center py-5">
            <div class="success-animation mb-4">
              <i class="fas fa-check-circle fa-5x text-success"></i>
            </div>
            <h3 class="text-success mb-3">Commande confirmée !</h3>
            <p class="text-muted mb-4">
              Merci pour votre commande ! Vous recevrez un email de confirmation.
            </p>
            <p class="mb-4">
              <strong>Numéro de commande :</strong> #{{ orderNumber }}
            </p>
            <a routerLink="/shop" class="btn btn-primary" (click)="closeModal()">
              <i class="fas fa-home me-2"></i>Retour à la boutique
            </a>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" *ngIf="showSuccessModal"></div>
  `,
  styles: [`
    .card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.08);
    }

    .card-header {
      border-radius: 15px 15px 0 0 !important;
    }

    .payment-option {
      padding: 15px;
      border: 2px solid #e9ecef;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .payment-option:hover, .payment-option.selected {
      border-color: #667eea;
      background: rgba(102, 126, 234, 0.05);
    }

    .summary-card {
      position: sticky;
      top: 100px;
    }

    .summary-card .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    }

    .order-img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 10px;
    }

    .btn-success {
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      border: none;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
    }

    .success-animation i {
      animation: scaleIn 0.5s ease-out;
    }

    @keyframes scaleIn {
      0% { transform: scale(0); }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); }
    }

    .modal-content {
      border: none;
      border-radius: 20px;
    }
  `]
})
export class CheckoutComponent implements OnInit {
  cart: Cart = { items: [], totalItems: 0, totalPrice: 0 };
  checkoutForm: FormGroup;
  isSubmitting = false;
  showSuccessModal = false;
  orderNumber = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', Validators.required],
      paymentMethod: ['card', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.valid) {
      this.isSubmitting = true;
      
      // Simulate order processing
      setTimeout(() => {
        this.orderNumber = 'ORD-' + Date.now();
        this.showSuccessModal = true;
        this.cartService.clearCart();
        this.isSubmitting = false;
      }, 2000);
    } else {
      Object.keys(this.checkoutForm.controls).forEach(key => {
        this.checkoutForm.get(key)?.markAsTouched();
      });
    }
  }

  closeModal(): void {
    this.showSuccessModal = false;
    this.router.navigate(['/shop']);
  }

  onImageError(event: any): void {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzZjNzU3ZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTAiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OL0E8L3RleHQ+PC9zdmc+';
  }
}
