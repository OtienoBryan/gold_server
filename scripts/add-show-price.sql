-- Add showPrice column to products table
ALTER TABLE `products`
  ADD COLUMN `showPrice` TINYINT(1) NOT NULL DEFAULT 0
  AFTER `requiresAgeVerification`;
