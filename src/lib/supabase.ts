import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Pizza {
  id: string;
  name: string;
  description: string;
  base_price: number;
  image_url: string;
  category: string;
  is_featured: boolean;
}

export interface Topping {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  pizza: Pizza;
  size: 'small' | 'medium' | 'large';
  crustType: 'thin' | 'thick' | 'stuffed';
  toppings: Topping[];
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  total_amount: number;
  payment_method: string;
  status: string;
  estimated_delivery_time: string;
}
