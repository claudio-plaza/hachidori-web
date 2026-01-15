
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import HomePage from './screens/HomePage';
import CategoriesPage from './screens/CategoriesPage';
import CategoryResultsPage from './screens/CategoryResultsPage';
import ProductDetailPage from './screens/ProductDetailPage';
import AccountPage from './screens/AccountPage';
import FavoritesPage from './screens/FavoritesPage';
import OrdersPage from './screens/OrdersPage';
import CartPage from './screens/CartPage';
import CheckoutPage from './screens/CheckoutPage';
import AddressesPage from './screens/AddressesPage';
import PaymentMethodsPage from './screens/PaymentMethodsPage';
import NotificationsPage from './screens/NotificationsPage';
import LogoutConfirmPage from './screens/LogoutConfirmPage';
import AdminDashboard from './screens/AdminDashboard';
import AdminProducts from './screens/AdminProducts';
import AdminCustomers from './screens/AdminCustomers';
import AdminCategories from './screens/AdminCategories';
import AdminShipping from './screens/AdminShipping';
import AdminSettings from './screens/AdminSettings';
import AdminBanners from './screens/AdminBanners';
import EntryPage from './screens/EntryPage';
import AdminLoginPage from './screens/AdminLoginPage';
import LoginPage from './screens/LoginPage';
import SignupPage from './screens/SignupPage';
import BottomNav from './components/BottomNav';
import AdminBottomNav from './components/AdminBottomNav';
import ThemeToggle from './components/ThemeToggle';
import GeminiChat from './components/GeminiChat';

const AppContent: React.FC = () => {
  const location = useLocation();
  const [isDark, setIsDark] = useState(false);
  
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return localStorage.getItem('isAdminAuth') === 'true';
  });

  const [isCustomerAuthenticated, setIsCustomerAuthenticated] = useState(() => {
    return localStorage.getItem('isCustomerAuth') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('isAdminAuth', isAdminAuthenticated.toString());
  }, [isAdminAuthenticated]);

  useEffect(() => {
    localStorage.setItem('isCustomerAuth', isCustomerAuthenticated.toString());
  }, [isCustomerAuthenticated]);

  const isAdminPath = location.pathname.startsWith('/admin');
  const isEntryPath = location.pathname === '/';
  
  const hideNavPaths = ['/logout-confirm', '/cart', '/checkout', '/', '/admin/login', '/login', '/signup'];
  const showNav = !hideNavPaths.includes(location.pathname);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<EntryPage />} />
          <Route path="/admin/login" element={<AdminLoginPage onLogin={() => setIsAdminAuthenticated(true)} />} />
          <Route path="/login" element={<LoginPage onLogin={() => setIsCustomerAuthenticated(true)} />} />
          <Route path="/signup" element={<SignupPage onSignup={() => setIsCustomerAuthenticated(true)} />} />
          
          <Route path="/home" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:slug" element={<CategoryResultsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/cart" element={<CartPage />} />
          
          <Route 
            path="/checkout" 
            element={isCustomerAuthenticated ? <CheckoutPage /> : <Navigate to="/login?redirect=checkout" />} 
          />
          
          <Route path="/addresses" element={<AddressesPage />} />
          <Route path="/payment-methods" element={<PaymentMethodsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/logout-confirm" element={<LogoutConfirmPage onLogout={() => {
            setIsAdminAuthenticated(false);
            setIsCustomerAuthenticated(false);
          }} />} />
          
          <Route 
            path="/admin" 
            element={isAdminAuthenticated ? <AdminDashboard /> : <Navigate to="/admin/login" />} 
          />
          <Route 
            path="/admin/products" 
            element={isAdminAuthenticated ? <AdminProducts /> : <Navigate to="/admin/login" />} 
          />
          <Route 
            path="/admin/customers" 
            element={isAdminAuthenticated ? <AdminCustomers /> : <Navigate to="/admin/login" />} 
          />
          <Route 
            path="/admin/categories" 
            element={isAdminAuthenticated ? <AdminCategories /> : <Navigate to="/admin/login" />} 
          />
          <Route 
            path="/admin/shipping" 
            element={isAdminAuthenticated ? <AdminShipping /> : <Navigate to="/admin/login" />} 
          />
          <Route 
            path="/admin/banners" 
            element={isAdminAuthenticated ? <AdminBanners /> : <Navigate to="/admin/login" />} 
          />
          <Route 
            path="/admin/settings" 
            element={isAdminAuthenticated ? <AdminSettings /> : <Navigate to="/admin/login" />} 
          />
        </Routes>
      </div>
      
      {showNav && (isAdminPath ? <AdminBottomNav /> : <BottomNav />)}
      <ThemeToggle onToggle={() => setIsDark(!isDark)} isDark={isDark} />
      {(!isAdminPath && !isEntryPath) && <GeminiChat />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <AppContent />
      </Router>
    </CartProvider>
  );
};

export default App;
