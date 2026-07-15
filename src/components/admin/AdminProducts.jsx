import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Filter,
  Plus,
  X,
  Sparkles,
  Package,
  Image as ImageIcon,
  DollarSign,
  Tag,
  Layers,
  Check
} from 'lucide-react';

const CATEGORIES = ['All', 'Fresh', 'Blossom', 'Woody', 'Rose', 'Citrus', 'Amber', 'Custom'];

export default function AdminProducts() {
  const { products, addProduct, formatPrice } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Product Form State
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'Fresh',
    price: '',
    stock: '',
    volume: '100ml',
    description: '',
    image: '',
    topNotes: '',
    heartNotes: '',
    baseNotes: ''
  });

  const [formError, setFormError] = useState('');

  // Filtered products list
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.topNotes && product.topNotes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (product.heartNotes && product.heartNotes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (product.baseNotes && product.baseNotes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.brand.trim() || !formData.price) {
      setFormError('Please fill in required fields: Name, Brand, and Price.');
      return;
    }

    const newProductObj = {
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      category: formData.category,
      price: parseFloat(formData.price) || 0.0,
      stock: parseInt(formData.stock, 10) || 10,
      volume: formData.volume || '100ml',
      description: formData.description.trim() || 'Exquisite artisanal fragrance crafted with rare natural extracts.',
      image:
        formData.image.trim() ||
        'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
      topNotes: formData.topNotes ? formData.topNotes.split(',').map((s) => s.trim()).filter(Boolean) : ['Bergamot', 'Mandarin'],
      heartNotes: formData.heartNotes ? formData.heartNotes.split(',').map((s) => s.trim()).filter(Boolean) : ['Jasmine', 'Rose'],
      baseNotes: formData.baseNotes ? formData.baseNotes.split(',').map((s) => s.trim()).filter(Boolean) : ['Cedarwood', 'Amber']
    };

    addProduct(newProductObj);
    setIsAddModalOpen(false);
    setFormError('');
    setFormData({
      name: '',
      brand: '',
      category: 'Fresh',
      price: '',
      stock: '',
      volume: '100ml',
      description: '',
      image: '',
      topNotes: '',
      heartNotes: '',
      baseNotes: ''
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Action Bar: Search, Category Filter, and Add Button */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          backgroundColor: '#FFFFFF',
          padding: '16px 20px',
          borderRadius: '20px',
          border: '1px solid var(--border-light, #E8E3DC)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
        }}
      >
        {/* Left Search */}
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '380px' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#7A7570',
              pointerEvents: 'none'
            }}
          />
          <input
            type="text"
            placeholder="Search products, brands, or scent notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 38px',
              borderRadius: '9999px',
              border: '1px solid var(--border-light, #E8E3DC)',
              backgroundColor: 'var(--bg-card-subtle, #FAF7F4)',
              fontSize: '0.85rem',
              outline: 'none',
              fontFamily: 'inherit'
            }}
          />
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto' }}>
          <span style={{ fontSize: '0.8rem', color: '#7A7570', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Filter size={14} /> Category:
          </span>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: isActive ? '#111111' : 'var(--border-light, #E8E3DC)',
                  backgroundColor: isActive ? '#111111' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#111111',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Add Product Button */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn-primary"
          style={{
            padding: '10px 20px',
            fontSize: '0.85rem',
            backgroundColor: '#111111',
            gap: '8px'
          }}
        >
          <Plus size={16} />
          <span>Add New Perfume</span>
        </button>
      </div>

      {/* Inventory Products Table */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          border: '1px solid var(--border-light, #E8E3DC)',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.03)',
          overflow: 'hidden'
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
            <thead>
              <tr
                style={{
                  backgroundColor: 'var(--bg-card-subtle, #FAF7F4)',
                  borderBottom: '1px solid var(--border-light, #E8E3DC)'
                }}
              >
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Perfume & Brand</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Category</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Price</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Stock Level</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Olfactive Pyramid Notes</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '48px', textAlign: 'center', color: '#7A7570' }}>
                    <Package size={32} style={{ opacity: 0.4, marginBottom: '8px' }} />
                    <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>No perfumes found</p>
                    <span style={{ fontSize: '0.8rem' }}>Try modifying search term or select another category filter.</span>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((prod, idx) => {
                  const stockNum = prod.stock ?? 20;
                  let stockBadgeBg = '#EAF5ED';
                  let stockBadgeColor = '#2D6A4F';
                  let stockBadgeText = `${stockNum} in stock`;

                  if (stockNum < 15) {
                    stockBadgeBg = '#FDF0ED';
                    stockBadgeColor = '#B9381E';
                    stockBadgeText = `Low Stock (${stockNum})`;
                  } else if (stockNum < 25) {
                    stockBadgeBg = '#FCF5E5';
                    stockBadgeColor = '#9E6B00';
                    stockBadgeText = `${stockNum} units`;
                  }

                  return (
                    <tr
                      key={prod.id || idx}
                      style={{
                        borderBottom: idx === filteredProducts.length - 1 ? 'none' : '1px solid var(--border-light, #E8E3DC)',
                        transition: 'background-color 0.15s ease'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FCFAF7')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
                    >
                      {/* Product Image & Info */}
                      <td style={{ padding: '16px 20px', verticalAlign: 'middle' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                          <img
                            src={prod.image}
                            alt={prod.name}
                            style={{
                              width: '52px',
                              height: '52px',
                              borderRadius: '12px',
                              objectFit: 'cover',
                              border: '1px solid #E8E3DC',
                              backgroundColor: '#FAF7F4'
                            }}
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80';
                            }}
                          />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.925rem', color: '#111111' }}>
                              {prod.name}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: '#7A7570', marginTop: '2px' }}>
                              {prod.brand} • {prod.volume || '100ml'}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td style={{ padding: '16px 20px', verticalAlign: 'middle' }}>
                        <span
                          style={{
                            padding: '4px 10px',
                            borderRadius: '9999px',
                            backgroundColor: '#FAF7F4',
                            border: '1px solid #E8E3DC',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: '#111111'
                          }}
                        >
                          {prod.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td style={{ padding: '16px 20px', verticalAlign: 'middle' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            color: '#111111'
                          }}
                        >
                          {formatPrice(prod.price || 0)}
                        </span>
                      </td>

                      {/* Stock Level */}
                      <td style={{ padding: '16px 20px', verticalAlign: 'middle' }}>
                        <span
                          style={{
                            padding: '4px 10px',
                            borderRadius: '9999px',
                            backgroundColor: stockBadgeBg,
                            color: stockBadgeColor,
                            fontSize: '0.75rem',
                            fontWeight: 700
                          }}
                        >
                          {stockBadgeText}
                        </span>
                      </td>

                      {/* Olfactive Notes */}
                      <td style={{ padding: '16px 20px', verticalAlign: 'middle', maxWidth: '320px' }}>
                        <div style={{ fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          {prod.topNotes && prod.topNotes.length > 0 && (
                            <div>
                              <strong style={{ color: '#C5A059' }}>Top:</strong> {prod.topNotes.join(', ')}
                            </div>
                          )}
                          {prod.heartNotes && prod.heartNotes.length > 0 && (
                            <div>
                              <strong style={{ color: '#8B5CF6' }}>Heart:</strong> {prod.heartNotes.join(', ')}
                            </div>
                          )}
                          {prod.baseNotes && prod.baseNotes.length > 0 && (
                            <div>
                              <strong style={{ color: '#4B5563' }}>Base:</strong> {prod.baseNotes.join(', ')}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddModalOpen(false);
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '620px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 24px 48px rgba(0,0,0,0.15)',
              border: '1px solid var(--border-light, #E8E3DC)',
              padding: '28px'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #E8E3DC', paddingBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#111111', color: '#C5A059', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Add New Haute Perfume</h3>
                  <span style={{ fontSize: '0.78rem', color: '#7A7570' }}>Expand your Atelier catalog inventory</span>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '6px',
                  color: '#7A7570',
                  borderRadius: '9999px'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Error Message */}
            {formError && (
              <div style={{ backgroundColor: '#FDF0ED', color: '#B9381E', padding: '10px 14px', borderRadius: '12px', fontSize: '0.825rem', marginBottom: '16px', fontWeight: 500 }}>
                {formError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                    Perfume Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g., Celestia Oud"
                    value={formData.name}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      border: '1px solid #E8E3DC',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                    Brand / Maison *
                  </label>
                  <input
                    type="text"
                    name="brand"
                    placeholder="e.g., Atelier Lumière"
                    value={formData.brand}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      border: '1px solid #E8E3DC',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      border: '1px solid #E8E3DC',
                      fontSize: '0.875rem',
                      outline: 'none',
                      backgroundColor: '#FFFFFF'
                    }}
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                    Price ($ USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    placeholder="185.00"
                    value={formData.price}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      border: '1px solid #E8E3DC',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                    Initial Stock
                  </label>
                  <input
                    type="number"
                    name="stock"
                    placeholder="25"
                    value={formData.stock}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      border: '1px solid #E8E3DC',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                  Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={formData.image}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: '1px solid #E8E3DC',
                    fontSize: '0.875rem',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Notes Inputs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '4px', color: '#C5A059' }}>
                    Top Notes (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="topNotes"
                    placeholder="Bergamot, Neroli"
                    value={formData.topNotes}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '10px', border: '1px solid #E8E3DC', fontSize: '0.8rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '4px', color: '#8B5CF6' }}>
                    Heart Notes (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="heartNotes"
                    placeholder="Rose, Ylang-Ylang"
                    value={formData.heartNotes}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '10px', border: '1px solid #E8E3DC', fontSize: '0.8rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '4px', color: '#4B5563' }}>
                    Base Notes (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="baseNotes"
                    placeholder="Cedarwood, Amber"
                    value={formData.baseNotes}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '10px', border: '1px solid #E8E3DC', fontSize: '0.8rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  placeholder="Describe the aroma profile and olfactive impression..."
                  value={formData.description}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: '1px solid #E8E3DC',
                    fontSize: '0.85rem',
                    outline: 'none',
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="btn-secondary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '10px 24px', fontSize: '0.85rem', backgroundColor: '#111111' }}
                >
                  <Check size={16} />
                  <span>Save Perfume to Catalog</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
