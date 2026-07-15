import React from 'react';
import { Sparkles, Search, ShoppingBag, Shield, Store, User, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const {
    searchQuery,
    setSearchQuery,
    cart,
    setIsCartOpen,
    setIsProfileOpen,
    viewMode,
    toggleViewMode,
    currency,
    setCurrency,
    language,
    setLanguage,
    t
  } = useApp();

  const totalItems = cart ? cart.reduce((acc, item) => acc + (item.quantity || 1), 0) : 0;

  return (
    <header
      style={{
        position: 'sticky',
        top: '16px',
        zIndex: 100,
        marginBottom: '28px'
      }}
    >
      <nav
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid #E8E3DC',
          borderRadius: '24px',
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.04), 0 2px 6px rgba(0, 0, 0, 0.02)',
          maxWidth: '100%'
        }}
      >
        {/* Left: Brand Identity Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            userSelect: 'none',
            flexShrink: 0
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '12px',
              backgroundColor: '#111111',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Sparkles size={18} color="#9A782E" />
          </div>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                fontWeight: 800,
                fontSize: '1.05rem',
                letterSpacing: '0.06em',
                color: '#111111',
                lineHeight: 1.1,
                display: 'block'
              }}
            >
              PARFUME.CO
            </span>
            <span
              style={{
                display: 'block',
                fontSize: '0.625rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#666666',
                fontWeight: 600
              }}
            >
              {t('brandSubtitle')}
            </span>
          </div>
        </div>

        {/* Center: Search Bar (Desktop View) */}
        <div className="navbar-search">
          <Search
            size={16}
            color="#666666"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none'
            }}
          />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              height: '38px',
              padding: '0 16px 0 38px',
              borderRadius: '9999px',
              border: '1px solid #E8E3DC',
              backgroundColor: '#FAF7F4',
              fontSize: '0.85rem',
              color: '#111111',
              outline: 'none',
              transition: 'all 0.2s ease',
              fontFamily: 'var(--font-body)'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#9A782E';
              e.target.style.backgroundColor = '#FFFFFF';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#E8E3DC';
              e.target.style.backgroundColor = '#FAF7F4';
            }}
          />
        </div>

        {/* Right: Actions (Desktop Pills vs Mobile Round Search Button) */}
        <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          {/* Mobile View: Round Search Button Icon (Matching Screen 1 Mockup) */}
          <button
            type="button"
            className="navbar-mobile-search-btn"
            aria-label="Search Fragrances"
            onClick={() => {
              const filterEl = document.getElementById('search-filter-section') || document.getElementById('catalog');
              if (filterEl) {
                filterEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#FAF7F4',
              border: '1px solid #E8E3DC',
              color: '#111111',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.2s ease'
            }}
          >
            <Search size={18} color="#111111" />
          </button>

          {/* Desktop View: Unified Pills (Language/Currency Switchers, Profile, Storefront/Admin & Cart) */}
          <div className="navbar-desktop-actions">
            {/* Language Selector Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                height: '38px',
                padding: '0 10px 0 12px',
                borderRadius: '9999px',
                border: '1px solid #E8E3DC',
                backgroundColor: '#FAF7F4',
                fontSize: '0.825rem',
                fontWeight: 600,
                color: '#111111',
                fontFamily: 'var(--font-heading)',
                cursor: 'pointer'
              }}
            >
              <Globe size={14} color="#111111" />
              <select
                aria-label="Language Selector"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  color: '#111111',
                  outline: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                <option value="ID">ID</option>
                <option value="EN">EN</option>
              </select>
            </div>

            {/* Currency Selector Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '38px',
                padding: '0 12px',
                borderRadius: '9999px',
                border: '1px solid #E8E3DC',
                backgroundColor: '#FAF7F4',
                fontSize: '0.825rem',
                fontWeight: 600,
                color: '#111111',
                fontFamily: 'var(--font-heading)',
                cursor: 'pointer'
              }}
            >
              <select
                aria-label="Currency Selector"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  color: '#111111',
                  outline: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                <option value="IDR">IDR (Rp)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>

            {/* User Profile Dashboard Pill */}
            <button
              type="button"
              onClick={() => setIsProfileOpen(true)}
              title="User Account & Dashboard"
              style={{
                height: '38px',
                padding: '0 14px',
                borderRadius: '9999px',
                border: '1px solid #E8E3DC',
                backgroundColor: '#FAF7F4',
                color: '#111111',
                fontSize: '0.85rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.borderColor = '#111111';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FAF7F4';
                e.currentTarget.style.borderColor = '#E8E3DC';
              }}
            >
              <User size={16} color="#111111" />
              <span style={{ color: '#111111', fontWeight: 600 }}>{t('myAccount')}</span>
            </button>

            {/* View Mode Toggle Pill */}
            <button
              type="button"
              onClick={toggleViewMode}
              title="Switch View Mode"
              style={{
                height: '38px',
                padding: '0 16px',
                borderRadius: '9999px',
                border: '1px solid #E8E3DC',
                backgroundColor: '#FAF7F4',
                color: '#111111',
                fontSize: '0.85rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.borderColor = '#9A782E';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FAF7F4';
                e.currentTarget.style.borderColor = '#E8E3DC';
              }}
            >
              {viewMode === 'admin' ? (
                <>
                  <Shield size={15} color="#9A782E" />
                  <span style={{ color: '#111111', fontWeight: 600 }}>{t('adminPanel')}</span>
                </>
              ) : (
                <>
                  <Store size={15} color="#111111" />
                  <span style={{ color: '#111111', fontWeight: 600 }}>{t('storefront')}</span>
                </>
              )}
            </button>

            {/* Cart Pill Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              style={{
                height: '38px',
                padding: '0 18px',
                borderRadius: '9999px',
                border: 'none',
                backgroundColor: '#111111',
                color: '#FFFFFF',
                fontSize: '0.85rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2A2A2A')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#111111')}
            >
              <ShoppingBag size={16} color="#FFFFFF" />
              <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{t('cart')}</span>
              {totalItems > 0 && (
                <span
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#111111',
                    fontWeight: 800,
                    fontSize: '0.725rem',
                    borderRadius: '9999px',
                    minWidth: '18px',
                    height: '18px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 5px'
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
