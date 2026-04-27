# 📦 PROJET SPRING BOOT + SECURITY - LIVRAISON COMPLÈTE

## 👨‍🎓 Projet Licence 2 - Réseaux

### 📋 Contenu de la livraison

Ce package contient le projet complet Spring Boot + Security avec :

✅ **Backend complet** - API REST sécurisée
✅ **Authentification JWT** - Login/Register
✅ **Gestion des utilisateurs** - Rôles ADMIN/USER
✅ **Gestion des produits** - CRUD complet
✅ **Gestion des catégories** - Organisation des produits
✅ **Base de données PostgreSQL** - Sans Docker
✅ **Documentation complète** - README + Guide de démarrage
✅ **Collection Postman** - Tests de l'API
✅ **Présentation PowerPoint** - Thème noir et blanc

---

## 📂 Structure des fichiers

```
spring-security-project/
├── src/
│   ├── main/
│   │   ├── java/com/project/security/
│   │   │   ├── config/           # Configuration Spring Security
│   │   │   ├── controller/       # Contrôleurs REST
│   │   │   ├── dto/              # Data Transfer Objects
│   │   │   ├── entity/           # Entités JPA (User, Product, Category)
│   │   │   ├── repository/       # Repositories JPA
│   │   │   ├── service/          # Services métier
│   │   │   ├── util/             # JwtUtil
│   │   │   ├── exception/        # Gestion des erreurs
│   │   │   └── Application.java  # Classe principale
│   │   └── resources/
│   │       ├── application.properties
│   │       └── application-dev.properties
│   └── test/                     # Tests unitaires
├── pom.xml                       # Configuration Maven
├── README.md                     # Documentation complète
├── QUICK-START.md               # Guide de démarrage rapide
├── sample-data.sql              # Données d'exemple
├── postman-collection.json      # Collection Postman
└── .gitignore

Documentation/
├── Presentation_SpringBoot_Security_BW.pptx  # Présentation PowerPoint
```

---

## 🚀 DÉMARRAGE RAPIDE

### 1️⃣ Prérequis
- ☕ Java 17 ou supérieur
- 🐘 PostgreSQL 15+
- 📦 Maven 3.6+

### 2️⃣ Installation

```bash
# 1. Extraire l'archive
tar -xzf spring-security-project.tar.gz
# ou
unzip spring-security-project.zip

# 2. Créer la base de données PostgreSQL
psql -U postgres
CREATE DATABASE springdb;
\q

# 3. Modifier la configuration (si nécessaire)
# Éditer src/main/resources/application.properties
# Changez le mot de passe PostgreSQL

# 4. Compiler et lancer
cd spring-security-project
mvn spring-boot:run
```

### 3️⃣ Tester l'application

L'application démarre sur : **http://localhost:8080**

**Créer un compte admin :**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@test.com",
    "password": "admin123",
    "role": "ADMIN"
  }'
