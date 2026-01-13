import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <!-- Hero Banner -->
    <div class="hero-banner">
      <div class="container">
        <h1 class="display-4 fw-bold text-white mb-3">
          <i class="fas fa-graduation-cap me-3"></i>Fournitures Scolaires
        </h1>
        <p class="lead text-white-50">Tout ce dont vous avez besoin pour réussir votre année scolaire !</p>
      </div>
    </div>

    <div class="container py-4">
      <!-- Search and Filter Bar -->
      <div class="row mb-4">
        <div class="col-lg-6 mb-3 mb-lg-0">
          <div class="input-group search-box">
            <span class="input-group-text bg-white border-end-0">
              <i class="fas fa-search text-muted"></i>
            </span>
            <input 
              type="text" 
              class="form-control border-start-0" 
              placeholder="Rechercher un produit..."
              [(ngModel)]="searchTerm"
              (input)="filterProducts()">
          </div>
        </div>
        <div class="col-lg-3 mb-3 mb-lg-0">
          <select class="form-select" [(ngModel)]="selectedCategory" (change)="filterProducts()">
            <option value="">Toutes les catégories</option>
            <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
          </select>
        </div>
        <div class="col-lg-3">
          <select class="form-select" [(ngModel)]="sortBy" (change)="sortProducts()">
            <option value="name">Nom A-Z</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="row" *ngIf="filteredProducts.length > 0; else noProducts">
        <div class="col-xl-3 col-lg-4 col-md-6 mb-4" *ngFor="let product of filteredProducts">
          <div class="card product-card h-100">
            <div class="product-image-container">
              <img [src]="product.image" 
                   class="card-img-top product-image" 
                   [alt]="product.name"
                   (error)="onImageError($event)">
              <div class="product-overlay">
                <button class="btn btn-light btn-sm me-2" [routerLink]="['/shop/product', product.id]">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-primary btn-sm" 
                        (click)="addToCart(product)"
                        [disabled]="product.stock === 0">
                  <i class="fas fa-cart-plus"></i>
                </button>
              </div>
              <span class="badge stock-badge" 
                    [class.bg-success]="product.stock > 10"
                    [class.bg-warning]="product.stock <= 10 && product.stock > 0"
                    [class.bg-danger]="product.stock === 0">
                {{ product.stock === 0 ? 'Rupture' : product.stock + ' en stock' }}
              </span>
            </div>
            <div class="card-body d-flex flex-column">
              <span class="badge category-badge mb-2">{{ product.category }}</span>
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text text-muted small flex-grow-1">{{ product.description | slice:0:60 }}...</p>
              <div class="d-flex justify-content-between align-items-center mt-auto">
                <span class="price-tag">{{ product.price | currency:'EUR' }}</span>
                <button class="btn btn-primary btn-sm add-cart-btn" 
                        (click)="addToCart(product)"
                        [disabled]="product.stock === 0">
                  <i class="fas fa-cart-plus me-1"></i> Ajouter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noProducts>
        <div class="text-center py-5">
          <i class="fas fa-search fa-4x text-muted mb-4"></i>
          <h4 class="text-muted">Aucun produit trouvé</h4>
          <p class="text-muted">Essayez de modifier vos critères de recherche</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .hero-banner {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 3rem 0;
      margin-bottom: 0;
    }

    .search-box {
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      border-radius: 25px;
      overflow: hidden;
    }

    .search-box .form-control {
      border-radius: 0 25px 25px 0;
    }

    .search-box .input-group-text {
      border-radius: 25px 0 0 25px;
    }

    .product-card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.08);
      transition: all 0.3s ease;
      overflow: hidden;
    }

    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    }

    .product-image-container {
      position: relative;
      overflow: hidden;
    }

    .product-image {
      height: 200px;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .product-card:hover .product-image {
      transform: scale(1.1);
    }

    .product-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .product-card:hover .product-overlay {
      opacity: 1;
    }

    .stock-badge {
      position: absolute;
      top: 10px;
      right: 10px;
      font-size: 0.75rem;
    }

    .category-badge {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-size: 0.7rem;
      padding: 5px 10px;
      border-radius: 15px;
      width: fit-content;
    }

    .price-tag {
      font-size: 1.25rem;
      font-weight: 700;
      color: #667eea;
    }

    .add-cart-btn {
      border-radius: 20px;
      padding: 8px 15px;
      font-size: 0.85rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      transition: all 0.3s ease;
    }

    .add-cart-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }

    .add-cart-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .form-select {
      border-radius: 25px;
      padding: 10px 20px;
    }
  `]
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  searchTerm = '';
  selectedCategory = '';
  sortBy = 'name';

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = [...products];
        this.categories = [...new Set(products.map(p => p.category))];
        this.sortProducts();
      }
    });
  }

  filterProducts(): void {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = !this.selectedCategory || product.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
    this.sortProducts();
  }

  sortProducts(): void {
    switch (this.sortBy) {
      case 'name':
        this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-asc':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
    }
  }

  addToCart(product: Product): void {
    if (product.stock <= 0) {
      return;
    }
    this.cartService.addToCart(product);
    // Décrémente le stock localement pour mise à jour immédiate de l'UI
    product.stock--;
  }

  onImageError(event: any): void {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNmM3NTdkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
  }
}
