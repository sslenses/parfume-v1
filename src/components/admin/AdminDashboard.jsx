import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';
import {
  DollarSign,
  ShoppingBag,
  Sparkles,
  Layers,
  ShieldCheck,
  Package,
  Boxes,
  Activity
} from 'lucide-react';

export default function AdminDashboard() {
  const { orders, products, formatPrice } = useApp();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'products'

  // Calculate Key Operational Metrics
  const totalRevenue = orders.reduce((sum, ord) => sum + (ord.total || 0), 0);
  const totalOrdersCount = orders.length;

  // Count custom formulas across all placed orders
  const customFormulasCount = orders.reduce((sum, ord) => {
    const customItemsInOrder = (ord.items || []).filter(
      (item) => item.customFormula || item.product?.category === 'Custom'
    ).length;
    return sum + customItemsInOrder;
  }, 0);

  // Total stock inventory across all products
  const totalStockCount = products.reduce((sum, prod) => sum + (prod.stock || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingBottom: '40px' }}>
      {/* Admin Operations Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          backgroundColor: '#FFFFFF',
          padding: '24px 28px',
          borderRadius: '24px',
          border: '1px solid var(--border-light, #E8E3DC)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.02)'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '9999px',
                backgroundColor: '#111111',
                color: '#C5A059',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              <ShieldCheck size={14} /> Haute Parfumerie Control
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 10px',
                borderRadius: '9999px',
                backgroundColor: '#EAF5ED',
                color: '#2D6A4F',
                fontSize: '0.75rem',
                fontWeight: 600
              }}
            >
              <Activity size={12} /> Live Sync
            </span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 700, margin: 0, color: '#111111' }}>
            Atelier Operations & Admin Dashboard
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-muted, #7A7570)' }}>
            Real-time fulfillment tracking, custom formula blending queue, and luxury catalog management.
          </p>
        </div>

        {/* System Time / Status pill */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: '#7A7570', fontWeight: 500 }}>
            Curated Atelier Workstation
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111111', marginTop: '2px' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Revenue & Analytics Metric Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '18px'
        }}
      >
        {/* Metric 1: Total Revenue */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '20px 24px',
            border: '1px solid var(--border-light, #E8E3DC)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              backgroundColor: '#FEF3C7',
              color: '#D97706',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <DollarSign size={24} />
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#7A7570', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total Gross Revenue
            </span>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', color: '#111111', marginTop: '2px' }}>
              {formatPrice(totalRevenue)}
            </div>
          </div>
        </div>

        {/* Metric 2: Total Orders Count */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '20px 24px',
            border: '1px solid var(--border-light, #E8E3DC)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              backgroundColor: '#E0F2FE',
              color: '#0369A1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <ShoppingBag size={24} />
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#7A7570', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total Customer Orders
            </span>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', color: '#111111', marginTop: '2px' }}>
              {totalOrdersCount} Orders
            </div>
          </div>
        </div>

        {/* Metric 3: Custom Formulations Count */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '20px 24px',
            border: '1px solid var(--border-light, #E8E3DC)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              backgroundColor: '#EDE9FE',
              color: '#6D28D9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Sparkles size={24} />
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#7A7570', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Custom Formulations
            </span>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', color: '#111111', marginTop: '2px' }}>
              {customFormulasCount} Blends
            </div>
          </div>
        </div>

        {/* Metric 4: Stock Inventory Count */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '20px 24px',
            border: '1px solid var(--border-light, #E8E3DC)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              backgroundColor: '#EAF5ED',
              color: '#2D6A4F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Boxes size={24} />
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#7A7570', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Stock Inventory Units
            </span>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', color: '#111111', marginTop: '2px' }}>
              {totalStockCount} Units
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderBottom: '2px solid #E8E3DC',
          paddingBottom: '2px'
        }}
      >
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            fontSize: '0.95rem',
            fontWeight: 700,
            cursor: 'pointer',
            border: 'none',
            borderBottom: activeTab === 'orders' ? '3px solid #111111' : '3px solid transparent',
            backgroundColor: 'transparent',
            color: activeTab === 'orders' ? '#111111' : '#7A7570',
            transition: 'all 0.2s ease',
            marginBottom: '-4px'
          }}
        >
          <Package size={18} color={activeTab === 'orders' ? '#111111' : '#7A7570'} />
          <span>Order Fulfillment Management</span>
          <span
            style={{
              backgroundColor: activeTab === 'orders' ? '#111111' : '#E8E3DC',
              color: activeTab === 'orders' ? '#FFFFFF' : '#555555',
              fontSize: '0.75rem',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '2px 8px'
            }}
          >
            {orders.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            fontSize: '0.95rem',
            fontWeight: 700,
            cursor: 'pointer',
            border: 'none',
            borderBottom: activeTab === 'products' ? '3px solid #111111' : '3px solid transparent',
            backgroundColor: 'transparent',
            color: activeTab === 'products' ? '#111111' : '#7A7570',
            transition: 'all 0.2s ease',
            marginBottom: '-4px'
          }}
        >
          <Layers size={18} color={activeTab === 'products' ? '#111111' : '#7A7570'} />
          <span>Product Catalog Inventory</span>
          <span
            style={{
              backgroundColor: activeTab === 'products' ? '#111111' : '#E8E3DC',
              color: activeTab === 'products' ? '#FFFFFF' : '#555555',
              fontSize: '0.75rem',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '2px 8px'
            }}
          >
            {products.length}
          </span>
        </button>
      </div>

      {/* Render Active Tab Component */}
      {activeTab === 'orders' ? <AdminOrders /> : <AdminProducts />}
    </div>
  );
}
