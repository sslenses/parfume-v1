import React, { useState } from 'react';
import { Home, Search, Sparkles, ShoppingBag, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function MobileBottomNav() {
  const { setIsCartOpen, setIsProfileOpen, cart } = useApp();
  const [activeTab, setActiveTab] = useState('search');

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      action: () => setActiveTab('home')
    },
    {
      id: 'search',
      label: 'Search',
      icon: Search,
      action: () => {
        setActiveTab('search');
        const searchEl = document.getElementById('search-filter-section') || document.getElementById('catalog');
        if (searchEl) searchEl.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'imagine',
      label: 'Imagine',
      icon: Sparkles,
      action: () => {
        setActiveTab('imagine');
        const blenderEl = document.getElementById('custom-blender');
        if (blenderEl) blenderEl.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'message',
      label: 'Bag',
      icon: ShoppingBag,
      action: () => {
        setActiveTab('message');
        setIsCartOpen(true);
      }
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      action: () => {
        setActiveTab('profile');
        setIsProfileOpen(true);
      }
    }
  ];

  return (
    <div
      className="mobile-bottom-nav"
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 32px)',
        maxWidth: '430px',
        backgroundColor: '#FFFFFF',
        borderRadius: '32px',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.12), 0 6px 18px rgba(0, 0, 0, 0.04)',
        border: '1px solid #EAE6E1',
        padding: '10px 14px 12px',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        zIndex: 900
      }}
    >
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            onClick={item.action}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              flex: 1,
              position: 'relative',
              userSelect: 'none'
            }}
          >
            {/* Active Protruding Circle vs Inactive Icon */}
            {isActive ? (
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  color: '#111111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(0, 0, 0, 0.04)',
                  border: '1px solid #EAE6E1',
                  transform: 'translateY(-20px)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <Icon size={22} color="#111111" strokeWidth={2.2} />
                {item.id === 'message' && cart && cart.length > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '0px',
                      right: '0px',
                      backgroundColor: '#111111',
                      color: '#FFFFFF',
                      fontSize: '0.6rem',
                      fontWeight: 800,
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid #FFFFFF'
                    }}
                  >
                    {cart.length}
                  </span>
                )}
              </div>
            ) : (
              <div
                style={{
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={22} color="#7A7570" strokeWidth={1.8} />
                {item.id === 'message' && cart && cart.length > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '0px',
                      right: '-6px',
                      backgroundColor: '#111111',
                      color: '#FFFFFF',
                      fontSize: '0.575rem',
                      fontWeight: 800,
                      width: '15px',
                      height: '15px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {cart.length}
                  </span>
                )}
              </div>
            )}

            {/* Label Text */}
            <span
              style={{
                fontSize: '0.725rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#111111' : '#7A7570',
                marginTop: isActive ? '-14px' : '4px',
                transition: 'all 0.2s ease',
                lineHeight: 1,
                letterSpacing: isActive ? '-0.01em' : 'normal'
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
