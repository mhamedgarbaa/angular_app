import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NotificationsComponent } from './components/notifications/notifications.component';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, NotificationsComponent],
  template: `
    <!-- User Navigation (Shop) -->
    <nav class="navbar navbar-expand-lg navbar-dark shadow-lg" *ngIf="!isAdminRoute">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center" routerLink="/shop">
          <i class="fas fa-graduation-cap me-2"></i>
          <span class="fw-bold">SchoolShop</span>
        </a>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link px-3" routerLink="/shop" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                <i class="fas fa-store me-2"></i>Boutique
              </a>
            </li>
          </ul>
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link cart-link px-3" routerLink="/shop/cart">
                <i class="fas fa-shopping-cart me-1"></i>
                <span class="d-none d-md-inline">Panier</span>
                <span class="cart-badge" *ngIf="cartItemCount > 0">{{ cartItemCount }}</span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-3 admin-link" routerLink="/admin">
                <i class="fas fa-user-shield me-1"></i>
                <span class="d-none d-md-inline">Admin</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Admin Navigation -->
    <nav class="navbar navbar-expand-lg navbar-dark shadow-lg admin-nav" *ngIf="isAdminRoute">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center" routerLink="/admin/products">
          <i class="fas fa-cogs me-2"></i>
          <span class="fw-bold">Admin Panel</span>
        </a>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#adminNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="adminNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link px-3" routerLink="/admin/products" routerLinkActive="active">
                <i class="fas fa-boxes me-2"></i>Produits
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link px-3" routerLink="/admin/products/add" routerLinkActive="active">
                <i class="fas fa-plus-circle me-2"></i>Ajouter Produit
              </a>
            </li>
          </ul>
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link px-3" routerLink="/shop">
                <i class="fas fa-store me-2"></i>Voir la boutique
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    
    <main class="main-content">
      <app-notifications></app-notifications>
      <router-outlet></router-outlet>
    </main>
    
    <footer class="footer-section text-light py-4">
      <div class="container">
        <div class="row">
          <div class="col-md-4 mb-3 mb-md-0">
            <h5><i class="fas fa-graduation-cap me-2"></i>SchoolShop</h5>
            <p class="mb-0 small">Votre boutique de fournitures scolaires en ligne</p>
          </div>
          <div class="col-md-4 mb-3 mb-md-0 text-center">
            <h6>Nous contacter</h6>
            <p class="mb-0 small">
              <i class="fas fa-phone me-2"></i>+216 71 234 567<br>
              <i class="fas fa-envelope me-2"></i>contact&#64;schoolshop.tn
            </p>
          </div>
          <div class="col-md-4 text-md-end">
            <h6>Suivez-nous</h6>
            <div class="social-links">
              <a href="#" class="text-light me-3"><i class="fab fa-facebook fa-lg"></i></a>
              <a href="#" class="text-light me-3"><i class="fab fa-instagram fa-lg"></i></a>
              <a href="#" class="text-light"><i class="fab fa-twitter fa-lg"></i></a>
            </div>
            <p class="mb-0 small mt-2">© 2025 SchoolShop</p>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      backdrop-filter: blur(10px);
    }

    .admin-nav {
      background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%) !important;
    }
    
    .navbar-brand {
      font-size: 1.5rem;
      transition: transform 0.3s ease;
    }
    
    .navbar-brand:hover {
      transform: scale(1.05);
    }
    
    .nav-link {
      border-radius: 25px;
      transition: all 0.3s ease;
      font-weight: 500;
    }
    
    .nav-link:hover {
      background-color: rgba(255,255,255,0.1);
      transform: translateY(-2px);
    }
    
    .nav-link.active {
      background-color: rgba(255,255,255,0.2);
      font-weight: 600;
    }

    .cart-link {
      position: relative;
    }

    .cart-badge {
      position: absolute;
      top: 0;
      right: 5px;
      background: #ff4757;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 0.7rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); }
    }

    .admin-link {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.3);
    }
    
    .main-content {
      min-height: calc(100vh - 200px);
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    }
    
    .footer-section {
      background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%) !important;
    }

    .social-links a {
      transition: transform 0.3s ease;
    }

    .social-links a:hover {
      transform: scale(1.2);
    }
    
    @media (max-width: 768px) {
      .navbar-nav {
        padding-top: 1rem;
      }
      
      .nav-link {
        margin-bottom: 0.5rem;
        text-align: center;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'SchoolShop';
  cartItemCount = 0;
  isAdminRoute = false;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart.totalItems;
    });

    this.router.events.subscribe(() => {
      this.isAdminRoute = this.router.url.startsWith('/admin');
    });
  }
}
  
