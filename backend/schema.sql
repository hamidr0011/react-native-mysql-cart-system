CREATE DATABASE IF NOT EXISTS task_06_ecommerce_details_cart;
USE task_06_ecommerce_details_cart;

CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  image TEXT NOT NULL,
  title VARCHAR(180) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT NOT NULL
);

INSERT INTO products (image, title, price, description) VALUES
('https://images.unsplash.com/photo-1468495244123-6c6f3b7ef5c2?w=900', 'Galaxy Z Fold Device', 1299.99, 'A premium foldable product with immersive display and polished design language.');
