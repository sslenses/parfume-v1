import React from 'react';
import Navbar from './components/Navbar';
import HeroOnboarding from './components/HeroOnboarding';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import ScentBlender from './components/ScentBlender';
import ProductDetailModal from './components/ProductDetailModal';
import UserProfileModal from './components/UserProfileModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import ScentConciergeModal from './components/ScentConciergeModal';
import AdminDashboard from './components/admin/AdminDashboard';
import MobileBottomNav from './components/MobileBottomNav';
import { useApp } from './context/AppContext';

export default function App() {
  const { viewMode } = useApp();

  return (
    <div style={{ minHeight: '100vh', padding: '24px 24px 80px', maxWidth: '1280px', margin: '0 auto' }}>
      <Navbar />

      {viewMode === 'customer' ? (
        <main className="storefront-container">
          <HeroOnboarding />
          <CategoryFilter />
          <ProductGrid />
          <ScentBlender />
          <ProductDetailModal />
          <MobileBottomNav />
        </main>
      ) : (
        <main className="admin-container">
          <AdminDashboard />
        </main>
      )}

      <UserProfileModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderConfirmationModal />
      <ScentConciergeModal />
    </div>
  );
}
