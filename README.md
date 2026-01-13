# Application de Gestion de Produits

Une application web moderne pour la gestion de produits utilisant Angular pour le frontend et JSON Server pour le backend.

## 🚀 Technologies Utilisées

- **Frontend**: Angular 18+ (Standalone Components)
- **Backend**: JSON Server
- **Styling**: Bootstrap 5
- **Icons**: Font Awesome
- **Build Tools**: Angular CLI
- **Concurrent Execution**: Concurrently

## 📋 Fonctionnalités

- ✅ Affichage de la liste des produits
- ✅ Ajout de nouveaux produits
- ✅ Modification des produits existants
- ✅ Suppression de produits
- ✅ Visualisation détaillée des produits
- ✅ Interface responsive avec Bootstrap
- ✅ Validation des formulaires
- ✅ API REST avec JSON Server

## 🛠️ Installation et Configuration

### Prérequis
- Node.js (version 18 ou supérieure)
- npm ou yarn

### Installation
1. Cloner le projet
2. Installer les dépendances :
   ```bash
   npm install
   ```

### Démarrage de l'application
Pour démarrer l'application en mode développement avec le backend JSON Server :

```bash
npm start
```

Cette commande démarre concurremment :
- Le serveur Angular sur `http://localhost:4200`
- Le serveur JSON Server sur `http://localhost:3000`

### Commandes disponibles

- `npm start` - Démarre l'application complète (Angular + JSON Server)
- `npm run build` - Compile l'application pour la production
- `npm run test` - Lance les tests
- `npm run serve:json` - Démarre uniquement le serveur JSON Server

## 📊 Structure de la Base de Données

Le fichier `db.json` contient les données des produits avec la structure suivante :

```json
{
  "products": [
    {
      "id": 1,
      "name": "Nom du produit",
      "price": 999.99,
      "description": "Description du produit",
      "category": "Catégorie",
      "stock": 15,
      "image": "URL de l'image"
    }
  ]
}
```

## 🎯 API Endpoints

Le JSON Server expose automatiquement les endpoints REST suivants :

- `GET /products` - Récupérer tous les produits
- `GET /products/:id` - Récupérer un produit spécifique
- `POST /products` - Créer un nouveau produit
- `PUT /products/:id` - Mettre à jour un produit
- `DELETE /products/:id` - Supprimer un produit

## 🏗️ Architecture du Projet

```
src/
├── app/
│   ├── components/
│   │   ├── product-list/
│   │   ├── product-form/
│   │   └── product-detail/
│   ├── models/
│   │   └── product.model.ts
│   ├── services/
│   │   └── product.service.ts
│   ├── app.component.ts
│   └── app.routes.ts
├── assets/
├── index.html
├── main.ts
└── styles.css
```

## 🎨 Fonctionnalités Interface

- **Navigation intuitive** avec barre de navigation Bootstrap
- **Cards responsives** pour l'affichage des produits
- **Formulaires validés** avec feedback utilisateur
- **Indicateurs de stock** avec codes couleur
- **Images de produits** avec fallback
- **Actions rapides** (voir, modifier, supprimer)

## 🔧 Développement

L'application utilise les dernières fonctionnalités d'Angular :
- **Standalone Components** (pas de modules)
- **Reactive Forms** pour la validation
- **HTTP Client** pour les requêtes API
- **Router** pour la navigation
- **Observables** pour la gestion asynchrone

## 📱 Responsive Design

L'application est entièrement responsive grâce à Bootstrap 5 et s'adapte à tous les types d'écrans (mobile, tablette, desktop).

## 🚀 Déploiement

Pour déployer l'application :

1. Compiler pour la production :
   ```bash
   npm run build
   ```

2. Les fichiers compilés se trouvent dans le dossier `dist/`

3. Déployer le serveur JSON Server séparément ou utiliser une vraie API REST

---

Développé avec ❤️ en utilisant Angular et JSON Server