```

---

## 🔑 Fonctionnalités principales

### 🔐 Authentification
- ✅ Inscription (Register)
- ✅ Connexion (Login)
- ✅ JWT Token avec expiration 24h
- ✅ Hashage BCrypt des mots de passe

### 👥 Gestion des utilisateurs
- ✅ Rôles : ADMIN / USER
- ✅ CRUD utilisateurs (Admin uniquement)
- ✅ Activation/Désactivation de comptes
- ✅ Filtrage par rôle

### 📦 Gestion des produits
- ✅ CRUD complet
- ✅ Recherche par nom
- ✅ Filtrage par catégorie
- ✅ Filtrage par prix
- ✅ Gestion du stock
- ✅ Produits en stock / rupture

### 🏷️ Gestion des catégories
- ✅ CRUD complet
- ✅ Association produits-catégories
- ✅ Organisation hiérarchique

---

## 📊 Technologies utilisées

| Catégorie | Technologie | Version |
|-----------|-------------|---------|
| **Backend** | Spring Boot | 3.2.0 |
| | Spring Security | 6.x |
| | Spring Data JPA | 3.2.0 |
| | Hibernate | 6.x |
| **Base de données** | PostgreSQL | 15+ |
| **Sécurité** | JWT | 0.12.3 |
| | BCrypt | - |
| **Build** | Maven | 3.6+ |
| **Langage** | Java | 17 |
| **Utilitaires** | Lombok | - |

---

## 📖 Documentation

### Fichiers de documentation inclus :
1. **README.md** - Documentation complète du projet
2. **QUICK-START.md** - Guide de démarrage rapide
3. **sample-data.sql** - Script SQL avec données d'exemple
4. **postman-collection.json** - Collection pour tester l'API

### Endpoints API principaux :

#### Authentication (Public)
- `POST /api/auth/register` - Créer un compte
- `POST /api/auth/login` - Se connecter

#### Categories (Tous les utilisateurs authentifiés)
- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Créer (ADMIN)
- `PUT /api/categories/{id}` - Modifier (ADMIN)
- `DELETE /api/categories/{id}` - Supprimer (ADMIN)

#### Products (Tous les utilisateurs authentifiés)
- `GET /api/products` - Liste des produits
- `GET /api/products/search?name=...` - Recherche
- `POST /api/products` - Créer (ADMIN)
- `PUT /api/products/{id}` - Modifier (ADMIN)
- `DELETE /api/products/{id}` - Supprimer (ADMIN)

#### Users (ADMIN uniquement)
- `GET /api/admin/users` - Liste des utilisateurs
- `GET /api/admin/users/{id}` - Détails utilisateur
- `PUT /api/admin/users/{id}` - Modifier
- `DELETE /api/admin/users/{id}` - Supprimer

---

## 🧪 Tests avec Postman

1. Importer `postman-collection.json` dans Postman
2. Créer une variable d'environnement `token`
3. Tester les endpoints :
   - Register
   - Login
   - Créer catégories
   - Créer produits
   - Lister produits

---

## 📝 Notes importantes

### Configuration PostgreSQL
- Par défaut : `localhost:5432/springdb`
- Username : `postgres`
- Password : `postgres` (à modifier dans application.properties)

### Sécurité
- Token JWT expire après 24 heures
- Les endpoints `/api/auth/**` sont publics
- Les endpoints `/api/admin/**` nécessitent le rôle ADMIN
- Tous les autres endpoints nécessitent l'authentification

### Déploiement
Pour créer un JAR exécutable :
```bash
mvn clean package
java -jar target/spring-security-app-1.0.0.jar
```

---

## ✅ Checklist de vérification

Avant de présenter le projet, vérifiez :

- [ ] PostgreSQL est installé et démarré
- [ ] La base de données `springdb` est créée
- [ ] Les identifiants PostgreSQL sont corrects dans `application.properties`
- [ ] Java 17+ est installé (`java -version`)
- [ ] Maven est installé (`mvn -version`)
- [ ] Le projet compile sans erreur (`mvn clean compile`)
- [ ] L'application démarre (`mvn spring-boot:run`)
- [ ] Les endpoints /api/auth/test et /api/auth/register fonctionnent
- [ ] La présentation PowerPoint est prête

---

## 🎓 Pour la présentation

### Points clés à mentionner :
1. **Architecture** - 4 couches (Présentation, Contrôleur, Service, DAO)
2. **Sécurité** - Spring Security 6 + JWT
3. **Base de données** - PostgreSQL (pas MySQL, pas Docker)
4. **API REST** - Endpoints organisés et sécurisés
5. **Gestion complète** - Users, Products, Categories
6. **Best practices** - Exception handling, validation, DTOs

### Démonstration suggérée :
1. Montrer la structure du code
2. Démarrer l'application
3. Tester avec Postman :
   - Register admin
   - Login
   - Créer catégorie
   - Créer produit
   - Lister produits
4. Montrer la base de données PostgreSQL

---

## 📞 Support

En cas de problème :
1. Vérifier que PostgreSQL est démarré
2. Vérifier les logs dans la console
3. Consulter le fichier README.md
4. Vérifier le guide QUICK-START.md

---

## 🏆 Conclusion

Ce projet démontre :
✅ Maîtrise de Spring Boot 3.x
✅ Implémentation de Spring Security 6
✅ Gestion de base de données PostgreSQL
✅ Architecture REST professionnelle
✅ Bonnes pratiques de développement

**Bon courage pour votre présentation ! 🚀**

---

*Projet réalisé dans le cadre de la Licence 2 - Réseaux*
*Date de livraison : Mars 2026*
