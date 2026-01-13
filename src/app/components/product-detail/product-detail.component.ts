import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container py-5" *ngIf="product; else loading">
      <div class="row">
        <div class="col-lg-6 mb-4">
          <div class="product-image-container">
            <img [src]="product.image" 
                 [alt]="product.name" 
                 class="img-fluid rounded-lg product-image"
                 (error)="onImageError($event)">
          </div>
        </div>
        <div class="col-lg-6">
          <nav aria-label="breadcrumb" class="mb-3">
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><a [routerLink]="isShopView ? '/shop' : '/admin/products'">
                {{ isShopView ? 'Boutique' : 'Produits' }}
              </a></li>
              <li class="breadcrumb-item active">{{ product.name }}</li>
            </ol>
          </nav>

          <span class="badge category-badge mb-3">{{ product.category }}</span>
          <h1 class="product-title mb-3">{{ product.name }}</h1>
          
          <div class="price-section mb-4">
            <span class="current-price">{{ product.price | currency:'EUR' }}</span>
          </div>

          <p class="product-description mb-4">{{ product.description }}</p>
          
          <div class="stock-info mb-4">
            <span class="badge stock-badge" 
                  [class.bg-success]="product.stock > 10"
                  [class.bg-warning]="product.stock <= 10 && product.stock > 0"
                  [class.bg-danger]="product.stock === 0">
              <i class="fas fa-box me-1"></i>
              {{ product.stock === 0 ? 'Rupture de stock' : product.stock + ' en stock' }}
            </span>
          </div>

          <!-- User View: Add to Cart -->
          <div *ngIf="isShopView" class="add-to-cart-section mb-4">
            <div class="d-flex align-items-center gap-3 mb-3">
              <label class="fw-bold">Quantité:</label>
              <div class="quantity-selector">
                <button class="btn btn-outline-secondary" (click)="decreaseQuantity()" [disabled]="quantity <= 1">
                  <i class="fas fa-minus"></i>
                </button>
                <input type="number" class="form-control text-center" [(ngModel)]="quantity" 
                       [min]="1" [max]="product.stock" style="width: 70px;">
                <button class="btn btn-outline-secondary" (click)="increaseQuantity()" [disabled]="quantity >= product.stock">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
            <div class="d-flex gap-3">
              <button class="btn btn-primary btn-lg flex-grow-1" 
                      (click)="addToCart()"
                      [disabled]="product.stock === 0">
                <i class="fas fa-cart-plus me-2"></i>Ajouter au panier
              </button>
              <button class="btn btn-outline-danger btn-lg">
                <i class="fas fa-heart"></i>
              </button>
            </div>
          </div>

          <!-- Admin View: Edit/Delete -->
          <div *ngIf="!isShopView" class="admin-actions mb-4">
            <div class="d-flex gap-2">
              <a [routerLink]="['/admin/products/edit', product.id]" class="btn btn-warning btn-lg">
                <i class="fas fa-edit me-2"></i>Modifier
              </a>
              <button class="btn btn-danger btn-lg" (click)="deleteProduct()">
                <i class="fas fa-trash me-2"></i>Supprimer
              </button>
            </div>
          </div>

          <button class="btn btn-outline-secondary" (click)="goBack()">
            <i class="fas fa-arrow-left me-2"></i>Retour
          </button>

          <!-- Product Features -->
          <div class="product-features mt-4 pt-4 border-top">
            <div class="row">
              <div class="col-6 mb-3">
                <div class="feature-item">
                  <i class="fas fa-truck text-primary me-2"></i>
                  <span>Livraison gratuite</span>
                </div>
              </div>
              <div class="col-6 mb-3">
                <div class="feature-item">
                  <i class="fas fa-undo text-primary me-2"></i>
                  <span>Retour 30 jours</span>
                </div>
              </div>
              <div class="col-6 mb-3">
                <div class="feature-item">
                  <i class="fas fa-shield-alt text-primary me-2"></i>
                  <span>Garantie qualité</span>
                </div>
              </div>
              <div class="col-6 mb-3">
                <div class="feature-item">
                  <i class="fas fa-headset text-primary me-2"></i>
                  <span>Support 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #loading>
      <div class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Chargement...</span>
        </div>
        <p class="mt-3">Chargement du produit...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .product-image-container {
      background: white;
      border-radius: 20px;
      padding: 20px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
    }

    .product-image {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: 15px;
    }

    .category-badge {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-size: 0.85rem;
      padding: 8px 15px;
      border-radius: 20px;
    }

    .product-title {
      font-size: 2rem;
      font-weight: 700;
      color: #2c3e50;
    }

    .current-price {
      font-size: 2.5rem;
      font-weight: 700;
      color: #667eea;
    }

    .product-description {
      color: #666;
      line-height: 1.8;
      font-size: 1.1rem;
    }

    .stock-badge {
      font-size: 0.9rem;
      padding: 10px 15px;
    }

    .quantity-selector {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .quantity-selector .btn {
      width: 40px;
      height: 40px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      border-radius: 25px;
      padding: 15px 30px;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    }

    .feature-item {
      display: flex;
      align-items: center;
      font-size: 0.9rem;
      color: #666;
    }

    .gap-3 {
      gap: 1rem;
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  quantity = 1;
  isShopView = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.isShopView = this.router.url.startsWith('/shop');
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: string): void {
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.product = product;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du produit:', error);
        this.goBack();
      }
    });
  }

  addToCart(): void {
    if (this.product && this.product.stock > 0) {
      this.cartService.addToCart(this.product, this.quantity);
      // Update local stock for immediate UI feedback
      this.product.stock -= this.quantity;
      this.quantity = 1;
    }
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  deleteProduct(): void {
    if (this.product && confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.deleteProduct(this.product.id!).subscribe({
        next: () => {
          this.router.navigate(['/admin/products']);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  goBack(): void {
    if (this.isShopView) {
      this.router.navigate(['/shop']);
    } else {
      this.router.navigate(['/admin/products']);
    }
  }

  onImageError(event: any): void {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNmM3NTdkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
  }
}