-- Seed data for Store Rating Application
-- This file creates initial admin user and sample data for testing

-- Insert admin user (password: Admin@123)
-- Password hash for 'Admin@123'
INSERT INTO users (name, email, password, address, role) VALUES
('System Administrator Account', 'admin@storerating.com', '$2a$10$8Zv7qX5fYJ4KmM3rN9qX5uwRqL5xZ9bJ6yN5fY5kX9qZ5fY5kX9qZ', '123 Admin Street, Administrative District, Admin City, Admin State 12345', 'admin');

-- Insert sample store owners
INSERT INTO users (name, email, password, address, role) VALUES
('Electronics Store Owner Name', 'owner1@stores.com', '$2a$10$8Zv7qX5fYJ4KmM3rN9qX5uwRqL5xZ9bJ6yN5fY5kX9qZ5fY5kX9qZ', '456 Commerce Boulevard, Business District, Store City, Store State 23456', 'store_owner'),
('Fashion Boutique Owner Name', 'owner2@stores.com', '$2a$10$8Zv7qX5fYJ4KmM3rN9qX5uwRqL5xZ9bJ6yN5fY5kX9qZ5fY5kX9qZ', '789 Retail Avenue, Shopping District, Fashion City, Fashion State 34567', 'store_owner');

-- Insert sample normal users
INSERT INTO users (name, email, password, address, role) VALUES
('Sample Regular User One', 'user1@example.com', '$2a$10$8Zv7qX5fYJ4KmM3rN9qX5uwRqL5xZ9bJ6yN5fY5kX9qZ5fY5kX9qZ', '321 Residential Road, Suburb Area, User City, User State 45678', 'user'),
('Another Normal User Name', 'user2@example.com', '$2a$10$8Zv7qX5fYJ4KmM3rN9qX5uwRqL5xZ9bJ6yN5fY5kX9qZ5fY5kX9qZ', '654 Apartment Complex, Downtown District, Citizen City, Citizen State 56789', 'user');

-- Insert sample stores
INSERT INTO stores (user_id, name, email, address) VALUES
(2, 'Premium Electronics Store Name', 'contact@electronics.com', '456 Commerce Boulevard, Business District, Store City, Store State 23456'),
(3, 'Fashion Boutique Store Name', 'info@fashionboutique.com', '789 Retail Avenue, Shopping District, Fashion City, Fashion State 34567');

-- Insert sample ratings
INSERT INTO ratings (user_id, store_id, rating) VALUES
(4, 1, 5),
(4, 2, 4),
(5, 1, 4),
(5, 2, 5);

-- Display login credentials
-- Admin: admin@storerating.com / Admin@123
-- Store Owner 1: owner1@stores.com / Admin@123
-- Store Owner 2: owner2@stores.com / Admin@123
-- User 1: user1@example.com / Admin@123
-- User 2: user2@example.com / Admin@123
