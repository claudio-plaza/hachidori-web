
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, StoreConfig, Banner, Category } from '../types';
import { CATEGORIES } from '../constants';

interface CartContextType {
  cart: CartItem[];
  banners: Banner[];
  categories: Category[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addBanner: (banner: Banner) => void;
  updateBanner: (banner: Banner) => void;
  removeBanner: (id: string) => void;
  addCategory: (category: Category) => void;
  removeCategory: (id: string) => void;
  totalItems: number;
  subtotalPrice: number;
  totalPrice: number;
  shippingCost: number;
  isWholesale: boolean;
  freeShippingThreshold: number;
  config: StoreConfig;
  updateConfig: (newConfig: StoreConfig) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: 'b1',
      label: 'Banner 1',
      title: 'Tecnología de Vanguardia',
      subtitle: 'Hasta 20% OFF en selección seleccionada',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
      active: true
    },
    {
      id: 'b2',
      label: 'Banner 2',
      title: 'Lanzamiento iPhone 15',
      subtitle: 'Cuotas sin interés con Mercado Pago',
      image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1929&auto=format&fit=crop',
      active: true
    },
    {
      id: 'b3',
      label: 'Banner 3',
      title: 'Tu Estilo, Tu Gadget',
      subtitle: 'Nueva colección de accesorios premium',
      image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?q=80&w=2064&auto=format&fit=crop',
      active: true
    }
  ]);
  const [freeShippingThreshold] = useState(10000);
  const [config, setConfig] = useState<StoreConfig>({
    wholesaleThreshold: 50000,
    wholesaleDiscount: 5
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const addBanner = (banner: Banner) => setBanners(prev => [...prev, banner]);
  const updateBanner = (banner: Banner) => setBanners(prev => prev.map(b => b.id === banner.id ? banner : b));
  const removeBanner = (id: string) => setBanners(prev => prev.filter(b => b.id !== id));

  const addCategory = (category: Category) => setCategories(prev => [...prev, category]);
  const removeCategory = (id: string) => setCategories(prev => prev.filter(c => c.id !== id));

  const clearCart = () => setCart([]);
  const updateConfig = (newConfig: StoreConfig) => setConfig(newConfig);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const baseSubtotal = cart.reduce((acc, item) => acc + ((item.offerPrice || item.price) * item.quantity), 0);
  
  const isWholesale = baseSubtotal >= config.wholesaleThreshold;
  const wholesaleDiscountAmount = isWholesale ? (baseSubtotal * config.wholesaleDiscount / 100) : 0;
  
  const subtotalAfterWholesale = baseSubtotal - wholesaleDiscountAmount;
  
  const shippingCost = cart.length === 0 ? 0 : (subtotalAfterWholesale >= freeShippingThreshold ? 0 : 2500);
  const totalPrice = subtotalAfterWholesale + shippingCost;

  return (
    <CartContext.Provider value={{ 
      cart, banners, categories, addToCart, removeFromCart, updateQuantity, clearCart, 
      addBanner, updateBanner, removeBanner, addCategory, removeCategory,
      totalItems, subtotalPrice: baseSubtotal, totalPrice, shippingCost,
      isWholesale, freeShippingThreshold, config, updateConfig 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
