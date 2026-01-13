import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container py-4">
      <div class="row mb-4">
        <div class="col">
          <div class="d-flex justify-content-between align-items-center flex-wrap">
            <div class="mb-3 mb-md-0">
              <h1 class="display-6 fw-bold text-primary mb-2">
                <i class="fas fa-store me-3"></i>Catalogue Produits
              </h1>
              <p class="text-muted mb-0">Gérez votre inventaire facilement</p>
            </div>
            <div>
              <a routerLink="/admin/products/add" class="btn btn-primary btn-lg shadow">
                <i class="fas fa-plus-circle me-2"></i>Nouveau Produit
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="row mb-4">
        <div class="col-md-4">
          <div class="card bg-primary text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between">
                <div>
                  <h5 class="card-title">Total Produits</h5>
                  <h2 class="mb-0">{{ products.length }}</h2>
                </div>
                <i class="fas fa-boxes fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card bg-success text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between">
                <div>
                  <h5 class="card-title">En Stock</h5>
                  <h2 class="mb-0">{{ getProductsInStock() }}</h2>
                </div>
                <i class="fas fa-check-circle fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card bg-warning text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between">
                <div>
                  <h5 class="card-title">Stock Faible</h5>
                  <h2 class="mb-0">{{ getLowStockProducts() }}</h2>
                </div>
                <i class="fas fa-exclamation-triangle fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Barre de recherche et filtres -->
    <div class="container mb-4">
      <div class="row">
        <div class="col-lg-4 mb-3">
          <div class="input-group">
            <span class="input-group-text bg-primary text-white">
              <i class="fas fa-search"></i>
            </span>
            <input 
              type="text" 
              class="form-control" 
              placeholder="Rechercher un produit..."
              [(ngModel)]="searchTerm"
              (input)="onSearchChange()">
          </div>
        </div>
        <div class="col-lg-3 mb-3">
          <select class="form-select" [(ngModel)]="selectedCategory" (change)="onCategoryChange()">
            <option value="">Toutes les catégories</option>
            <option *ngFor="let category of categories" [value]="category">{{ category }}</option>
          </select>
        </div>
        <div class="col-lg-3 mb-3">
          <select class="form-select" [(ngModel)]="sortBy" (change)="onSortChange()">
            <option value="name">Nom</option>
            <option value="price">Prix</option>
            <option value="stock">Stock</option>
            <option value="category">Catégorie</option>
          </select>
        </div>
        <div class="col-lg-2 mb-3">
          <button class="btn btn-outline-secondary w-100" (click)="toggleSortOrder()">
            <i class="fas fa-sort-amount-{{ sortOrder === 'asc' ? 'up' : 'down' }}"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="row" *ngIf="products.length > 0; else emptyState">
        <div class="col-xl-4 col-lg-6 col-md-6 mb-4" *ngFor="let product of getPaginatedProducts()">
          <div class="card h-100 product-card">
            <div class="position-relative">
              <img [src]="product.image" 
                   class="card-img-top product-image" 
                   [alt]="product.name"
                   (error)="onImageError($event)">
              <span class="position-absolute top-0 end-0 m-2">
                <span class="badge" [class.bg-success]="product.stock > 10" [class.bg-warning]="product.stock <= 10 && product.stock > 0" [class.bg-danger]="product.stock === 0">
                  {{ product.stock }} en stock
                </span>
              </span>
            </div>
            <div class="card-body d-flex flex-column p-4">
            <div class="mb-3">
              <h5 class="card-title fw-bold mb-2">{{ product.name }}</h5>
              <span class="badge bg-light text-dark mb-3">
                <i class="fas fa-tag me-1"></i>{{ product.category }}
              </span>
            </div>
            
            <p class="card-text flex-grow-1 text-muted">{{ product.description }}</p>
            
            <div class="mt-auto">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="price-tag">
                  <span class="price">{{ product.price | currency:'EUR':'symbol':'1.2-2' }}</span>
                </div>
              </div>
              
              <div class="d-grid gap-2">
                <div class="btn-group" role="group">
                  <a [routerLink]="['/admin/products', product.id]" class="btn btn-outline-primary">
                    <i class="fas fa-eye me-1"></i>Détails
                  </a>
                  <a [routerLink]="['/admin/products/edit', product.id]" class="btn btn-outline-warning">
                    <i class="fas fa-edit me-1"></i>Modifier
                  </a>
                  <button (click)="deleteProduct(product.id!)" class="btn btn-outline-danger">
                    <i class="fas fa-trash me-1"></i>Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div class="row" *ngIf="totalPages > 1">
        <div class="col-12">
          <nav aria-label="Navigation pagination">
            <ul class="pagination justify-content-center">
              <li class="page-item" [class.disabled]="currentPage === 1">
                <button class="page-link" (click)="goToPage(currentPage - 1)">
                  <i class="fas fa-chevron-left"></i>
                </button>
              </li>
              <li class="page-item" 
                  *ngFor="let page of getPages()" 
                  [class.active]="page === currentPage">
                <button class="page-link" (click)="goToPage(page)">{{ page }}</button>
              </li>
              <li class="page-item" [class.disabled]="currentPage === totalPages">
                <button class="page-link" (click)="goToPage(currentPage + 1)">
                  <i class="fas fa-chevron-right"></i>
                </button>
              </li>
            </ul>
          </nav>
          <div class="text-center text-muted mt-2">
            Affichage de {{ (currentPage - 1) * itemsPerPage + 1 }} à 
            {{ Math.min(currentPage * itemsPerPage, filteredProducts.length) }} 
            sur {{ filteredProducts.length }} produit(s)
          </div>
        </div>
      </div>
    </div>

    <ng-template #emptyState>
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-6">
            <div class="text-center py-5">
              <div class="empty-state">
                <i class="fas fa-box-open fa-5x text-muted mb-4"></i>
                <h3 class="text-dark mb-3">Votre catalogue est vide</h3>
                <p class="text-muted mb-4">Commencez par ajouter votre premier produit pour développer votre inventaire</p>
                <a routerLink="/admin/products/add" class="btn btn-primary btn-lg shadow">
                  <i class="fas fa-plus-circle me-2"></i>Créer mon premier produit
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ng-template>
  `,
  styles: [`
    .product-card {
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      border: none;
      border-radius: 20px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
    }
    
    .product-card:hover {
      transform: translateY(-10px) scale(1.02);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }
    
    .product-image {
      height: 250px;
      object-fit: cover;
      transition: all 0.3s ease;
    }
    
    .product-image:hover {
      transform: scale(1.1);
    }
    
    .price-tag {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 8px 16px;
      border-radius: 25px;
      font-weight: 700;
      font-size: 1.1rem;
    }
    
    .btn-group .btn {
      font-weight: 600;
      border-radius: 10px;
      transition: all 0.2s ease;
    }
    
    .btn-group .btn:hover {
      transform: translateY(-1px);
    }
    
    .empty-state {
      animation: fadeInUp 1s ease-out;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .card.bg-primary,
    .card.bg-success,
    .card.bg-warning {
      border-radius: 15px;
      border: none;
      background: linear-gradient(135deg, var(--bs-primary) 0%, #0056b3 100%) !important;
    }
    
    .card.bg-success {
      background: linear-gradient(135deg, #28a745 0%, #20c997 100%) !important;
    }
    
    .card.bg-warning {
      background: linear-gradient(135deg, #ffc107 0%, #fd7e14 100%) !important;
    }
    
    .badge {
      font-weight: 600;
      border-radius: 12px;
    }
    
    @media (max-width: 768px) {
      .product-card {
        margin-bottom: 1.5rem;
      }
      
      .btn-group {
        flex-direction: column;
      }
      
      .btn-group .btn {
        margin-bottom: 0.5rem;
        border-radius: 10px !important;
      }
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';
  sortBy: string = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';
  categories: string[] = [];
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;
  
  // Pour utiliser Math dans le template
  Math = Math;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.extractCategories();
        this.applyFilters();
      },
      error: (error) => console.error('Erreur lors du chargement des produits:', error)
    });
  }

  extractCategories(): void {
    this.categories = [...new Set(this.products.map(p => p.category))];
  }

  onSearchChange(): void {
    this.currentPage = 1;
    this.applyFilters();
  }

  onCategoryChange(): void {
    this.currentPage = 1;
    this.applyFilters();
  }

  onSortChange(): void {
    this.applyFilters();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.products];

    // Filtre par recherche
    if (this.searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Filtre par catégorie
    if (this.selectedCategory) {
      filtered = filtered.filter(product => product.category === this.selectedCategory);
    }

    // Tri
    filtered.sort((a, b) => {
      let valueA: any = a[this.sortBy as keyof Product];
      let valueB: any = b[this.sortBy as keyof Product];

      if (typeof valueA === 'string') {
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
      }

      if (this.sortOrder === 'asc') {
        return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
      } else {
        return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
      }
    });

    this.filteredProducts = filtered;
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
  }

  getPaginatedProducts(): Product[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredProducts.slice(startIndex, endIndex);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  deleteProduct(id: string | number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts(); // Recharger la liste
          console.log('Produit supprimé avec succès');
        },
        error: (error) => console.error('Erreur lors de la suppression:', error)
      });
    }
  }

  onImageError(event: any): void {
    // Image de fallback si l'image ne se charge pas
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNmM3NTdkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
  }

  getProductsInStock(): number {
    return this.products.filter(product => product.stock > 0).length;
  }

  getLowStockProducts(): number {
    return this.products.filter(product => product.stock > 0 && product.stock < 10).length;
  }
}