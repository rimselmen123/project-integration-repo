-- Script SQL pour insérer des données de test
-- Exécutez ce script après le démarrage de l'application

-- Note: Les mots de passe sont hashés avec BCrypt
-- Mot de passe pour tous: "password123"

-- Insérer des catégories
INSERT INTO categories (name, description, created_at, updated_at) VALUES
('Électronique', 'Appareils et accessoires électroniques', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Vêtements', 'Vêtements pour hommes, femmes et enfants', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Alimentation', 'Produits alimentaires et boissons', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Sports', 'Équipements et accessoires de sport', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Livres', 'Livres physiques et numériques', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insérer des produits
INSERT INTO products (name, description, price, stock, category_id, created_at, updated_at) VALUES
-- Électronique
('Laptop Dell XPS 15', 'Ordinateur portable 15 pouces, Intel i7, 16GB RAM', 1299.99, 15, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('iPhone 15 Pro', 'Smartphone Apple dernière génération', 1099.99, 25, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Écouteurs Bluetooth', 'Écouteurs sans fil avec réduction de bruit', 149.99, 50, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Tablette Samsung', 'Tablette 10 pouces, Android', 399.99, 30, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

-- Vêtements
('T-shirt Nike', 'T-shirt en coton, disponible en plusieurs couleurs', 29.99, 100, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Jean Levi''s 501', 'Jean classique coupe droite', 79.99, 60, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Veste Adidas', 'Veste de sport imperméable', 89.99, 40, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

-- Alimentation
('Café Premium', 'Café en grains arabica 1kg', 19.99, 200, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Chocolat noir', 'Tablette de chocolat noir 70%', 4.99, 150, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Thé vert bio', 'Boîte de 25 sachets', 8.99, 80, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

-- Sports
('Ballon de football', 'Ballon officiel taille 5', 34.99, 45, 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Tapis de yoga', 'Tapis antidérapant 180cm', 39.99, 35, 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Haltères 10kg', 'Paire d''haltères réglables', 79.99, 20, 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

-- Livres
('Clean Code', 'Robert C. Martin - Guide du développeur', 44.99, 25, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Spring in Action', 'Guide complet Spring Framework', 54.99, 18, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Note: Les utilisateurs doivent être créés via l'API /api/auth/register
-- car les mots de passe doivent être hashés correctement
