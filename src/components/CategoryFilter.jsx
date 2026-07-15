import React from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CategoryFilter() {
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useApp();

  const categoryList = [
    { id: 'All', name: 'All Collection', count: '58 now', icon: '✨' },
    { id: 'Rose', name: 'Rose', count: '11 now', icon: '🌹' },
    { id: 'Blossom', name: 'Blossom', count: '14 now', icon: '🌼' },
    { id: 'Woody', name: 'Woody', count: '9 now', icon: '🌲' },
    { id: 'Fresh', name: 'Fresh', count: '12 now', icon: '🌿' },
    { id: 'Amber', name: 'Amber', count: '7 now', icon: '🪵' },
    { id: 'Citrus', name: 'Citrus', count: '8 now', icon: '🍋' }
  ];

  return (
    <section style={{ marginBottom: '40px' }}>
      {/* Centered Heading Section (Matching Image Mockup) */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
            fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
            fontWeight: 800,
            color: '#111111',
            letterSpacing: '-0.02em',
            marginBottom: '8px'
          }}
        >
          Select Your Favorite Products
        </h2>
        <p
          style={{
            fontSize: '1rem',
            color: '#555555',
            fontWeight: 400
          }}
        >
          Find a wide variety of parfume products
        </p>
      </div>

      {/* Search Input & Filter Button Bar (Matching Image Mockup) */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          maxWidth: '680px',
          margin: '0 auto 36px'
        }}
      >
        {/* Rounded White Search Bar */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '14px 20px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)',
            border: '1px solid #E8E3DC'
          }}
        >
          <Search size={20} color="#666666" style={{ flexShrink: 0 }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find your parfume"
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              backgroundColor: 'transparent',
              fontSize: '0.975rem',
              fontFamily: 'var(--font-body)',
              color: '#111111',
              fontWeight: 500
            }}
          />
        </div>

        {/* Black Filter Squircle Action Button */}
        <button
          type="button"
          aria-label="Filter options"
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '18px',
            backgroundColor: '#111111',
            color: '#FFFFFF',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
            transition: 'transform 0.2s ease, background-color 0.2s ease',
            flexShrink: 0
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2A2A2A')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#111111')}
        >
          <SlidersHorizontal size={22} color="#FFFFFF" />
        </button>
      </div>

      {/* Categories Subheading */}
      <h3
        style={{
          fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
          fontSize: '1.25rem',
          fontWeight: 700,
          color: '#111111',
          marginBottom: '16px'
        }}
      >
        Categories
      </h3>

      {/* Horizontal Category Cards Grid / Scroll Row */}
      <div
        style={{
          display: 'flex',
          gap: '14px',
          overflowX: 'auto',
          paddingBottom: '8px',
          scrollBehavior: 'smooth',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}
      >
        {categoryList.map((cat) => {
          const isSelected = activeCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                backgroundColor: isSelected ? '#111111' : '#FFFFFF',
                borderRadius: '20px',
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: isSelected
                  ? '0 12px 28px rgba(0, 0, 0, 0.18)'
                  : '0 8px 24px rgba(0, 0, 0, 0.03)',
                border: isSelected ? '1px solid #111111' : '1px solid #E8E3DC',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                flexShrink: 0,
                minWidth: '150px'
              }}
              className="card-hover"
            >
              {/* Left Emoji/Icon Box */}
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: isSelected ? '#222222' : '#FAF7F4',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem',
                  flexShrink: 0
                }}
              >
                {cat.icon}
              </div>

              {/* Text Column */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: isSelected ? '#FFFFFF' : '#111111',
                    lineHeight: 1.2
                  }}
                >
                  {cat.name}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: isSelected ? '#D5CEC4' : '#555555',
                    marginTop: '2px'
                  }}
                >
                  {cat.count}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
