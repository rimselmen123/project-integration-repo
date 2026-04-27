# Spring Boot Security Application

Application de gestion des utilisateurs et produits avec Spring Boot 3.2 et Spring Security 6.

## 📋 Description

Cette application fournit une API REST sécurisée pour la gestion de :
- **Utilisateurs** : Authentification, autorisation avec rôles (ADMIN/USER)
- **Produits** : CRUD complet avec recherche et filtres
- **Catégories** : Organisation des produits par catégorie

## 🛠️ Technologies Utilisées

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security 6**
- **Spring Data JPA**
- **PostgreSQL**
- **JWT (JSON Web Token)**
- **Lombok**
- **Maven**

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :
- Java 17 ou supérieur
- PostgreSQL 15 ou supérieur
- Maven 3.6+

## 🚀 Installation

### 1. Cloner le projet

```bash
cd spring-security-project
```

### 2. Configurer PostgreSQL

Créez une base de données PostgreSQL :

```sql
CREATE DATABASE springdb;
```

### 3. Configuration

Modifiez le fichier `src/main/resources/application.properties` selon votre configuration :

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/springdb
spring.datasource.username=postgres
spring.datasource.password=votre_mot_de_passe
```

### 4. Compiler et exécuter

```bash
# Compiler le projet
mvn clean install

# Exécuter l'application
mvn spring-boot:run

# OU générer le JAR et l'exécuter
mvn clean package
java -jar target/spring-security-app-1.0.0.jar
```

L'application sera disponible sur : `http://localhost:8080`

## 📚 API Endpoints

### Authentication (Public)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Créer un nouveau compte |
| POST | `/api/auth/login` | Se connecter |
| GET | `/api/auth/test` | Tester l'API |

### Users (Admin uniquement)

| Méthode | Endpoint | Description | Autorisation |
|---------|----------|-------------|--------------|
| GET | `/api/admin/users` | Liste tous les utilisateurs | ADMIN |
| GET | `/api/admin/users/{id}` | Détails d'un utilisateur | ADMIN |
| GET | `/api/admin/users/role/{role}` | Utilisateurs par rôle | ADMIN |
| PUT | `/api/admin/users/{id}` | Modifier un utilisateur | ADMIN |
| DELETE | `/api/admin/users/{id}` | Supprimer un utilisateur | ADMIN |
| PUT | `/api/admin/users/{id}/toggle-status` | Activer/Désactiver | ADMIN |

### Categories

| Méthode | Endpoint | Description | Autorisation |
|---------|----------|-------------|--------------|
| GET | `/api/categories` | Liste toutes les catégories | Tous |
| GET | `/api/categories/{id}` | Détails d'une catégorie | Tous |
| POST | `/api/categories` | Créer une catégorie | ADMIN |
| PUT | `/api/categories/{id}` | Modifier une catégorie | ADMIN |
| DELETE | `/api/categories/{id}` | Supprimer une catégorie | ADMIN |

### Products

| Méthode | Endpoint | Description | Autorisation |
|---------|----------|-------------|--------------|
| GET | `/api/products` | Liste tous les produits | Tous |
| GET | `/api/products/{id}` | Détails d'un produit | Tous |
| GET | `/api/products/category/{categoryId}` | Produits par catégorie | Tous |
| GET | `/api/products/search?name=...` | Rechercher des produits | Tous |
| GET | `/api/products/price-range?minPrice=...&maxPrice=...` | Filtrer par prix | Tous |
| GET | `/api/products/in-stock` | Produits en stock | Tous |
| GET | `/api/products/out-of-stock` | Produits en rupture | Tous |
| POST | `/api/products` | Créer un produit | ADMIN |
| PUT | `/api/products/{id}` | Modifier un produit | ADMIN |
| PUT | `/api/products/{id}/stock?quantity=...` | Mettre à jour le stock | ADMIN |
| DELETE | `/api/products/{id}` | Supprimer un produit | ADMIN |

## 📝 Exemples d'utilisation

### 1. Créer un compte (Register)

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "ADMIN"
  }'
```

**Réponse:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "username": "admin",
  "email": "admin@example.com",
  "role": "ADMIN"
}
```

### 2. Se connecter (Login)

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### 3. Créer une catégorie

```bash
curl -X POST http://localhost:8080/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -d '{
    "name": "Électronique",
    "description": "Produits électroniques"
  }'
```

### 4. Créer un produit

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -d '{
    "name": "Laptop Dell",
    "description": "Ordinateur portable 15 pouces",
    "price": 799.99,
    "stock": 10,
    "category": {
      "id": 1
    }
  }'
```

### 5. Rechercher des produits

```bash
curl -X GET "http://localhost:8080/api/products/search?name=laptop" \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

## 🔐 Sécurité

- Les mots de passe sont hashés avec BCrypt
- Authentification JWT avec expiration de 24h
- Protection CSRF désactivée (API REST)
- Sessions stateless
- Contrôle d'accès basé sur les rôles (RBAC)

## 📂 Structure du Projet

```
src/main/java/com/project/security/
├── config/              # Configuration Spring Security
│   ├── JwtAuthenticationFilter.java
│   └── SecurityConfig.java
├── controller/          # Contrôleurs REST
│   ├── AuthController.java
│   ├── UserController.java
│   ├── CategoryController.java
│   └── ProductController.java
├── dto/                 # Data Transfer Objects
│   ├── LoginRequest.java
│   ├── RegisterRequest.java
│   ├── AuthResponse.java
│   └── MessageResponse.java
├── entity/              # Entités JPA
│   ├── User.java
│   ├── Role.java
│   ├── Category.java
│   └── Product.java
├── repository/          # Repositories JPA
│   ├── UserRepository.java
│   ├── CategoryRepository.java
│   └── ProductRepository.java
├── service/             # Services métier
│   ├── AuthService.java
│   ├── UserService.java
│   ├── UserDetailsServiceImpl.java
│   ├── CategoryService.java
│   └── ProductService.java
├── util/                # Utilitaires
│   └── JwtUtil.java
├── exception/           # Gestion des exceptions
│   ├── ResourceNotFoundException.java
│   └── GlobalExceptionHandler.java
└── Application.java     # Classe principale
```

## 🧪 Tests

Pour exécuter les tests :

```bash
mvn test
```

## 📄 Licence

Ce projet est développé dans le cadre d'un projet académique - Licence 2 Réseaux.

## 👥 Auteur

Étudiant en Licence 2 - Réseaux

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou soumettre une pull request.

## 📞 Support

Pour toute question ou problème, veuillez créer une issue dans le repository.
