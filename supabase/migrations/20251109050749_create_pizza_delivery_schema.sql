/*
  # Pizza Delivery App Database Schema

  1. New Tables
    - `pizzas`
      - `id` (uuid, primary key)
      - `name` (text) - Pizza name
      - `description` (text) - Pizza description
      - `base_price` (numeric) - Base price for medium size
      - `image_url` (text) - Pizza image URL
      - `category` (text) - Category (featured, vegetarian, meat-lovers, etc.)
      - `is_featured` (boolean) - Whether pizza is featured on home page
      - `created_at` (timestamptz)
    
    - `toppings`
      - `id` (uuid, primary key)
      - `name` (text) - Topping name
      - `price` (numeric) - Additional price for topping
      - `created_at` (timestamptz)
    
    - `orders`
      - `id` (uuid, primary key)
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `delivery_address` (text)
      - `total_amount` (numeric)
      - `payment_method` (text)
      - `status` (text) - pending, confirmed, delivered
      - `estimated_delivery_time` (timestamptz)
      - `created_at` (timestamptz)
    
    - `order_items`
      - `id` (uuid, primary key)
      - `order_id` (uuid, foreign key to orders)
      - `pizza_id` (uuid, foreign key to pizzas)
      - `size` (text) - small, medium, large
      - `crust_type` (text) - thin, thick, stuffed
      - `quantity` (integer)
      - `price` (numeric) - Final price for this item
      - `toppings` (jsonb) - Array of selected topping IDs
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Allow public read access to pizzas and toppings
    - Allow public insert/read access to orders and order_items (for demo purposes)
*/

CREATE TABLE IF NOT EXISTS pizzas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  base_price numeric NOT NULL,
  image_url text NOT NULL,
  category text NOT NULL DEFAULT 'regular',
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS toppings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text NOT NULL,
  total_amount numeric NOT NULL,
  payment_method text NOT NULL,
  status text DEFAULT 'pending',
  estimated_delivery_time timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  pizza_id uuid REFERENCES pizzas(id),
  size text NOT NULL,
  crust_type text NOT NULL,
  quantity integer DEFAULT 1,
  price numeric NOT NULL,
  toppings jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pizzas ENABLE ROW LEVEL SECURITY;
ALTER TABLE toppings ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view pizzas"
  ON pizzas FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can view toppings"
  ON toppings FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view their orders"
  ON orders FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view order items"
  ON order_items FOR SELECT
  TO anon
  USING (true);