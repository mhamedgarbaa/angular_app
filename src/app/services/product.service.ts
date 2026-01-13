import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { Product } from '../models/product.model';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(
    private http: HttpClient,
    private notificationService: NotificationService
  ) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de charger les produits');
        return throwError(() => error);
      })
    );
  }

  getProduct(id: string | number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        this.notificationService.error('Erreur', 'Produit introuvable');
        return throwError(() => error);
      })
    );
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product).pipe(
      tap(() => {
        this.notificationService.success('Succès', 'Produit créé avec succès !');
      }),
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de créer le produit');
        return throwError(() => error);
      })
    );
  }

  updateProduct(id: string | number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product).pipe(
      tap(() => {
        this.notificationService.success('Succès', 'Produit mis à jour avec succès !');
      }),
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de mettre à jour le produit');
        return throwError(() => error);
      })
    );
  }

  deleteProduct(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.notificationService.success('Succès', 'Produit supprimé avec succès !');
      }),
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de supprimer le produit');
        return throwError(() => error);
      })
    );
  }
}