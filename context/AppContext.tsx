
import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Product, CartItem, Notification } from '../types';
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '../constants';

// Initial dummy products
const getInitialProducts = (): Product[] => {
  const savedProducts = localStorage.getItem('products');
  if (savedProducts) {
    return JSON.parse(savedProducts);
  }
  return [
    { id: '1', name: 'Wireless Bluetooth Headphones', description: 'High-fidelity sound with noise-cancellation. 20-hour battery life.', price: 2499, imageUrl: 'https://picsum.photos/seed/product1/400/400', category: 'Electronics' },
    { id: '2', name: 'Ergonomic Office Chair', description: 'Supports your back for long working hours. Adjustable height and armrests.', price: 8999, imageUrl: 'https://picsum.photos/seed/product2/400/400', category: 'Furniture' },
    { id: '3', name: 'Organic Green Tea (100 bags)', description: 'Rich in antioxidants, sourced from the hills of Darjeeling.', price: 450, imageUrl: 'https://picsum.photos/seed/product3/400/400', category: 'Groceries' },
    { id: '4', name: 'The Alchemist by Paulo Coelho', description: 'A classic novel about following your dreams. Paperback edition.', price: 349, imageUrl: 'https://picsum.photos/seed/product4/400/400', category: 'Books' },
  ];
};


interface AppContextType {
  products: Product[];
  cart: CartItem[];
  isAuthenticated: boolean;
  notification: Notification | null;
  addProduct: (product: Omit<Product, 'id'>) => void;
  removeProduct: (productId: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(getInitialProducts);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [notification, setNotification] = useState<Notification | null>(null);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
  }, [isAuthenticated]);
  
  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const newNotification = { id: Date.now(), message, type };
    setNotification(newNotification);
    setTimeout(() => {
        setNotification(null);
    }, 3000);
  }, []);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = { ...productData, id: Date.now().toString() };
    setProducts(prev => [...prev, newProduct]);
    showNotification('Product added successfully!', 'success');
  };

  const removeProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showNotification('Product removed successfully!', 'success');
  };
  
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    showNotification(`${product.name} added to cart!`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    showNotification('Item removed from cart.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item => (item.id === productId ? { ...item, quantity } : item))
      );
    }
  };
  
  const clearCart = () => {
      setCart([]);
  }

  const login = (username: string, pass: string): boolean => {
    if (username === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      showNotification('Login successful!', 'success');
      return true;
    }
    showNotification('Invalid credentials.', 'error');
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    showNotification('Logged out successfully.', 'info');
  };

  const value = {
    products,
    cart,
    isAuthenticated,
    notification,
    addProduct,
    removeProduct,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    login,
    logout,
    showNotification,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
