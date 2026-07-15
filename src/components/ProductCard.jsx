import React, { useState } from 'react';
import { Heart, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { setSelectedProduct, setIsDetailOpen, addToCart, formatPrice, t } = useApp();
  const [isFavorite, setIsFavorite] = useState(false);

  const handleCardClick = () => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1, product.volume || '100ml');
  };

  return (
    <div
      onClick={handleCardClick}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '18px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)',
        border: '1px solid #E8E3DC',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        position: 'relative',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        height: '100%'
      }}
      className="product-card card-hover"
    >
      {/* Top Card Bar: Brand Badge & Wishlist Toggle */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
          zIndex: 2
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#333333',
              backgroundColor: '#FAF7F4',
              padding: '4px 10px',
              borderRadius: '9999px',
              border: '1px solid #E8E3DC'
            }}
          >
            {product.brand || 'Bespoke'}
          </span>
          {product.rating && (
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#111111',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px'
              }}
            >
              <Star size={12} fill="#C5A059" color="#C5A059" />
              {product.rating}
            </span>
          )}
        </div>

        <button
          onClick={handleWishlistClick}
          aria-label="Add to wishlist"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            backgroundColor: isFavorite ? '#FDF0ED' : '#FFFFFF',
            border: isFavorite ? '1px solid #FDF0ED' : '1px solid #E8E3DC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
          }}
        >
          <Heart
            size={16}
            fill={isFavorite ? '#B9381E' : 'transparent'}
            color={isFavorite ? '#B9381E' : '#666666'}
          />
        </button>
      </div>

      {/* Center Product Image Box */}
      <div
        style={{
          width: '100%',
          height: '190px',
          borderRadius: '16px',
          overflow: 'hidden',
          backgroundColor: '#FAF7F4',
          marginBottom: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px'
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            maxHeight: '100%',
            maxWidth: '100%',
            objectFit: 'contain',
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
      </div>

      {/* Bottom Text & Price / Add Button (Matching Mockup) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {/* Subdued Dark Title (Matching "Eaude Toile.." style in image) */}
        <h3
          style={{
            fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
            fontSize: '0.975rem',
            fontWeight: 600,
            color: '#444444',
            lineHeight: 1.3,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {product.name}
        </h3>

        {/* High Contrast Price & Quick Add Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '2px'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
              fontSize: '1.2rem',
              fontWeight: 800,
              color: '#111111'
            }}
          >
            {formatPrice(product.price)}
          </span>

          <button
            onClick={handleAddToCart}
            className="btn-primary"
            style={{
              padding: '8px 14px',
              fontSize: '0.8rem',
              borderRadius: '9999px',
              backgroundColor: '#111111',
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)'
            }}
          >
            <Plus size={14} color="#FFFFFF" />
            <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{t('addToCart')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
