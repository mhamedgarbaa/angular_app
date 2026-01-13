import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart } from '../models/cart.model';
import { Product } from '../models/product.model';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:3000/products';
  private cart: Cart = {
    items: [],
    totalItems: 0,
    totalPrice: 0
  };

  private cartSubject = new BehaviorSubject<Cart>(this.cart);
  cart$ = this.cartSubject.asObservable();

  constructor(
    private notificationService: NotificationService,
    private http: HttpClient
  ) {
    // Load cart from localStorage
    this.loadCart();
  }

  private loadCart(): void {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        // Validate cart structure
        if (parsed && Array.isArray(parsed.items)) {
          this.cart = {
            items: parsed.items || [],
            totalItems: parsed.totalItems || 0,
            totalPrice: parsed.totalPrice || 0
          };
        }
        this.cartSubject.next(this.cart);
      }
    } catch (e) {
      console.error('Error loading cart from localStorage:', e);
      // Reset cart if corrupted
      localStorage.removeItem('cart');
    }
  }

  private saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.cartSubject.next(this.cart);
  }

  private calculateTotals(): void {
    this.cart.totalItems = this.cart.items.reduce((sum, item) => sum + item.quantity, 0);
    this.cart.totalPrice = this.cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  addToCart(product: Product, quantity: number = 1): void {
    // Ensure cart.items exists
    if (!this.cart.items) {
      this.cart.items = [];
    }

    // Check if enough stock
    if (product.stock < quantity) {
      this.notificationService.error('Stock insuffisant', `Seulement ${product.stock} unité(s) disponible(s)`);
      return;
    }

    // Use string comparison for IDs to ensure compatibility
    const productIdStr = String(product.id);
    const existingItem = this.cart.items.find(item => String(item.product.id) === productIdStr);

    if (existingItem) {
      existingItem.quantity += quantity;
      this.notificationService.success('Panier', `Quantité mise à jour pour ${product.name}`);
    } else {
      // Add new item - store a copy of the product
      this.cart.items.push({ product: { ...product }, quantity });
      this.notificationService.success('Panier', `${product.name} ajouté au panier`);
    }

    // Update stock in database
    if (product.id) {
      this.updateProductStock(product.id, product.stock - quantity);
    }

    this.calculateTotals();
    this.saveCart();
  }

  removeFromCart(productId: string | number): void {
    const productIdStr = String(productId);
    const index = this.cart.items.findIndex(item => String(item.product.id) === productIdStr);
    if (index > -1) {
      const productName = this.cart.items[index].product.name;
      this.cart.items.splice(index, 1);
      this.calculateTotals();
      this.saveCart();
      this.notificationService.info('Panier', `${productName} retiré du panier`);
    }
  }

  updateQuantity(productId: string | number, quantity: number): void {
    const productIdStr = String(productId);
    const item = this.cart.items.find(item => String(item.product.id) === productIdStr);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.calculateTotals();
        this.saveCart();
      }
    }
  }

  clearCart(): void {
    this.cart = {
      items: [],
      totalItems: 0,
      totalPrice: 0
    };
    this.saveCart();
    this.notificationService.info('Panier', 'Panier vidé');
  }

  getCart(): Cart {
    return this.cart;
  }

  getItemCount(): number {
    return this.cart.totalItems;
  }

  private updateProductStock(productId: string | number, newStock: number): void {
    this.http.patch(`${this.apiUrl}/${productId}`, { stock: newStock }).subscribe({
      next: () => console.log('Stock mis à jour avec succès'),
      error: (err) => console.error('Erreur lors de la mise à jour du stock:', err)
    });
  }
}
