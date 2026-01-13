# 📚 Documentation Complète - Application SchoolShop

## Table des Matières

1. [Introduction](#1-introduction)
2. [Concepts de Base](#2-concepts-de-base)
3. [Architecture du Projet](#3-architecture-du-projet)
4. [Installation et Configuration](#4-installation-et-configuration)
5. [Le Backend - JSON Server](#5-le-backend---json-server)
6. [Le Frontend - Angular](#6-le-frontend---angular)
7. [Les Composants](#7-les-composants)
8. [Les Services](#8-les-services)
9. [Le Routage](#9-le-routage)
10. [Les Modèles de Données](#10-les-modèles-de-données)
11. [Fonctionnalités Détaillées](#11-fonctionnalités-détaillées)
12. [Guide d'Utilisation](#12-guide-dutilisation)
13. [Dépannage](#13-dépannage)

---

## 1. Introduction

### Qu'est-ce que SchoolShop ?

SchoolShop est une **application web e-commerce** dédiée à la vente de fournitures scolaires. Elle permet :

- **Aux utilisateurs (clients)** : de parcourir les produits, les ajouter au panier et passer commande
- **Aux administrateurs** : de gérer l'inventaire (ajouter, modifier, supprimer des produits)

### Technologies Utilisées

| Technologie | Rôle | Description |
|-------------|------|-------------|
| **Angular 18** | Frontend | Framework JavaScript pour créer l'interface utilisateur |
| **TypeScript** | Langage | Langage de programmation typé (basé sur JavaScript) |
| **JSON Server** | Backend | Simule une API REST avec un fichier JSON |
| **Bootstrap 5** | CSS | Framework pour le design responsive |
| **Font Awesome** | Icônes | Bibliothèque d'icônes |
| **RxJS** | Réactivité | Bibliothèque pour la programmation réactive |

---

## 2. Concepts de Base

### 2.1 Qu'est-ce qu'une Application Web ?

Une application web fonctionne dans un navigateur (Chrome, Firefox, etc.) et se compose de deux parties :

```
┌─────────────────────────────────────────────────────────────┐
│                        NAVIGATEUR                            │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                    FRONTEND                          │    │
│  │         (Ce que l'utilisateur voit)                  │    │
│  │              Angular + HTML + CSS                    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP (requêtes/réponses)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        SERVEUR                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                    BACKEND                           │    │
│  │         (Gère les données)                           │    │
│  │              JSON Server + db.json                   │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Qu'est-ce que le Frontend ?

Le **Frontend** est la partie visible de l'application :
- L'interface utilisateur (boutons, formulaires, images)
- Les interactions (clics, saisie de texte)
- L'affichage des données

**Dans notre projet** : Angular gère tout le frontend.

### 2.3 Qu'est-ce que le Backend ?

Le **Backend** est la partie invisible qui :
- Stocke les données (produits, utilisateurs)
- Répond aux demandes du frontend
- Gère la logique métier

**Dans notre projet** : JSON Server simule un backend simple.

### 2.4 Qu'est-ce qu'une API REST ?

Une **API** (Application Programming Interface) permet à deux programmes de communiquer.

**REST** est un style d'architecture qui utilise les méthodes HTTP :

| Méthode | Action | Exemple |
|---------|--------|---------|
| `GET` | Lire des données | Récupérer la liste des produits |
| `POST` | Créer des données | Ajouter un nouveau produit |
| `PUT` | Modifier des données | Mettre à jour un produit |
| `DELETE` | Supprimer des données | Supprimer un produit |
| `PATCH` | Modifier partiellement | Mettre à jour le stock seulement |

### 2.5 Qu'est-ce qu'une Base de Données ?

Une **base de données** stocke les informations de manière organisée.

Dans notre projet, nous utilisons un fichier JSON (`db.json`) comme base de données simple :

```json
{
  "products": [
    { "id": "1", "name": "Cahier", "price": 2.99, ... },
    { "id": "2", "name": "Stylo", "price": 1.50, ... }
  ],
  "users": [
    { "id": "1", "name": "Ahmed", ... }
  ]
}
```

---

## 3. Architecture du Projet

### 3.1 Structure des Dossiers

```
tp4/
├── 📁 src/                          # Code source de l'application
│   ├── 📁 app/                      # Application Angular
│   │   ├── 📁 components/           # Composants visuels
│   │   │   ├── 📁 cart/             # Page panier
│   │   │   ├── 📁 checkout/         # Page de paiement
│   │   │   ├── 📁 notifications/    # Alertes toast
│   │   │   ├── 📁 product-detail/   # Détail d'un produit
│   │   │   ├── 📁 product-form/     # Formulaire ajout/modif
│   │   │   ├── 📁 product-list/     # Liste admin des produits
│   │   │   └── 📁 shop/             # Boutique utilisateur
│   │   ├── 📁 models/               # Définitions des types de données
│   │   │   ├── cart.model.ts        # Structure du panier
│   │   │   ├── product.model.ts     # Structure d'un produit
│   │   │   └── user.model.ts        # Structure d'un utilisateur
│   │   ├── 📁 services/             # Logique métier et API
│   │   │   ├── cart.service.ts      # Gestion du panier
│   │   │   ├── notification.service.ts  # Gestion des alertes
│   │   │   ├── product.service.ts   # Communication avec l'API
│   │   │   └── user.service.ts      # Gestion des utilisateurs
│   │   ├── app.component.ts         # Composant racine (navbar + footer)
│   │   └── app.routes.ts            # Configuration des URLs
│   ├── 📄 index.html                # Page HTML principale
│   ├── 📄 main.ts                   # Point d'entrée de l'application
│   └── 📄 styles.css                # Styles CSS globaux
├── 📄 db.json                       # Base de données JSON
├── 📄 package.json                  # Dépendances du projet
├── 📄 angular.json                  # Configuration Angular
└── 📄 tsconfig.json                 # Configuration TypeScript
```

### 3.2 Flux de Données

```
┌──────────────┐    Affiche    ┌──────────────┐
│  Composant   │◄──────────────│   Template   │
│  (Logique)   │               │   (HTML)     │
└──────────────┘               └──────────────┘
       │                              ▲
       │ Appelle                      │ Données
       ▼                              │
┌──────────────┐    Récupère   ┌──────────────┐
│   Service    │◄──────────────│     API      │
│  (Métier)    │───────────────│  (Backend)   │
└──────────────┘    HTTP       └──────────────┘
```

---

## 4. Installation et Configuration

### 4.1 Prérequis

Avant de commencer, installez :

1. **Node.js** (version 18 ou supérieure)
   - Télécharger : https://nodejs.org/
   - Vérifier l'installation : `node --version`

2. **npm** (installé automatiquement avec Node.js)
   - Vérifier : `npm --version`

3. **Angular CLI** (outil en ligne de commande pour Angular)
   ```bash
   npm install -g @angular/cli
   ```
   - Vérifier : `ng version`

### 4.2 Installation du Projet

1. **Ouvrir un terminal** dans le dossier du projet

2. **Installer les dépendances** :
   ```bash
   npm install
   ```
   Cette commande lit le fichier `package.json` et télécharge toutes les bibliothèques nécessaires dans le dossier `node_modules/`.

### 4.3 Démarrage de l'Application

```bash
npm start
```

Cette commande :
1. Lance **Angular** sur `http://localhost:4200` (Frontend)
2. Lance **JSON Server** sur `http://localhost:3000` (Backend)

Ouvrez votre navigateur et allez sur : **http://localhost:4200**

---

## 5. Le Backend - JSON Server

### 5.1 Qu'est-ce que JSON Server ?

JSON Server est un outil qui transforme un fichier JSON en une API REST complète en moins de 30 secondes. C'est parfait pour le prototypage et l'apprentissage.

### 5.2 Le Fichier db.json

C'est notre "base de données". Voici sa structure :

```json
{
  "products": [
    {
      "id": "2",
      "name": "Stylo Bic Cristal (lot de 10)",
      "price": 3.5,
      "description": "Pack de 10 stylos bille classiques, encre bleue",
      "category": "Stylos",
      "stock": 197,
      "image": "https://images.unsplash.com/..."
    }
  ],
  "users": [
    {
      "id": "1",
      "firstName": "Ahmed",
      "lastName": "Ben Ali",
      "email": "ahmed.benali@email.com",
      "role": "Étudiant"
    }
  ]
}
```

### 5.3 Les Endpoints (Points d'Accès) API

JSON Server crée automatiquement ces URLs :

| URL | Méthode | Description |
|-----|---------|-------------|
| `GET /products` | GET | Liste tous les produits |
| `GET /products/1` | GET | Récupère le produit avec id=1 |
| `POST /products` | POST | Crée un nouveau produit |
| `PUT /products/1` | PUT | Remplace le produit avec id=1 |
| `PATCH /products/1` | PATCH | Modifie partiellement le produit |
| `DELETE /products/1` | DELETE | Supprime le produit avec id=1 |

### 5.4 Tester l'API

Ouvrez un navigateur et allez sur :
- `http://localhost:3000/products` → Voir tous les produits
- `http://localhost:3000/products/2` → Voir le produit n°2

---

## 6. Le Frontend - Angular

### 6.1 Qu'est-ce qu'Angular ?

Angular est un **framework** (boîte à outils) créé par Google pour construire des applications web. Il utilise :

- **TypeScript** : JavaScript avec des types (plus sûr)
- **Composants** : Blocs réutilisables pour l'interface
- **Services** : Logique partagée entre composants
- **Modules** : Organisation du code

### 6.2 Concepts Clés d'Angular

#### 6.2.1 Les Composants

Un **composant** est une brique de l'interface. Il contient :
- Un fichier **TypeScript** (`.ts`) : la logique
- Un **template** : le HTML (dans le fichier `.ts` ou séparé)
- Des **styles** : le CSS (dans le fichier `.ts` ou séparé)

Exemple simplifié :
```typescript
@Component({
  selector: 'app-produit',           // Nom de la balise HTML
  template: `
    <div class="produit">
      <h2>{{ nom }}</h2>             <!-- Interpolation -->
      <p>Prix: {{ prix }} €</p>
      <button (click)="acheter()">   <!-- Événement -->
        Acheter
      </button>
    </div>
  `
})
export class ProduitComponent {
  nom = 'Cahier';
  prix = 2.99;
  
  acheter() {
    console.log('Produit acheté !');
  }
}
```

#### 6.2.2 Le Data Binding (Liaison de Données)

Angular propose plusieurs façons de lier les données :

| Type | Syntaxe | Direction | Exemple |
|------|---------|-----------|---------|
| Interpolation | `{{ }}` | Composant → Vue | `<p>{{ nom }}</p>` |
| Property Binding | `[ ]` | Composant → Vue | `<img [src]="imageUrl">` |
| Event Binding | `( )` | Vue → Composant | `<button (click)="save()">` |
| Two-way Binding | `[( )]` | Les deux | `<input [(ngModel)]="nom">` |

#### 6.2.3 Les Directives

Les **directives** modifient le comportement des éléments HTML :

| Directive | Rôle | Exemple |
|-----------|------|---------|
| `*ngIf` | Afficher conditionnellement | `<div *ngIf="estConnecte">Bienvenue</div>` |
| `*ngFor` | Boucle sur une liste | `<li *ngFor="let p of produits">{{p.nom}}</li>` |
| `[ngClass]` | Classes CSS dynamiques | `<div [ngClass]="{'actif': estActif}">` |
| `[ngStyle]` | Styles dynamiques | `<div [ngStyle]="{'color': couleur}">` |

### 6.3 Le Fichier main.ts

C'est le **point d'entrée** de l'application :

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

// Démarrage de l'application
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),      // Active le routage
    provideHttpClient()         // Active les requêtes HTTP
  ]
});
```

---

## 7. Les Composants

### 7.1 AppComponent (Composant Racine)

**Fichier** : `src/app/app.component.ts`

**Rôle** : 
- Affiche la barre de navigation
- Contient le `<router-outlet>` où s'affichent les autres composants
- Affiche le footer

**Fonctionnalités** :
- Navigation différente pour utilisateurs et administrateurs
- Badge du panier avec le nombre d'articles
- Détection automatique si on est en mode admin

```typescript
// Extrait du code
export class AppComponent implements OnInit {
  cartItemCount = 0;        // Nombre d'articles dans le panier
  isAdminRoute = false;     // Sommes-nous sur une page admin ?

  ngOnInit(): void {
    // S'abonner aux changements du panier
    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart.totalItems;
    });
    
    // Détecter les changements de route
    this.router.events.subscribe(() => {
      this.isAdminRoute = this.router.url.startsWith('/admin');
    });
  }
}
```

### 7.2 ShopComponent (Boutique)

**Fichier** : `src/app/components/shop/shop.component.ts`

**URL** : `/shop`

**Rôle** : Page principale de la boutique pour les clients

**Fonctionnalités** :
- Bannière d'accueil
- Barre de recherche
- Filtre par catégorie
- Tri par nom ou prix
- Grille de produits avec boutons "Ajouter au panier"

```typescript
export class ShopComponent implements OnInit {
  products: Product[] = [];           // Tous les produits
  filteredProducts: Product[] = [];   // Produits filtrés
  categories: string[] = [];          // Liste des catégories
  searchTerm = '';                    // Terme de recherche
  selectedCategory = '';              // Catégorie sélectionnée
  sortBy = 'name';                    // Critère de tri

  // Filtrer les produits selon recherche et catégorie
  filterProducts(): void {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase()
        .includes(this.searchTerm.toLowerCase());
      const matchesCategory = !this.selectedCategory || 
        product.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }

  // Ajouter un produit au panier
  addToCart(product: Product): void {
    if (product.stock <= 0) return;
    this.cartService.addToCart(product);
    product.stock--;  // Mise à jour visuelle immédiate
  }
}
```

### 7.3 CartComponent (Panier)

**Fichier** : `src/app/components/cart/cart.component.ts`

**URL** : `/shop/cart`

**Rôle** : Afficher et gérer le panier d'achats

**Fonctionnalités** :
- Liste des articles avec images
- Modifier les quantités (+/-)
- Supprimer des articles
- Voir le total
- Bouton pour passer la commande

### 7.4 CheckoutComponent (Paiement)

**Fichier** : `src/app/components/checkout/checkout.component.ts`

**URL** : `/shop/checkout`

**Rôle** : Finaliser la commande

**Fonctionnalités** :
- Formulaire d'informations personnelles
- Formulaire d'adresse de livraison
- Choix du mode de paiement
- Récapitulatif de la commande
- Confirmation avec modal de succès

### 7.5 ProductListComponent (Admin - Liste)

**Fichier** : `src/app/components/product-list/product-list.component.ts`

**URL** : `/admin/products`

**Rôle** : Interface d'administration des produits

**Fonctionnalités** :
- Statistiques (total produits, en stock, stock faible)
- Recherche et filtrage
- Pagination
- Actions : voir détails, modifier, supprimer

### 7.6 ProductFormComponent (Admin - Formulaire)

**Fichier** : `src/app/components/product-form/product-form.component.ts`

**URLs** : 
- `/admin/products/add` (création)
- `/admin/products/edit/:id` (modification)

**Rôle** : Ajouter ou modifier un produit

**Fonctionnalités** :
- Formulaire avec validation
- Champs : nom, catégorie, description, prix, stock, image
- Messages d'erreur en temps réel
- Prévisualisation de l'image

### 7.7 ProductDetailComponent (Détail Produit)

**Fichier** : `src/app/components/product-detail/product-detail.component.ts`

**URLs** : 
- `/shop/product/:id` (vue client)
- `/admin/products/:id` (vue admin)

**Rôle** : Afficher les détails d'un produit

**Fonctionnalités** :
- Image grande taille
- Informations complètes
- Sélecteur de quantité (vue client)
- Bouton "Ajouter au panier" (vue client)
- Boutons "Modifier" et "Supprimer" (vue admin)

### 7.8 NotificationsComponent (Alertes)

**Fichier** : `src/app/components/notifications/notifications.component.ts`

**Rôle** : Afficher des messages toast (notifications temporaires)

**Types de notifications** :
- ✅ **Success** (vert) : Action réussie
- ❌ **Error** (rouge) : Erreur
- ℹ️ **Info** (bleu) : Information
- ⚠️ **Warning** (jaune) : Avertissement

---

## 8. Les Services

### 8.1 Qu'est-ce qu'un Service ?

Un **service** est une classe qui contient de la logique réutilisable. Il est partagé entre plusieurs composants.

Avantages :
- Code centralisé et réutilisable
- Séparation des responsabilités
- Facilite les tests

### 8.2 ProductService

**Fichier** : `src/app/services/product.service.ts`

**Rôle** : Communiquer avec l'API pour les produits

```typescript
@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) { }

  // Récupérer tous les produits
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  // Récupérer un produit par son ID
  getProduct(id: string | number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Créer un nouveau produit
  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  // Mettre à jour un produit
  updateProduct(id: string | number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  // Supprimer un produit
  deleteProduct(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
```

### 8.3 CartService

**Fichier** : `src/app/services/cart.service.ts`

**Rôle** : Gérer le panier d'achats

**Caractéristiques** :
- Stockage dans **localStorage** (persiste après fermeture du navigateur)
- Utilise **BehaviorSubject** pour notifier les changements en temps réel

```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: Cart = { items: [], totalItems: 0, totalPrice: 0 };
  
  // Observable pour s'abonner aux changements
  private cartSubject = new BehaviorSubject<Cart>(this.cart);
  cart$ = this.cartSubject.asObservable();

  // Ajouter au panier
  addToCart(product: Product, quantity: number = 1): void {
    // Vérifier le stock
    if (product.stock < quantity) {
      this.notificationService.error('Stock insuffisant', '...');
      return;
    }
    
    // Vérifier si le produit existe déjà
    const existingItem = this.cart.items.find(
      item => String(item.product.id) === String(product.id)
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.items.push({ product: { ...product }, quantity });
    }

    // Mettre à jour les totaux et sauvegarder
    this.calculateTotals();
    this.saveCart();
  }

  // Sauvegarder dans localStorage
  private saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.cartSubject.next(this.cart);  // Notifier les abonnés
  }
}
```

### 8.4 NotificationService

**Fichier** : `src/app/services/notification.service.ts`

**Rôle** : Gérer les notifications toast

```typescript
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notifications$ = new BehaviorSubject<Notification[]>([]);

  // Afficher une notification de succès
  success(title: string, message: string) {
    this.showNotification({ type: 'success', title, message });
  }

  // Afficher une notification d'erreur
  error(title: string, message: string) {
    this.showNotification({ type: 'error', title, message });
  }

  // Afficher une notification
  private showNotification(notification: Notification) {
    // Ajouter à la liste
    // Auto-supprimer après 5 secondes
  }
}
```

---

## 9. Le Routage

### 9.1 Qu'est-ce que le Routage ?

Le **routage** permet de naviguer entre différentes "pages" sans recharger toute l'application. C'est ce qui fait d'Angular une **SPA** (Single Page Application).

### 9.2 Configuration des Routes

**Fichier** : `src/app/app.routes.ts`

```typescript
export const routes: Routes = [
  // Redirection par défaut vers la boutique
  { path: '', redirectTo: '/shop', pathMatch: 'full' },
  
  // === ROUTES UTILISATEUR (BOUTIQUE) ===
  { 
    path: 'shop', 
    loadComponent: () => import('./components/shop/shop.component')
      .then(m => m.ShopComponent)
  },
  { 
    path: 'shop/product/:id',   // :id = paramètre dynamique
    loadComponent: () => import('./components/product-detail/product-detail.component')
      .then(m => m.ProductDetailComponent)
  },
  { 
    path: 'shop/cart', 
    loadComponent: () => import('./components/cart/cart.component')
      .then(m => m.CartComponent)
  },
  { 
    path: 'shop/checkout', 
    loadComponent: () => import('./components/checkout/checkout.component')
      .then(m => m.CheckoutComponent)
  },

  // === ROUTES ADMINISTRATEUR ===
  { 
    path: 'admin', 
    redirectTo: '/admin/products', 
    pathMatch: 'full' 
  },
  { 
    path: 'admin/products', 
    loadComponent: () => import('./components/product-list/product-list.component')
      .then(m => m.ProductListComponent)
  },
  { 
    path: 'admin/products/add', 
    loadComponent: () => import('./components/product-form/product-form.component')
      .then(m => m.ProductFormComponent)
  },
  { 
    path: 'admin/products/edit/:id', 
    loadComponent: () => import('./components/product-form/product-form.component')
      .then(m => m.ProductFormComponent)
  },
  
  // Route par défaut (404)
  { path: '**', redirectTo: '/shop' }
];
```

### 9.3 Navigation dans les Templates

```html
<!-- Lien simple -->
<a routerLink="/shop">Boutique</a>

<!-- Lien avec paramètre -->
<a [routerLink]="['/shop/product', product.id]">Voir détails</a>

<!-- Lien actif (classe CSS ajoutée si route active) -->
<a routerLink="/shop" routerLinkActive="active">Boutique</a>
```

### 9.4 Navigation Programmatique

```typescript
// Dans un composant
constructor(private router: Router) { }

// Naviguer vers une page
this.router.navigate(['/shop']);

// Naviguer avec paramètres
this.router.navigate(['/admin/products/edit', productId]);

// Récupérer un paramètre de route
constructor(private route: ActivatedRoute) { }
const id = this.route.snapshot.params['id'];
```

---

## 10. Les Modèles de Données

### 10.1 Product (Produit)

**Fichier** : `src/app/models/product.model.ts`

```typescript
export interface Product {
  id?: string | number;    // Identifiant unique
  name: string;            // Nom du produit
  price: number;           // Prix en euros
  description: string;     // Description détaillée
  category: string;        // Catégorie (Stylos, Cahiers, etc.)
  stock: number;           // Quantité en stock
  image: string;           // URL de l'image
}
```

### 10.2 Cart (Panier)

**Fichier** : `src/app/models/cart.model.ts`

```typescript
// Un article dans le panier
export interface CartItem {
  product: Product;        // Le produit
  quantity: number;        // Quantité commandée
}

// Le panier complet
export interface Cart {
  items: CartItem[];       // Liste des articles
  totalItems: number;      // Nombre total d'articles
  totalPrice: number;      // Prix total
}

// Une commande
export interface Order {
  id?: string | number;
  items: CartItem[];
  totalPrice: number;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  status: string;
  createdAt: Date;
}
```

### 10.3 User (Utilisateur)

**Fichier** : `src/app/models/user.model.ts`

```typescript
export interface User {
  id?: string | number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;            // Étudiant, Professeur, Admin
  phone?: string;
  avatar?: string;
  createdAt?: string;
}
```

---

## 11. Fonctionnalités Détaillées

### 11.1 Gestion du Panier

#### Comment ça marche ?

1. **Ajout au panier** :
   - L'utilisateur clique sur "Ajouter au panier"
   - Le `CartService` vérifie le stock disponible
   - Si OK, le produit est ajouté (ou quantité incrémentée)
   - Le stock est décrémenté dans la base de données
   - Le panier est sauvegardé dans `localStorage`
   - Une notification de succès apparaît

2. **Persistance** :
   - Le panier est stocké dans `localStorage`
   - Il persiste même si on ferme le navigateur
   - Au démarrage, le panier est rechargé

3. **Mise à jour en temps réel** :
   - Utilisation de `BehaviorSubject` (RxJS)
   - Tous les composants abonnés sont notifiés
   - Le badge du panier se met à jour instantanément

### 11.2 Formulaires Réactifs

Angular propose deux types de formulaires. Nous utilisons les **formulaires réactifs** :

```typescript
// Définition du formulaire
this.productForm = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(2)]],
  price: [0, [Validators.required, Validators.min(0.01)]],
  description: ['', [Validators.required, Validators.minLength(10)]],
  category: ['', Validators.required],
  stock: [0, [Validators.required, Validators.min(0)]],
  image: ['', Validators.pattern(/^https?:\/\/.+/)]
});

// Validation
if (this.productForm.valid) {
  // Le formulaire est valide, on peut soumettre
}

// Récupérer les valeurs
const product = this.productForm.value;
```

### 11.3 Appels HTTP

Angular utilise `HttpClient` pour les requêtes HTTP :

```typescript
// Injection du HttpClient
constructor(private http: HttpClient) { }

// GET - Récupérer des données
this.http.get<Product[]>('http://localhost:3000/products')
  .subscribe(products => {
    console.log(products);
  });

// POST - Créer des données
this.http.post<Product>('http://localhost:3000/products', newProduct)
  .subscribe(created => {
    console.log('Produit créé:', created);
  });

// Avec gestion des erreurs
this.http.get<Product[]>(url).pipe(
  catchError(error => {
    console.error('Erreur:', error);
    return throwError(() => error);
  })
).subscribe(data => { ... });
```

---

## 12. Guide d'Utilisation

### 12.1 En tant qu'Utilisateur (Client)

1. **Accéder à la boutique** : http://localhost:4200/shop

2. **Parcourir les produits** :
   - Faire défiler la page
   - Utiliser la barre de recherche
   - Filtrer par catégorie
   - Trier par nom ou prix

3. **Ajouter au panier** :
   - Cliquer sur "Ajouter" sur un produit
   - Ou cliquer sur l'icône œil pour voir les détails
   - Choisir la quantité et cliquer "Ajouter au panier"

4. **Voir le panier** :
   - Cliquer sur l'icône panier dans la navbar
   - Modifier les quantités avec +/-
   - Supprimer des articles si besoin

5. **Passer commande** :
   - Cliquer sur "Passer la commande"
   - Remplir les informations personnelles
   - Entrer l'adresse de livraison
   - Choisir le mode de paiement
   - Confirmer la commande

### 12.2 En tant qu'Administrateur

1. **Accéder à l'admin** : http://localhost:4200/admin

2. **Voir les statistiques** :
   - Nombre total de produits
   - Produits en stock
   - Produits en stock faible

3. **Ajouter un produit** :
   - Cliquer sur "Nouveau Produit"
   - Remplir le formulaire
   - Cliquer sur "Enregistrer"

4. **Modifier un produit** :
   - Trouver le produit dans la liste
   - Cliquer sur "Modifier" (icône crayon)
   - Modifier les informations
   - Cliquer sur "Enregistrer"

5. **Supprimer un produit** :
   - Cliquer sur "Supprimer" (icône poubelle)
   - Confirmer la suppression

---

## 13. Dépannage

### 13.1 L'application ne démarre pas

**Problème** : Erreur "npm ERR!" ou "Module not found"

**Solution** :
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules
npm install
```

### 13.2 Les produits ne s'affichent pas

**Problème** : La page est vide, pas de produits

**Solutions** :
1. Vérifier que JSON Server tourne sur le port 3000
2. Ouvrir http://localhost:3000/products dans le navigateur
3. Vérifier la console du navigateur (F12) pour les erreurs

### 13.3 Le panier ne fonctionne pas

**Problème** : Erreur "Cannot read properties of undefined"

**Solution** : Vider le localStorage corrompu
```javascript
// Dans la console du navigateur (F12)
localStorage.removeItem('cart');
// Puis rafraîchir la page
```

### 13.4 Les images ne s'affichent pas

**Problème** : Images cassées (icône de placeholder)

**Solutions** :
1. Vérifier la connexion internet (images sur Unsplash)
2. Vérifier que l'URL de l'image est valide
3. L'application affiche automatiquement un placeholder SVG

### 13.5 Erreur CORS

**Problème** : "Access-Control-Allow-Origin" bloqué

**Solution** : JSON Server gère automatiquement CORS. Vérifiez que :
- Le backend tourne sur le port 3000
- Le frontend sur le port 4200

### 13.6 Port déjà utilisé

**Problème** : "Port 4200 is already in use"

**Solution** :
```bash
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Ou lancer sur un autre port
ng serve --port 4300
```

---

## 📝 Glossaire

| Terme | Définition |
|-------|------------|
| **API** | Interface permettant à deux programmes de communiquer |
| **Backend** | Partie serveur qui gère les données |
| **Component** | Brique de base de l'interface Angular |
| **CRUD** | Create, Read, Update, Delete (opérations de base) |
| **Directive** | Instruction qui modifie le comportement HTML |
| **Frontend** | Partie visible par l'utilisateur |
| **HTTP** | Protocole de communication web |
| **JSON** | Format de données texte (JavaScript Object Notation) |
| **Observable** | Flux de données asynchrone (RxJS) |
| **REST** | Style d'architecture pour les API |
| **Routing** | Navigation entre les pages |
| **Service** | Classe contenant la logique métier |
| **SPA** | Single Page Application (pas de rechargement complet) |
| **TypeScript** | JavaScript avec typage |

---

## 👨‍💻 Auteur

Projet réalisé dans le cadre du TP4 - Développement Web avec Angular

**Date** : Décembre 2025

---

*Cette documentation a été générée pour expliquer chaque aspect du projet de manière pédagogique.*
