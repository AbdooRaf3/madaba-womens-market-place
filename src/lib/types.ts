import type { ImagePlaceholder } from './placeholder-images';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'customer' | 'seller' | 'admin';
}

export interface Seller {
  id: string;
  name: string;
  phone: string;
  bio: string;
  avatar: string;
  status: 'pending' | 'active' | 'suspended';
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: ImagePlaceholder[];
  category: string;
  sellerId: string;
  sellerName: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  reviews?: Review[];
  rating: number;
}

export interface Order {
  id: string;
  product: Product;
  sellerId: string;
  customerId: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: Date;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  customerAvatar: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
