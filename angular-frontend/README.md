# Frontend Angular - Spring Security App

Application Angular 17 avec design noir et blanc award-winner pour l'application Spring Boot Security.

## 📋 Description

Frontend moderne développé avec Angular 17, intégré avec l'API Spring Boot Security. Design minimaliste noir et blanc avec animations fluides.

## 🛠️ Technologies

- **Angular 17**
- **TypeScript 5.2**
- **RxJS 7.8**
- **Angular Router**
- **Angular Forms (Reactive Forms)**
- **HttpClient**

## 🚀 Installation

### Prérequis
- Node.js 18+ et npm
- Angular CLI 17

### Étapes d'installation

```bash
# 1. Installer les dépendances
npm install

# 2. Installer Angular CLI globalement (si nécessaire)
npm install -g @angular/cli@17

# 3. Démarrer le serveur de développement
ng serve

# L'application sera disponible sur http://localhost:4200
```

## 📁 Structure du Projet

```
src/
├── app/
│   ├── components/
│   │   ├── auth/               # Login & Register
│   │   ├── dashboard/          # Tableau de bord
│   │   ├── products/           # Gestion produits
│   │   ├── categories/         # Gestion catégories
│   │   ├── users/              # Gestion utilisateurs (Admin)
│   │   └── navbar/             # Navigation
│   ├── models/                 # Interfaces TypeScript
│   ├── services/               # Services HTTP
│   ├── guards/                 # Route Guards
│   ├── interceptors/           # HTTP Interceptors
│   ├── app.module.ts           # Module principal
│   └── app-routing.module.ts   # Routes
├── assets/                     # Images & assets
└── styles.css                  # Styles globaux
```

## 🎨 Design

### Palette de Couleurs
- **Noir principal**: `#1a1a1a`
- **Gris foncé**: `#2d2d2d`
- **Gris moyen**: `#666666`
- **Gris clair**: `#e0e0e0`
- **Blanc**: `#ffffff`
- **Fond**: `#fafafa`

### Caractéristiques du Design
- ✅ Design minimaliste noir et blanc
- ✅ Animations fluides et modernes
- ✅ Interface responsive
- ✅ Typographie élégante
- ✅ Micro-interactions
- ✅ Cards avec effets hover
- ✅ Formulaires stylisés

## 📡 Connexion à l'API

L'application se connecte au backend Spring Boot sur `http://localhost:8080`.

Pour modifier l'URL de l'API, éditez les fichiers de service dans `src/app/services/`.

## 🔐 Authentification

L'application utilise JWT (JSON Web Tokens) pour l'authentification :

1. Login/Register génère un token
2. Token stocké dans localStorage
3. JWT Interceptor ajoute automatiquement le token aux requêtes HTTP
4. Auth Guard protège les routes

## 📄 Routes

| Route | Composant | Protection | Description |
|-------|-----------|------------|-------------|
| `/login` | LoginComponent | Public | Page de connexion |
| `/register` | RegisterComponent | Public | Inscription |
| `/dashboard` | DashboardComponent | Auth | Tableau de bord |
| `/products` | ProductsComponent | Auth | Liste des produits |
| `/categories` | CategoriesComponent | Auth | Gestion catégories |
| `/users` | UsersComponent | Admin | Gestion utilisateurs |

## 🎯 Fonctionnalités

### Authentification
- ✅ Login avec validation
- ✅ Register avec choix de rôle
- ✅ Déconnexion
- ✅ Gestion automatique des tokens

### Dashboard
- ✅ Statistiques en temps réel
- ✅ Cards interactives
- ✅ Actions rapides

### Produits
- ✅ Liste complète avec images
- ✅ CRUD complet (Admin)
- ✅ Recherche et filtres
- ✅ Filtrage par catégorie
- ✅ Gestion du stock

### Catégories
- ✅ CRUD complet (Admin)
- ✅ Association avec produits

### Utilisateurs (Admin uniquement)
- ✅ Liste des utilisateurs
- ✅ Modification
- ✅ Activation/Désactivation
- ✅ Filtrage par rôle

## 🔧 Développement

### Commandes utiles

```bash
# Démarrer en mode développement
ng serve

# Démarrer avec port personnalisé
ng serve --port 4300

# Build de production
ng build --configuration production

# Tests unitaires
ng test

# Linting
ng lint
```

### Mode Production

```bash
# Build optimisé
ng build --configuration production

# Les fichiers seront dans dist/angular-frontend/
```

## 🌐 Déploiement

### Option 1: Serveur Web statique

```bash
ng build --configuration production
# Copier le contenu de dist/angular-frontend/ vers votre serveur web
```

### Option 2: Déploiement avec Angular CLI

```bash
ng serve --host 0.0.0.0 --port 4200
```

## 📱 Responsive

L'application est entièrement responsive :
- Desktop: Layout complet
- Tablet: Navigation adaptée
- Mobile: Menu burger, cards empilées

## ⚙️ Configuration

### Proxy pour éviter CORS en développement

Créez `proxy.conf.json` :

```json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false
  }
}
```

Puis lancez :
```bash
ng serve --proxy-config proxy.conf.json
```

## 🐛 Résolution de problèmes

### Erreur CORS
- Vérifiez que le backend autorise `http://localhost:4200`
- Utilisez le proxy Angular

### Token expiré
- Le token JWT expire après 24h
- Reconnectez-vous

### Port déjà utilisé
```bash
ng serve --port 4300
```

## 📦 Build

```bash
# Development
ng build

# Production (optimisé)
ng build --configuration production --optimization --build-optimizer
```

## 🎓 Pour les étudiants

### Points clés à retenir :
1. **Architecture MVC** avec Angular
2. **Services** pour la logique métier
3. **Guards** pour la sécurité
4. **Interceptors** pour les requêtes HTTP
5. **Reactive Forms** pour les formulaires
6. **Router** pour la navigation

### Bonnes pratiques appliquées :
- ✅ Séparation des responsabilités
- ✅ Services réutilisables
- ✅ Components modulaires
- ✅ Gestion d'état avec RxJS
- ✅ Validation des formulaires
- ✅ Gestion des erreurs

## 📞 Support

Pour toute question :
1. Vérifiez que le backend Spring Boot est démarré
2. Consultez la console du navigateur (F12)
3. Vérifiez les logs dans le terminal

## 📄 Licence

Projet académique - Licence 2 Réseaux - ISET Nabeul

---

**Développé avec ❤️ par un étudiant en L2 Réseaux**
