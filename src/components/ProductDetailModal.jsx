import React, { useState, useEffect } from 'react';
import { ChevronLeft, ShoppingBag, Heart, Plus, Star, Sparkles, Droplet } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductDetailModal() {
  const {
    isDetailOpen,
    setIsDetailOpen,
    selectedProduct,
    setSelectedProduct,
    addToCart,
    cart,
    setIsCartOpen,
    products,
    formatPrice,
    t
  } = useApp();

  const [selectedVolume, setSelectedVolume] = useState('100ml');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setSelectedVolume(selectedProduct.volume || '100ml');
      setIsFavorite(false);
    }
  }, [selectedProduct]);

  if (!isDetailOpen || !selectedProduct) return null;

  const handleClose = () => {
    setIsDetailOpen(false);
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, 1, selectedVolume);
  };

  const handleOpenCart = () => {
    setIsDetailOpen(false);
    setIsCartOpen(true);
  };

  // Find similar products in the same category
  const similarProducts = (products || []).filter(
    (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
  );

  const displaySimilar =
    similarProducts.length > 0
      ? similarProducts.slice(0, 4)
      : (products || []).filter((p) => p.id !== selectedProduct.id).slice(0, 4);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.45)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        animation: 'fadeIn 0.25s ease'
      }}
      onClick={handleClose}
    >
      {/* Modal Container Matching Screen 3 Mockup */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#EFECE6', // Warm Beige Background for top half
          borderRadius: '32px',
          width: '100%',
          maxWidth: '520px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.2)',
          position: 'relative',
          border: '1px solid #E8E3DC'
        }}
      >
        {/* Upper Beige Image Stage (Screen 3 Mockup) */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '270px',
            backgroundColor: '#EFECE6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px 16px 12px'
          }}
        >
          {/* Top Bar Navigation Actions (Back Chevron & Cart) */}
          <div
            style={{
              position: 'absolute',
              top: '16px',
              left: '20px',
              right: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              zIndex: 10
            }}
          >
            {/* Back Button */}
            <button
              onClick={handleClose}
              aria-label="Back"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'transparent',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronLeft size={24} color="#111111" />
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={handleOpenCart}
              aria-label="Open cart"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'transparent',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <ShoppingBag size={22} color="#111111" />
              {cart && cart.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    backgroundColor: '#111111',
                    color: '#FFFFFF',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {cart.length}
                </span>
              )}
            </button>
          </div>

          {/* Perfume Bottle Stage Image */}
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            style={{
              maxHeight: '220px',
              maxWidth: '85%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.12))'
            }}
          />
        </div>

        {/* Lower White Card Sheet Container (Screen 3 Mockup) */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '32px 32px 0 0',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            marginTop: '-16px',
            position: 'relative',
            zIndex: 2,
            boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.04)'
          }}
        >
          {/* Top Handle Indicator Bar */}
          <div
            style={{
              width: '40px',
              height: '4px',
              borderRadius: '999px',
              backgroundColor: '#E5E0D8',
              margin: '12px auto 8px'
            }}
          />

          {/* Scrollable Information Body */}
          <div
            style={{
              padding: '16px 24px 20px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px'
            }}
          >
            {/* Brand, Title & Price Header */}
            <div>
              <span
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#666666',
                  display: 'block',
                  marginBottom: '2px'
                }}
              >
                {selectedProduct.brand || 'Chanel'}
              </span>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline'
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    color: '#111111',
                    lineHeight: 1.15
                  }}
                >
                  {selectedProduct.name}
                </h2>
                <span
                  style={{
                    fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#111111'
                  }}
                >
                  {formatPrice(selectedProduct.price)}
                </span>
              </div>
            </div>

            {/* Description Paragraph (Screen 3 Formatting) */}
            <p
              style={{
                fontSize: '0.9rem',
                color: '#555555',
                lineHeight: 1.55,
                fontWeight: 400
              }}
            >
              {selectedProduct.description ||
                "N°5 L'EAU is the N°5 of today. A vibrant abstract floral under the banner of modernity, with freshness at its core."}
            </p>

            {/* Fragrance Notes Architecture */}
            <div
              style={{
                backgroundColor: '#FAF7F4',
                borderRadius: '16px',
                padding: '14px',
                border: '1px solid #E8E3DC',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} color="#9A782E" />
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111111' }}>
                  Olfactive Pyramid
                </h4>
              </div>

              {selectedProduct.topNotes && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem' }}>
                  <span style={{ fontWeight: 600, color: '#555555', width: '70px' }}>Top:</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>{selectedProduct.topNotes.join(', ')}</span>
                </div>
              )}
              {selectedProduct.heartNotes && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem' }}>
                  <span style={{ fontWeight: 600, color: '#555555', width: '70px' }}>Heart:</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>{selectedProduct.heartNotes.join(', ')}</span>
                </div>
              )}
              {selectedProduct.baseNotes && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem' }}>
                  <span style={{ fontWeight: 600, color: '#555555', width: '70px' }}>Base:</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>{selectedProduct.baseNotes.join(', ')}</span>
                </div>
              )}
            </div>

            {/* Volume Selection Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111111' }}>Volume:</span>
              {['50ml', '100ml'].map((vol) => {
                const isActive = selectedVolume === vol;
                return (
                  <button
                    key={vol}
                    onClick={() => setSelectedVolume(vol)}
                    style={{
                      padding: '6px 16px',
                      borderRadius: '9999px',
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 700 : 500,
                      cursor: 'pointer',
                      border: isActive ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: isActive ? '#111111' : '#FFFFFF',
                      color: isActive ? '#FFFFFF' : '#111111',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {vol}
                  </button>
                );
              })}
            </div>

            {/* "Similar this" Recommendations (Screen 3 Mockup) */}
            {displaySimilar.length > 0 && (
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: '#111111',
                    marginBottom: '10px'
                  }}
                >
                  Similar this
                </h4>

                <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
                  {displaySimilar.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedProduct(item)}
                      style={{
                        backgroundColor: '#FAF7F4',
                        borderRadius: '16px',
                        padding: '10px',
                        border: '1px solid #E8E3DC',
                        cursor: 'pointer',
                        textAlign: 'center',
                        width: '90px',
                        flexShrink: 0,
                        transition: 'all 0.2s ease'
                      }}
                      className="card-hover"
                    >
                      <div
                        style={{
                          height: '60px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '4px'
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Bottom Action Panel (Wishlist Heart + Add To Cart Pill) */}
          <div
            style={{
              padding: '16px 24px 20px',
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid #E8E3DC',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            {/* Wishlist Square Button (Screen 3 Mockup) */}
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              aria-label="Wishlist toggle"
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                backgroundColor: isFavorite ? '#FDF0ED' : '#FFFFFF',
                border: isFavorite ? '1px solid #FDF0ED' : '1px solid #D5CEC4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flexShrink: 0
              }}
            >
              <Heart
                size={20}
                fill={isFavorite ? '#B9381E' : 'transparent'}
                color={isFavorite ? '#B9381E' : '#555555'}
              />
            </button>

            {/* Black Pill Button: "+ Add To Cart" (Screen 3 Mockup) */}
            <button
              onClick={handleAddToCart}
              className="btn-primary"
              style={{
                flex: 1,
                height: '52px',
                fontSize: '0.95rem',
                fontWeight: 700,
                borderRadius: '16px',
                backgroundColor: '#111111',
                color: '#FFFFFF',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)'
              }}
            >
              <Plus size={18} color="#FFFFFF" />
              <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{t('addToCart')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
