
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  offerPrice?: number;
  offerDuration?: string;
  image: string;
  description: string;
  category: string;
  subcategory?: string;
  badges?: string[];
  stock: number;
  status: 'OK' | 'BAJO STOCK' | 'AGOTADO';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Banner {
  id: string;
  label: string; // To differentiate Banner 1, Banner 2, Banner 3
  image: string;
  title: string;
  subtitle: string;
  active: boolean;
  link?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
  image?: string;
  subcategories?: string[];
}

export interface ShippingZone {
  id: string;
  name: string;
  cost: number;
  estimatedDays: string;
  active: boolean;
}

export interface StoreConfig {
  wholesaleThreshold: number;
  wholesaleDiscount: number;
}

export interface Order {
  id: string;
  status: 'En camino' | 'Entregado' | 'Procesando' | 'Pendiente';
  productName: string;
  customerName?: string;
  price: number;
  image: string;
  date: string;
}

export interface Address {
  id: string;
  label: string;
  isDefault: boolean;
  address: string;
  icon: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalSpent: number;
  lastPurchase: string;
  avatar: string;
  isVip: boolean;
}
