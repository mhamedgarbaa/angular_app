import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-md-10">
          <div class="card shadow-lg border-0">
            <div class="card-header bg-primary text-white">
              <h3 class="mb-0 d-flex align-items-center">
                <i class="fas fa-{{ isEditMode ? 'edit' : 'plus-circle' }} me-3"></i> 
                {{ isEditMode ? 'Modifier le Produit' : 'Nouveau Produit' }}
              </h3>
            </div>
          <div class="card-body">
            <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
              <div class="row">
                <div class="col-md-6">
                  <div class="mb-4">
                    <label for="name" class="form-label fw-semibold">
                      <i class="fas fa-tag text-primary me-2"></i>Nom du produit *
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-lg" 
                      id="name" 
                      placeholder="Ex: iPhone 15 Pro"
                      formControlName="name"
                      [class.is-invalid]="productForm.get('name')?.invalid && productForm.get('name')?.touched">
                    <div class="invalid-feedback" *ngIf="productForm.get('name')?.invalid && productForm.get('name')?.touched">
                      <i class="fas fa-exclamation-triangle me-1"></i>Le nom est requis (minimum 2 caractères)
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-4">
                    <label for="category" class="form-label fw-semibold">
                      <i class="fas fa-folder text-success me-2"></i>Catégorie *
                    </label>
                    <input 
                      type="text" 
                      class="form-control form-control-lg" 
                      id="category" 
                      placeholder="Ex: Électronique, Vêtements..."
                      formControlName="category"
                      [class.is-invalid]="productForm.get('category')?.invalid && productForm.get('category')?.touched">
                    <div class="invalid-feedback" *ngIf="productForm.get('category')?.invalid && productForm.get('category')?.touched">
                      <i class="fas fa-exclamation-triangle me-1"></i>La catégorie est requise
                    </div>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <label for="description" class="form-label fw-semibold">
                  <i class="fas fa-align-left text-info me-2"></i>Description *
                </label>
                <textarea 
                  class="form-control form-control-lg" 
                  id="description" 
                  rows="4" 
                  placeholder="Décrivez votre produit en détail..."
                  formControlName="description"
                  [class.is-invalid]="productForm.get('description')?.invalid && productForm.get('description')?.touched"></textarea>
                <div class="invalid-feedback" *ngIf="productForm.get('description')?.invalid && productForm.get('description')?.touched">
                  <i class="fas fa-exclamation-triangle me-1"></i>La description est requise (minimum 10 caractères)
                </div>
              </div>

              <div class="row">
                <div class="col-md-6">
                  <div class="mb-4">
                    <label for="price" class="form-label fw-semibold">
                      <i class="fas fa-euro-sign text-warning me-2"></i>Prix (€) *
                    </label>
                    <div class="input-group input-group-lg">
                      <span class="input-group-text bg-warning text-dark">
                        <i class="fas fa-euro-sign"></i>
                      </span>
                      <input 
                        type="number" 
                        class="form-control" 
                        id="price" 
                        placeholder="0.00"
                        formControlName="price" 
                        step="0.01" 
                        min="0"
                        [class.is-invalid]="productForm.get('price')?.invalid && productForm.get('price')?.touched">
                    </div>
                    <div class="invalid-feedback" *ngIf="productForm.get('price')?.invalid && productForm.get('price')?.touched">
                      <i class="fas fa-exclamation-triangle me-1"></i>Le prix doit être supérieur à 0
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-4">
                    <label for="stock" class="form-label fw-semibold">
                      <i class="fas fa-boxes text-danger me-2"></i>Stock *
                    </label>
                    <div class="input-group input-group-lg">
                      <span class="input-group-text bg-danger text-white">
                        <i class="fas fa-boxes"></i>
                      </span>
                      <input 
                        type="number" 
                        class="form-control" 
                        id="stock" 
                        placeholder="0"
                        formControlName="stock" 
                        min="0"
                        [class.is-invalid]="productForm.get('stock')?.invalid && productForm.get('stock')?.touched">
                    </div>
                    <div class="invalid-feedback" *ngIf="productForm.get('stock')?.invalid && productForm.get('stock')?.touched">
                      <i class="fas fa-exclamation-triangle me-1"></i>Le stock doit être >= 0
                    </div>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <label for="image" class="form-label fw-semibold">
                  <i class="fas fa-image text-purple me-2"></i>URL de l'image
                </label>
                <div class="input-group input-group-lg">
                  <span class="input-group-text bg-light">
                    <i class="fas fa-link"></i>
                  </span>
                  <input 
                    type="url" 
                    class="form-control" 
                    id="image" 
                    placeholder="https://exemple.com/image.jpg"
                    formControlName="image"
                    [class.is-invalid]="productForm.get('image')?.invalid && productForm.get('image')?.touched">
                </div>
                <div class="form-text text-muted">
                  <i class="fas fa-info-circle me-1"></i>Lien vers une image pour votre produit (optionnel)
                </div>
                <div class="invalid-feedback" *ngIf="productForm.get('image')?.invalid && productForm.get('image')?.touched">
                  <i class="fas fa-exclamation-triangle me-1"></i>Veuillez entrer une URL valide
                </div>
              </div>

              <div class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                <button type="button" class="btn btn-outline-secondary btn-lg" routerLink="/products">
                  <i class="fas fa-arrow-left me-2"></i>Retour à la liste
                </button>
                <button 
                  type="submit" 
                  class="btn btn-primary btn-lg px-4" 
                  [disabled]="productForm.invalid || isSubmitting">
                  <i class="fas fa-{{ isSubmitting ? 'spinner fa-spin' : (isEditMode ? 'save' : 'plus') }} me-2"></i>
                  {{ isSubmitting ? 'Enregistrement...' : (isEditMode ? 'Mettre à jour' : 'Créer le produit') }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border-radius: 15px;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    }
    
    .card-header {
      border-radius: 15px 15px 0 0 !important;
      background: linear-gradient(135deg, #007bff 0%, #0056b3 100%) !important;
    }
    
    .form-control {
      border-radius: 10px;
      border: 2px solid #e9ecef;
      transition: all 0.3s ease;
    }
    
    .form-control:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
      transform: translateY(-2px);
    }
    
    .form-label {
      font-weight: 600;
      color: #495057;
      margin-bottom: 0.75rem;
    }
    
    .btn {
      border-radius: 25px;
      font-weight: 600;
      padding: 12px 30px;
      transition: all 0.3s ease;
    }
    
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      transform: none;
    }
    
    .invalid-feedback {
      font-weight: 500;
    }
    
    .container-fluid {
      padding: 2rem 1rem;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      min-height: calc(100vh - 200px);
    }
  `]
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode = false;
  productId?: string | number;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]],
      image: ['https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=300&h=200&fit=crop&crop=center', Validators.pattern(/^https?:\/\/.+/)]
    });
  }

  ngOnInit(): void {
    // Vérifier si on est en mode édition
    const id = this.route.snapshot.params['id'];
    const currentUrl = this.router.url;
    
    if (id && currentUrl.includes('/edit/')) {
      this.isEditMode = true;
      this.productId = id;
      this.loadProduct(id);
    }
    // Sinon on est en mode création (add)
  }

  loadProduct(id: string | number): void {
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.productForm.patchValue(product);
      },
      error: (error) => {
        console.error('Erreur lors du chargement du produit:', error);
        this.router.navigate(['/admin/products']);
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isSubmitting = true;
      const product: Product = this.productForm.value;

      const operation = this.isEditMode 
        ? this.productService.updateProduct(this.productId!, product)
        : this.productService.createProduct(product);

      operation.subscribe({
        next: () => {
          console.log('Produit sauvegardé avec succès');
          this.router.navigate(['/admin/products']);
        },
        error: (error) => {
          console.error('Erreur lors de la sauvegarde:', error);
          this.isSubmitting = false;
        }
      });
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.get(key)?.markAsTouched();
      });
    }
  }
}