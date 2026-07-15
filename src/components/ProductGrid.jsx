import React from 'react';
import { Sparkles, ArrowRight, SearchX } from 'lucide-react';
import ProductCard from './ProductCard';
import { useApp } from '../context/AppContext';

export default function ProductGrid() {
  const { products, activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useApp();

  const filteredProducts = (products || []).filter((product) => {
    // Filter by Category
    const matchesCategory =
      !activeCategory ||
      activeCategory === 'All' ||
      activeCategory === 'All Products' ||
      product.category === activeCategory;

    // Filter by Search Query
    const query = (searchQuery || '').trim().toLowerCase();
    const matchesSearch =
      !query ||
      (product.name && product.name.toLowerCase().includes(query)) ||
      (product.brand && product.brand.toLowerCase().includes(query)) ||
      (product.category && product.category.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <section style={{ marginBottom: '60px' }}>
      {/* Header with Title and "View All" Link */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Sparkles size={20} color="#C5A059" />
            <h2
              style={{
                fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                fontSize: '1.75rem',
                fontWeight: 700,
                color: '#111111',
                letterSpacing: '-0.01em'
              }}
            >
              Special Offers
            </h2>
          </div>
          <p className="text-muted" style={{ fontSize: '0.925rem' }}>
            {activeCategory && activeCategory !== 'All'
              ? `Displaying ${filteredProducts.length} items in ${activeCategory}`
              : 'Curated luxury fragrances handcrafted for distinct moments'}
          </p>
        </div>

        <button
          onClick={() => {
            setActiveCategory('All');
            setSearchQuery('');
          }}
          style={{
            background: 'none',
            border: 'none',
            color: '#111111',
            fontWeight: 600,
            fontSize: '0.925rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
            padding: '6px 12px',
            borderRadius: '9999px',
            transition: 'all 0.2s ease'
          }}
          className="view-all-link"
        >
          View All
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Product Cards Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '24px'
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '56px 24px',
            textAlign: 'center',
            border: '1px solid var(--border-light, #E8E3DC)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#FAF7F4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#7A7570'
            }}
          >
            <SearchX size={32} />
          </div>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                fontSize: '1.3rem',
                fontWeight: 600,
                marginBottom: '6px',
                color: '#111111'
              }}
            >
              No Fragrances Found
            </h3>
            <p className="text-muted" style={{ maxWidth: '400px', fontSize: '0.925rem' }}>
              We couldn't find any items matching "{searchQuery || activeCategory}". Try searching
              for another note or clear your active category filters.
            </p>
          </div>
          <button onClick={handleResetFilters} className="btn-secondary">
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
