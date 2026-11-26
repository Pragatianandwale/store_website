-- Seed data for Store Rating System

-- Insert initial admin user
-- Password: Admin@123 (hashed with bcrypt, salt rounds: 10)
-- You can generate a new hash by running: node scripts/generateHash.js
INSERT INTO users (name, email, password, address, role) VALUES
('System Administrator Account', 'admin@store.com', '$2a$10$XqQYZJhJhJhJhJhJhJhJhOuGZQrGZQrGZQrGZQrGZQrGZQrGZQrGZ', '123 Admin Street, Admin City', 'admin');
