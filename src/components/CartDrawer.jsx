import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    promoDiscount,
    applyPromo,
    setIsCheckoutOpen,
    formatPrice,
    t
  } = useApp();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isCartOpen) return null;

  const totalItemsCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price || 0) * (item.quantity || 1), 0);
  const discountAmount = subtotal * (promoDiscount || 0);
  const shippingCost = subtotal > 100 || cart.length === 0 ? 0 : 15.00;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    if (!promoInput.trim()) return;

    const success = applyPromo(promoInput);
    if (success) {
      setPromoSuccess('LUXURY10 applied (10% OFF)');
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code. Try LUXURY10');
    }
  };

  const handleExploreFragrances = () => {
    setIsCartOpen(false);
    const catalogEl = document.getElementById('catalog') || document.querySelector('.product-grid') || document.querySelector('.storefront-container');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
        animation: 'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.45)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          cursor: 'pointer'
        }}
      />

      {/* Slide-over Drawer Panel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          backgroundColor: '#FFFFFF',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1001,
          animation: 'slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideLeft {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>

        {/* Header */}
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--border-light, #E8E3DC)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Shopping Bag</h3>
            <span
              style={{
                backgroundColor: 'var(--accent-gold-light, #F7F3EB)',
                color: 'var(--accent-gold, #C5A059)',
                fontWeight: 600,
                fontSize: '0.8rem',
                padding: '3px 10px',
                borderRadius: '9999px',
                border: '1px solid var(--border-accent, #D5CEC4)'
              }}
            >
              {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#111111',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F3EFEA')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Body */}
        {cart.length === 0 ? (
          /* Empty Cart View */
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 24px',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-card-subtle, #FAF7F4)',
                border: '1px solid var(--border-light, #E8E3DC)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-gold, #C5A059)',
                marginBottom: '20px'
              }}
            >
              <ShoppingBag size={36} strokeWidth={1.5} />
            </div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px', color: '#111111' }}>
              Your bag is empty
            </h4>
            <p className="text-muted" style={{ fontSize: '0.9rem', maxWidth: '280px', marginBottom: '24px', lineHeight: 1.5 }}>
              Discover our haute perfumerie collection or craft your unique bespoke scent formula.
            </p>
            <button onClick={handleExploreFragrances} className="btn-primary" style={{ padding: '12px 28px' }}>
              <span>Explore Fragrances</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    padding: '16px',
                    borderRadius: '20px',
                    backgroundColor: 'var(--bg-card-subtle, #FAF7F4)',
                    border: '1px solid var(--border-light, #E8E3DC)',
                    position: 'relative'
                  }}
                >
                  {/* Photo */}
                  <div
                    style={{
                      width: '72px',
                      height: '84px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      backgroundColor: '#FFFFFF',
                      flexShrink: 0,
                      border: '1px solid var(--border-light, #E8E3DC)'
                    }}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#111111', margin: 0, lineHeight: 1.3 }}>
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-muted, #7A7570)',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'color 0.2s'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = '#B9381E')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted, #7A7570)')}
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #7A7570)', marginTop: '4px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <span>{item.product.category || 'Luxury'}</span>
                        <span>•</span>
                        <span>{item.volume || '100ml'}</span>
                      </div>

                      {/* Custom Formula Notes */}
                      {item.customFormula && (
                        <div
                          style={{
                            marginTop: '8px',
                            padding: '8px 10px',
                            backgroundColor: '#FFFFFF',
                            borderRadius: '8px',
                            border: '1px dashed var(--border-accent, #D5CEC4)',
                            fontSize: '0.75rem',
                            color: '#111111'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: 'var(--accent-gold, #C5A059)', marginBottom: '2px' }}>
                            <Sparkles size={12} />
                            <span>Bespoke Formula Summary</span>
                          </div>
                          <div>Top: {item.customFormula.topNote || 'Default'}</div>
                          <div>Heart: {item.customFormula.heartNote || 'Default'}</div>
                          <div>Base: {item.customFormula.baseNote || 'Default'}</div>
                        </div>
                      )}
                    </div>

                    {/* Price and Qty controls */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#111111' }}>
                        {formatPrice(item.product.price || 0)}
                      </span>

                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid var(--border-light, #E8E3DC)',
                          borderRadius: '9999px',
                          padding: '2px'
                        }}
                      >
                        <button
                          onClick={() => updateCartQty(item.id, -1)}
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: 'transparent',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#111111'
                          }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, padding: '0 8px', minWidth: '24px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQty(item.id, 1)}
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: 'transparent',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#111111'
                          }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary & Action */}
            <div
              style={{
                padding: '20px 24px 28px',
                borderTop: '1px solid var(--border-light, #E8E3DC)',
                backgroundColor: '#FFFFFF'
              }}
            >
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <Tag
                      size={14}
                      style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-muted, #7A7570)'
                      }}
                    />
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. LUXURY10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px 12px 8px 34px',
                        borderRadius: '9999px',
                        border: '1px solid var(--border-light, #E8E3DC)',
                        backgroundColor: 'var(--bg-card-subtle, #FAF7F4)',
                        fontSize: '0.825rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-secondary"
                    style={{ padding: '8px 16px', fontSize: '0.825rem' }}
                  >
                    Apply
                  </button>
                </div>

                {promoDiscount > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', color: '#2D6A4F', fontSize: '0.78rem', fontWeight: 500 }}>
                    <Check size={14} />
                    <span>LUXURY10 applied (10% discount)</span>
                  </div>
                )}
                {promoError && (
                  <div style={{ marginTop: '8px', color: '#B9381E', fontSize: '0.78rem' }}>
                    {promoError}
                  </div>
                )}
                {promoSuccess && promoDiscount === 0 && (
                  <div style={{ marginTop: '8px', color: '#2D6A4F', fontSize: '0.78rem' }}>
                    {promoSuccess}
                  </div>
                )}
              </form>

              {/* Price Breakdown */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted, #7A7570)' }}>
                  <span>Subtotal</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>{formatPrice(subtotal)}</span>
                </div>

                {promoDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2D6A4F' }}>
                    <span>Discount (10%)</span>
                    <span style={{ fontWeight: 500 }}>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted, #7A7570)' }}>
                  <span>Standard Delivery</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>
                    {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-light, #E8E3DC)',
                    marginTop: '4px'
                  }}
                >
                  <span style={{ fontSize: '1rem', fontWeight: 600, color: '#111111' }}>Total</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111111' }}>
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleProceedToCheckout}
                className="btn-primary"
                style={{ width: '100%', padding: '14px', fontSize: '0.95rem' }}
              >
                <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{t('proceedToCheckout')}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
