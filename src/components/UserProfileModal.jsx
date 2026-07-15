import React, { useState } from 'react';
import { X, User, Package, Heart, Sparkles, Shield, MapPin, CreditCard, ChevronRight, Clock, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function UserProfileModal() {
  const { isProfileOpen, setIsProfileOpen, orders, toggleViewMode, viewMode, formatPrice } = useApp();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'formulas', 'membership'

  if (!isProfileOpen) return null;

  // Sample user profile info
  const user = {
    name: 'Eleanor Vance',
    email: 'eleanor.vance@atelier-parfume.com',
    tier: 'Gold Parfumier VIP',
    points: 1450,
    memberSince: 'October 2024',
    address: 'Grand Indonesia Penthouse 14B, Central Jakarta'
  };

  // Saved custom formulations
  const savedFormulas = [
    {
      id: 'formula-1',
      name: 'Nuit De Velvet',
      top: 'Pink Pepper',
      heart: 'Damask Rose',
      base: 'Bourbon Vanilla',
      created: '12 Jan 2026',
      price: '$189.00'
    },
    {
      id: 'formula-2',
      name: 'Solar Citrus Elixir',
      top: 'Wild Lemon',
      heart: 'Orange Blossom',
      base: 'Sandalwood',
      created: '04 Dec 2025',
      price: '$149.00'
    }
  ];

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.65)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      onClick={() => setIsProfileOpen(false)}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          backgroundColor: '#FFFFFF',
          borderRadius: '32px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111111 0%, #2A2624 100%)',
            color: '#FFFFFF',
            padding: '28px 28px 24px',
            position: 'relative'
          }}
        >
          <button
            type="button"
            onClick={() => setIsProfileOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#FFFFFF',
              transition: 'all 0.2s ease'
            }}
          >
            <X size={20} color="#FFFFFF" />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: '#FAF7F4',
                color: '#111111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '1.4rem',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
              }}
            >
              EV
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
                  {user.name}
                </h2>
                <span
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    padding: '2px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.04em'
                  }}
                >
                  {user.tier}
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)', margin: '4px 0 0' }}>
                {user.email} • Member since {user.memberSince}
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginTop: '20px',
              paddingTop: '16px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div style={{ flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '10px 14px' }}>
              <div style={{ fontSize: '0.725rem', color: 'rgba(255, 255, 255, 0.65)' }}>Scent Rewards</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <Award size={16} color="#E5C158" /> {user.points} pts
              </div>
            </div>

            <div style={{ flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '10px 14px' }}>
              <div style={{ fontSize: '0.725rem', color: 'rgba(255, 255, 255, 0.65)' }}>Total Orders</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <Package size={16} color="#FFFFFF" /> {orders.length} Orders
              </div>
            </div>

            <div style={{ flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '10px 14px' }}>
              <div style={{ fontSize: '0.725rem', color: 'rgba(255, 255, 255, 0.65)' }}>Bespoke Blends</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <Sparkles size={16} color="#FFFFFF" /> {savedFormulas.length} Saved
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid #EAE6E1',
            backgroundColor: '#FAF7F4',
            padding: '4px 20px 0'
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '12px 16px',
              border: 'none',
              background: 'none',
              fontWeight: activeTab === 'orders' ? 700 : 500,
              color: activeTab === 'orders' ? '#111111' : '#7A7570',
              borderBottom: activeTab === 'orders' ? '2px solid #111111' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Package size={16} /> My Orders ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('formulas')}
            style={{
              padding: '12px 16px',
              border: 'none',
              background: 'none',
              fontWeight: activeTab === 'formulas' ? 700 : 500,
              color: activeTab === 'formulas' ? '#111111' : '#7A7570',
              borderBottom: activeTab === 'formulas' ? '2px solid #111111' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Sparkles size={16} /> Custom Formulas
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('membership')}
            style={{
              padding: '12px 16px',
              border: 'none',
              background: 'none',
              fontWeight: activeTab === 'membership' ? 700 : 500,
              color: activeTab === 'membership' ? '#111111' : '#7A7570',
              borderBottom: activeTab === 'membership' ? '2px solid #111111' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Shield size={16} /> VIP Privileges
          </button>
        </div>

        {/* Tab Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {/* Tab 1: Orders History */}
          {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 8px', color: '#111111' }}>
                Order History & Real-time Fulfillment Tracking
              </h3>

              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#7A7570' }}>
                  <Package size={40} color="#CCCCCC" style={{ marginBottom: '12px' }} />
                  <p style={{ margin: 0, fontWeight: 500 }}>No orders placed yet.</p>
                </div>
              ) : (
                orders.map((ord) => (
                  <div
                    key={ord.id}
                    style={{
                      border: '1px solid #EAE6E1',
                      borderRadius: '20px',
                      padding: '16px 20px',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.02)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <div>
                        <span style={{ fontWeight: 700, color: '#111111', fontSize: '0.95rem' }}>{ord.id}</span>
                        <span style={{ fontSize: '0.8rem', color: '#7A7570', marginLeft: '12px' }}>
                          {new Date(ord.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <span
                        style={{
                          backgroundColor: ord.status === 'Delivered' ? '#E6F4EA' : ord.status === 'Shipped' ? '#E8F0FE' : '#FEF7E0',
                          color: ord.status === 'Delivered' ? '#137333' : ord.status === 'Shipped' ? '#1A73E8' : '#B06000',
                          padding: '4px 12px',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: 700
                        }}
                      >
                        {ord.status}
                      </span>
                    </div>

                    <div style={{ borderTop: '1px dashed #EAE6E1', paddingTop: '12px', marginBottom: '12px' }}>
                      {ord.items.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                          <span style={{ color: '#111111', fontWeight: 600 }}>
                            {item.quantity}x {item.product.name} ({item.volume})
                          </span>
                          <span style={{ color: '#111111', fontWeight: 700 }}>
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #FAF7F4', paddingTop: '10px' }}>
                      <span style={{ fontSize: '0.8rem', color: '#7A7570' }}>Payment: {ord.paymentMethod}</span>
                      <span style={{ fontSize: '1rem', fontWeight: 800, color: '#111111' }}>
                        Total: {formatPrice(ord.total)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 2: Custom Formulas */}
          {activeTab === 'formulas' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 8px', color: '#111111' }}>
                Saved Bespoke Fragrance Messages
              </h3>
              {savedFormulas.map((formula) => (
                <div
                  key={formula.id}
                  style={{
                    border: '1px solid #EAE6E1',
                    borderRadius: '20px',
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#FAF7F4'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '14px',
                        backgroundColor: '#111111',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Sparkles size={20} color="#FFFFFF" />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0, color: '#111111' }}>
                        "{formula.name}"
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: '#7A7570', margin: '4px 0 0' }}>
                        Notes: {formula.top} • {formula.heart} • {formula.base}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#111111' }}>{formula.price}</span>
                    <div style={{ fontSize: '0.75rem', color: '#7A7570', marginTop: '2px' }}>{formula.created}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: VIP Membership Privileges */}
          {activeTab === 'membership' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '20px', borderRadius: '20px', backgroundColor: '#FAF7F4', border: '1px solid #EAE6E1' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 8px', color: '#111111' }}>
                  Haute Parfumerie Gold Privilege Benefits
                </h4>
                <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '0.85rem', color: '#7A7570', lineHeight: 1.6 }}>
                  <li>Complimentary 10ml travel atomizer with every bespoke formulation</li>
                  <li>Early access to limited edition seasonal olfactory harvests</li>
                  <li>Personalized bottle engraving & wax seal customization</li>
                  <li>Direct concierge access to Atelier Perfumer Master</li>
                </ul>
              </div>

              {/* Admin Mode Quick Access Button */}
              <div
                style={{
                  marginTop: '12px',
                  padding: '16px 20px',
                  borderRadius: '20px',
                  border: '1px dashed #111111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#FFFFFF'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111111' }}>Atelier Operations Mode</div>
                  <div style={{ fontSize: '0.775rem', color: '#7A7570' }}>Switch to Admin Panel to manage orders & inventory</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen(false);
                    toggleViewMode();
                  }}
                  style={{
                    backgroundColor: '#111111',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '8px 16px',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {viewMode === 'customer' ? 'Go to Admin Panel' : 'Go to Storefront'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
