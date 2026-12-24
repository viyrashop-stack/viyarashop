-- MySQL part of the project: the same shop, designed as relational tables.
CREATE DATABASE IF NOT EXISTS chai_and_thread;
USE chai_and_thread;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer','admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  stock INT NOT NULL DEFAULT 0,
  category_id INT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status ENUM('Pending','Shipped','Delivered') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
-- many-to-many link between orders and products
CREATE TABLE order_items (
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  qty INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Practice queries ------------------------------------------------
-- 1. Sales by category (JOIN + GROUP BY)
SELECT c.name AS category, SUM(oi.qty * oi.unit_price) AS revenue
FROM order_items oi
JOIN products p ON p.id = oi.product_id
JOIN categories c ON c.id = p.category_id
GROUP BY c.name ORDER BY revenue DESC;

-- 2. Each customer's order history
SELECT u.name, o.id AS order_id, o.total, o.status, o.created_at
FROM users u JOIN orders o ON o.user_id = u.id ORDER BY o.created_at DESC;

-- 3. Products running low
SELECT name, stock FROM products WHERE stock <= 3 ORDER BY stock;

-- 4. Customers who have never ordered (LEFT JOIN)
SELECT u.name FROM users u LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL AND u.role = 'customer';
