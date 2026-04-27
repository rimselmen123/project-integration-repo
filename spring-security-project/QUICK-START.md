# Guide de Démarrage Rapide

## 🚀 Démarrage en 5 minutes

### Étape 1 : Prérequis
- Java 17+ installé
- PostgreSQL installé et démarré
- Maven installé

### Étape 2 : Créer la base de données

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Créer la base de données
CREATE DATABASE springdb;
\q
```

### Étape 3 : Configurer l'application

Éditez `src/main/resources/application.properties` :
```properties
spring.datasource.username=postgres
spring.datasource.password=VOTRE_MOT_DE_PASSE
```

### Étape 4 : Lancer l'application

```bash
mvn spring-boot:run
```

L'application démarre sur : **http://localhost:8080**

### Étape 5 : Tester l'API

#### 1. Créer un compte admin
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

Vous recevrez un token JWT.

#### 2. Créer une catégorie
```bash
curl -X POST http://localhost:8080/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -d '{
    "name": "Électronique",
    "description": "Produits électroniques"
  }'
```

#### 3. Créer un produit
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -d '{
    "name": "Laptop",
    "description": "Ordinateur portable",
    "price": 999.99,
    "stock": 10,
    "category": {"id": 1}
  }'
```

#### 4. Lister tous les produits
```bash
curl -X GET http://localhost:8080/api/products \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

## 📊 Tester avec Postman

1. Importez la collection Postman (voir `postman-collection.json`)
2. Créez une variable d'environnement `token`
3. Testez tous les endpoints

## 🔧 Commandes utiles

```bash
# Compiler
mvn clean compile

# Compiler et créer le JAR
mvn clean package

# Exécuter les tests
mvn test

# Nettoyer le projet
mvn clean

# Exécuter l'application
java -jar target/spring-security-app-1.0.0.jar
```

## 📝 Endpoints principaux

| Endpoint | Méthode | Description | Auth |
|----------|---------|-------------|------|
| /api/auth/register | POST | Créer un compte | Non |
| /api/auth/login | POST | Se connecter | Non |
| /api/categories | GET | Lister catégories | Oui |
| /api/products | GET | Lister produits | Oui |
| /api/admin/users | GET | Lister utilisateurs | Admin |

## ⚠️ Problèmes courants

### Erreur de connexion à PostgreSQL
- Vérifiez que PostgreSQL est démarré
- Vérifiez les identifiants dans `application.properties`

### Port 8080 déjà utilisé
Changez le port dans `application.properties` :
```properties
server.port=8081
```

### Token expiré
Le token JWT expire après 24h. Reconnectez-vous pour obtenir un nouveau token.

## 📖 Documentation complète

Consultez le fichier `README.md` pour plus de détails.
