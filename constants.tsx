
import { Product, Category, Order, Address, Customer } from './types';

export const PAYMENT_CONFIG = {
  MERCADO_PAGO_PUBLIC_KEY: 'YOUR_MERCADO_PAGO_PUBLIC_KEY',
  API_URL: 'https://your-backend-api.com/process-payment',
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    brand: 'Apple',
    price: 1450000,
    oldPrice: 1580000,
    offerPrice: 1399000,
    offerDuration: "48h",
    image: 'https://picsum.photos/400/400?iphone',
    description: 'Forjado en titanio y con el revolucionario chip A17 Pro.',
    category: 'celulares',
    subcategory: 'iOS',
    badges: ['Nuevo'],
    stock: 12,
    status: 'OK'
  },
  {
    id: '2',
    name: 'MacBook Pro 14" M3',
    brand: 'Apple',
    price: 2850000,
    image: 'https://picsum.photos/400/400?laptop',
    description: 'Rendimiento bestial. Autonomía increíble.',
    category: 'notebooks',
    subcategory: 'Laptops',
    stock: 3,
    status: 'BAJO STOCK'
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    price: 485000,
    image: 'https://picsum.photos/400/400?headphones',
    description: 'La mejor cancelación de ruido de la industria.',
    category: 'audio',
    subcategory: 'Over-ear',
    stock: 8,
    status: 'OK'
  },
  {
    id: '4',
    name: 'Drone DJI Air 3',
    brand: 'DJI',
    price: 1850000,
    image: 'https://picsum.photos/400/400?drone',
    description: 'Dron con doble cámara principal.',
    category: 'gadgets',
    subcategory: 'Drones',
    stock: 0,
    status: 'AGOTADO'
  }
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Celulares', icon: 'smartphone', slug: 'celulares', subcategories: ['iOS', 'Android', 'Accesorios'] },
  { id: '2', name: 'Notebooks', icon: 'laptop_mac', slug: 'notebooks', subcategories: ['Laptops', 'Gaming', 'Ultabooks'] },
  { id: '3', name: 'Audio', icon: 'headphones', slug: 'audio', subcategories: ['Over-ear', 'TWS', 'Speakers'] },
  { id: '4', name: 'Gaming', icon: 'sports_esports', slug: 'gaming', subcategories: ['Consolas', 'Mandos', 'Realidad Virtual'] },
  { id: '5', name: 'Gadgets', icon: 'precision_manufacturing', slug: 'gadgets', subcategories: ['Drones', 'Smart Home', 'Cámaras'] },
  { id: '6', name: 'Watch', icon: 'watch', slug: 'watch', subcategories: ['Smartwatch', 'Classic', 'Sport'] }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2849',
    status: 'Entregado',
    productName: 'iPhone 15 Pro Max',
    customerName: 'Elena Rodriguez',
    price: 1250.50,
    image: 'https://picsum.photos/200/200?1',
    date: '24 May'
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Lucia Fernández',
    email: 'lucia.f@example.com',
    totalSpent: 1250.00,
    lastPurchase: '12 Oct 2023',
    avatar: 'https://i.pravatar.cc/150?u=lucia',
    isVip: true
  }
];

export const MOCK_ADDRESSES: Address[] = [
  {
    id: '1',
    label: 'Oficina',
    isDefault: true,
    address: 'Av. Corrientes 1234, CABA, Argentina',
    icon: 'work'
  }
];
