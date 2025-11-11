export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  role: 'buyer' | 'seller' | 'admin';
  avatar_url?: string;
}

export interface Seller {
  id: string;
  user_id: string;
  business_name: string;
  business_description?: string;
  verification_status: 'pending' | 'approved' | 'rejected';
  rating: number;
  total_sales: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface Product {
  id: string;
  seller_id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  compare_price?: number;
  images: string[];
  stock_quantity: number;
  shipping_info: string;
  rating: number;
  review_count: number;
  status: 'active' | 'inactive' | 'out_of_stock';
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  order_number: string;
  total_amount: number;
  payment_method: string;
  payment_status: string;
  status: string;
  created_at: string;
}
