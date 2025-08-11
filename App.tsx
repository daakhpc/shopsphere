
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminAddProductPage from './pages/admin/AdminAddProductPage';
import Header from './components/Header';
import { useAppContext } from './hooks/useAppContext';
import AdminLayout from './components/admin/AdminLayout';
import Notification from './components/Notification';

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAppContext();
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" />;
};


const App: React.FC = () => {
  const { notification } = useAppContext();

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        {notification && <Notification message={notification.message} type={notification.type} />}
        <Routes>
          <Route path="/*" element={<PublicApp />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/*" element={
            <AdminRoute>
              <AdminApp />
            </AdminRoute>
          } />
        </Routes>
      </div>
    </HashRouter>
  );
};

const PublicApp: React.FC = () => (
  <>
    <Header />
    <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/success" element={<OrderSuccessPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </main>
  </>
);

const AdminApp: React.FC = () => (
  <AdminLayout>
    <Routes>
      <Route path="/dashboard" element={<AdminDashboardPage />} />
      <Route path="/products" element={<AdminProductsPage />} />
      <Route path="/products/add" element={<AdminAddProductPage />} />
      <Route path="*" element={<Navigate to="/admin/dashboard" />} />
    </Routes>
  </AdminLayout>
);


export default App;
