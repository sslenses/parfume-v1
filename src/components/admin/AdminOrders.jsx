import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  PackageCheck,
  Sparkles,
  MapPin,
  CreditCard,
  Droplet,
  ChevronDown
} from 'lucide-react';

const STATUS_OPTIONS = [
  'Order Placed',
  'Blending Scent',
  'Quality Inspection',
  'Shipped',
  'Delivered'
];

export default function AdminOrders() {
  const { orders, updateOrderStatus, formatPrice } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter orders based on search query and status filter
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Order Placed':
        return { bg: '#F3F4F6', color: '#4B5563', border: '#E5E7EB', icon: Clock };
      case 'Blending Scent':
        return { bg: '#FEF3C7', color: '#D97706', border: '#FDE68A', icon: Droplet };
      case 'Quality Inspection':
        return { bg: '#EDE9FE', color: '#6D28D9', border: '#DDD6FE', icon: Sparkles };
      case 'Shipped':
        return { bg: '#E0F2FE', color: '#0369A1', border: '#BAE6FD', icon: Truck };
      case 'Delivered':
        return { bg: '#D1FAE5', color: '#047857', border: '#A7F3D0', icon: PackageCheck };
      default:
        return { bg: '#F3F4F6', color: '#4B5563', border: '#E5E7EB', icon: Clock };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Controls Bar: Search & Status Filter */}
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
        {/* Search Input */}
        <div style={{ position: 'relative', flex: '1 1 300px', maxWidth: '400px' }}>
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
            placeholder="Search by Order ID, Customer name, email..."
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
              transition: 'all 0.2s ease',
              fontFamily: 'inherit'
            }}
          />
        </div>

        {/* Status Filter Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted, #7A7570)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Filter size={14} /> Status:
          </span>
          {['All', ...STATUS_OPTIONS].map((status) => {
            const isActive = statusFilter === status;
            return (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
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
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table Container */}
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
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '950px' }}>
            <thead>
              <tr
                style={{
                  backgroundColor: 'var(--bg-card-subtle, #FAF7F4)',
                  borderBottom: '1px solid var(--border-light, #E8E3DC)'
                }}
              >
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Order ID & Date</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Customer & Address</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Items & Custom Formula Details</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>Total & Payment</th>
                <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555', textWrap: 'nowrap' }}>Fulfillment Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted, #7A7570)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <Clock size={32} style={{ opacity: 0.4 }} />
                      <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>No orders found matching the filter</p>
                      <span style={{ fontSize: '0.8rem' }}>Try adjusting your search criteria or status filter.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order, idx) => {
                  const badge = getStatusBadgeStyle(order.status);
                  const IconComp = badge.icon;

                  return (
                    <tr
                      key={order.id || idx}
                      style={{
                        borderBottom: idx === filteredOrders.length - 1 ? 'none' : '1px solid var(--border-light, #E8E3DC)',
                        transition: 'background-color 0.15s ease'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FCFAF7')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
                    >
                      {/* Order ID & Date */}
                      <td style={{ padding: '18px 20px', verticalAlign: 'top' }}>
                        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', color: '#111111' }}>
                          {order.id}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#7A7570', marginTop: '4px' }}>
                          {formatDate(order.createdAt)}
                        </div>
                      </td>

                      {/* Customer & Address */}
                      <td style={{ padding: '18px 20px', verticalAlign: 'top', maxWidth: '240px' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#111111' }}>
                          {order.customer?.name || 'Anonymous Customer'}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#7A7570', marginTop: '2px' }}>
                          {order.customer?.email || 'N/A'}
                        </div>
                        {order.customer?.address && (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '4px',
                              fontSize: '0.75rem',
                              color: '#555555',
                              marginTop: '6px',
                              lineHeight: '1.3'
                            }}
                          >
                            <MapPin size={12} style={{ marginTop: '2px', flexShrink: 0, color: '#C5A059' }} />
                            <span>{order.customer.address}</span>
                          </div>
                        )}
                      </td>

                      {/* Items & Custom Formula */}
                      <td style={{ padding: '18px 20px', verticalAlign: 'top', maxWidth: '340px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          {order.items?.map((item, itemIdx) => {
                            const prodName = item.product?.name || item.name || 'Perfume Item';
                            const isCustom = Boolean(item.customFormula);

                            return (
                              <div
                                key={item.id || itemIdx}
                                style={{
                                  padding: '8px 12px',
                                  borderRadius: '12px',
                                  backgroundColor: isCustom ? '#FAF6F0' : '#F9F8F6',
                                  border: isCustom ? '1px solid #EADCC8' : '1px solid #EFECE6'
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <span style={{ fontWeight: 600, fontSize: '0.85rem', color: '#111111' }}>
                                    {prodName}
                                  </span>
                                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#7A7570' }}>
                                    {item.volume || '100ml'} x {item.quantity || 1}
                                  </span>
                                </div>

                                {isCustom && (
                                  <div
                                    style={{
                                      marginTop: '6px',
                                      paddingTop: '6px',
                                      borderTop: '1px dashed #E2D6C5',
                                      fontSize: '0.75rem'
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#C5A059', fontWeight: 700, marginBottom: '4px' }}>
                                      <Sparkles size={12} />
                                      <span>Custom Formulation ({item.customFormula.name || 'Bespoke Blend'})</span>
                                    </div>
                                    <div style={{ color: '#555', display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                                      <span style={{ backgroundColor: '#FFFFFF', padding: '2px 8px', borderRadius: '6px', border: '1px solid #E5DFD5' }}>
                                        <strong>Top:</strong> {item.customFormula.topNote || 'N/A'}
                                      </span>
                                      <span style={{ backgroundColor: '#FFFFFF', padding: '2px 8px', borderRadius: '6px', border: '1px solid #E5DFD5' }}>
                                        <strong>Heart:</strong> {item.customFormula.heartNote || 'N/A'}
                                      </span>
                                      <span style={{ backgroundColor: '#FFFFFF', padding: '2px 8px', borderRadius: '6px', border: '1px solid #E5DFD5' }}>
                                        <strong>Base:</strong> {item.customFormula.baseNote || 'N/A'}
                                      </span>
                                    </div>
                                    {(item.customFormula.bottleDesign || item.customFormula.bottleEngraving || item.customFormula.notes) && (
                                      <div style={{ fontSize: '0.72rem', fontStyle: 'italic', color: '#7A7570', marginTop: '4px' }}>
                                        Bottle Engraving: "{item.customFormula.bottleDesign || item.customFormula.bottleEngraving || item.customFormula.notes}"
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </td>

                      {/* Total & Payment */}
                      <td style={{ padding: '18px 20px', verticalAlign: 'top' }}>
                        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: '#111111' }}>
                          {formatPrice(order.total || 0)}
                        </div>
                        {order.discountApplied > 0 && (
                          <div
                            style={{
                              display: 'inline-block',
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              color: '#D97706',
                              backgroundColor: '#FEF3C7',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              marginTop: '2px'
                            }}
                          >
                            {(order.discountApplied * 100).toFixed(0)}% Off Applied
                          </div>
                        )}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            marginTop: '8px'
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              backgroundColor: '#EAF5ED',
                              color: '#2D6A4F',
                              fontSize: '0.75rem',
                              fontWeight: 600
                            }}
                          >
                            <CreditCard size={12} />
                            {order.paymentMethod || 'Credit Card'} • Paid
                          </span>
                        </div>
                      </td>

                      {/* Fulfillment Status Selector Dropdown */}
                      <td style={{ padding: '18px 20px', verticalAlign: 'top' }}>
                        <div style={{ position: 'relative', minWidth: '170px' }}>
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            style={{
                              width: '100%',
                              appearance: 'none',
                              padding: '8px 30px 8px 12px',
                              borderRadius: '9999px',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              backgroundColor: badge.bg,
                              color: badge.color,
                              border: `1px solid ${badge.border}`,
                              outline: 'none',
                              fontFamily: 'inherit',
                              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                            }}
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} style={{ backgroundColor: '#FFFFFF', color: '#111111', fontWeight: 500 }}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={14}
                            style={{
                              position: 'absolute',
                              right: '12px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              pointerEvents: 'none',
                              color: badge.color
                            }}
                          />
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
    </div>
  );
}
