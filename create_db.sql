-- Run these in MySQL (Workbench, or mysql shell) with root user first.

-- 1) Create database
CREATE DATABASE IF NOT EXISTS auth_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 2) Create a dedicated DB user (safer than using root)
CREATE USER IF NOT EXISTS 'auth_user'@'localhost' IDENTIFIED BY 'StrongPassword123!';

-- 3) Grant permissions for that user on this DB
GRANT ALL PRIVILEGES ON auth_db.* TO 'auth_user'@'localhost';
FLUSH PRIVILEGES;

-- 4) Create the users table
USE auth_db;
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
