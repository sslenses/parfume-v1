import React from 'react';
import {
  CheckCircle,
  Printer,
  Sparkles,
  PackageCheck,
  FlaskConical,
  ShieldCheck,
  Truck,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  Droplet,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderConfirmationModal() {
  const { activeOrder, setActiveOrder, formatPrice } = useApp();

  if (!activeOrder) return null;

  const handleClose = () => {
    setActiveOrder(null);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  // Fulfillment steps order
  const fulfillmentSteps = [
    { label: 'Order Placed', icon: PackageCheck, desc: 'Payment verified' },
    { label: 'Blending Scent', icon: FlaskConical, desc: 'Master perfumer at work' },
    { label: 'Quality Inspection', icon: ShieldCheck, desc: 'Purity & sillage test' },
    { label: 'Shipped', icon: Truck, desc: 'Express courier dispatch' },
    { label: 'Delivered', icon: MapPin, desc: 'Hand delivered in velvet box' }
  ];

  // Determine current active step index based on activeOrder.status
  const currentStatusIndex = fulfillmentSteps.findIndex(
    (step) => step.label.toLowerCase() === (activeOrder.status || 'blending scent').toLowerCase()
  );

  const activeIndex = currentStatusIndex >= 0 ? currentStatusIndex : 1; // Default to 'Blending Scent'

  const formattedDate = activeOrder.createdAt
    ? new Date(activeOrder.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.6)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'confirmFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      onClick={handleClose}
    >
      <style>{`
        @keyframes confirmFadeIn {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes bounceCheck {
          0% { transform: scale(0); }
          60% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-order-receipt, #printable-order-receipt * {
            visibility: visible;
          }
          #printable-order-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Modal Dialog Content */}
      <div
        id="printable-order-receipt"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          width: '100%',
          maxWidth: '680px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.25)',
          border: '1px solid var(--border-light, #E8E3DC)',
          position: 'relative'
        }}
      >
        {/* Top Header Banner with Success Animation */}
        <div
          style={{
            backgroundColor: '#FAF7F4',
            padding: '32px 28px 24px',
            textAlign: 'center',
            borderBottom: '1px solid var(--border-light, #E8E3DC)',
            position: 'relative'
          }}
        >
          {/* Close button top right */}
          <button
            onClick={handleClose}
            className="no-print"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-light, #E8E3DC)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#111111'
            }}
            aria-label="Close confirmation"
          >
            <X size={18} />
          </button>

          {/* Success Check Icon Badge */}
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--status-success-bg, #EAF5ED)',
              color: 'var(--status-success-text, #2D6A4F)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              boxShadow: '0 6px 20px rgba(45, 106, 79, 0.15)',
              animation: 'bounceCheck 0.5s ease forward'
            }}
          >
            <CheckCircle size={36} strokeWidth={2.2} />
          </div>

          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--accent-gold, #C5A059)'
            }}
          >
            Haute Perfumerie Order Verified
          </span>
          <h2
            style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              color: '#111111',
              marginTop: '4px',
              marginBottom: '6px'
            }}
          >
            Payment Successful!
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#7A7570', maxWidth: '420px', margin: '0 auto' }}>
            Thank you for your order. Our master blenders have received your formula and are preparing your bespoke creation.
          </p>
        </div>

        {/* Scrollable Body Content */}
        <div
          style={{
            padding: '24px 28px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}
        >
          {/* Order Meta Header (Order ID & Date) */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 18px',
              backgroundColor: '#FAF7F4',
              borderRadius: '16px',
              border: '1px solid #E8E3DC'
            }}
          >
            <div>
              <span style={{ fontSize: '0.75rem', color: '#7A7570', fontWeight: 600 }}>Order Identifier</span>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, fontFamily: 'monospace', color: '#111111' }}>
                {activeOrder.id || '#PRF-92041'}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', color: '#7A7570', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                <Calendar size={12} /> Transaction Date
              </span>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111111', marginTop: '2px' }}>
                {formattedDate}
              </div>
            </div>
          </div>

          {/* Interactive Fulfillment Stepper Tracker */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                fontSize: '0.875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#7A7570',
                marginBottom: '16px'
              }}
            >
              Order Fulfillment Live Status
            </h4>

            {/* Stepper Steps Row */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '0 4px' }}>
              {/* Connector Progress Line */}
              <div
                style={{
                  position: 'absolute',
                  top: '18px',
                  left: '30px',
                  right: '30px',
                  height: '3px',
                  backgroundColor: '#E8E3DC',
                  zIndex: 1
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '18px',
                  left: '30px',
                  width: `${(activeIndex / (fulfillmentSteps.length - 1)) * 88}%`,
                  height: '3px',
                  backgroundColor: 'var(--accent-gold, #C5A059)',
                  zIndex: 2,
                  transition: 'width 0.4s ease'
                }}
              />

              {fulfillmentSteps.map((step, idx) => {
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;
                const Icon = step.icon;

                return (
                  <div
                    key={step.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      position: 'relative',
                      zIndex: 3,
                      width: '80px',
                      textAlign: 'center'
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: isCurrent
                          ? '#111111'
                          : isPassed
                          ? 'var(--accent-gold, #C5A059)'
                          : '#FFFFFF',
                        color: isPassed ? '#FFFFFF' : '#7A7570',
                        border: isPassed ? 'none' : '2px solid #E8E3DC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isCurrent ? '0 4px 12px rgba(0, 0, 0, 0.2)' : 'none',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.725rem',
                        fontWeight: isCurrent ? 700 : 500,
                        color: isCurrent ? '#111111' : isPassed ? '#111111' : '#7A7570',
                        marginTop: '8px',
                        lineHeight: 1.2
                      }}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Customer & Delivery Address Breakdown */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              backgroundColor: '#FAF7F4',
              borderRadius: '20px',
              padding: '18px',
              border: '1px solid #E8E3DC'
            }}
          >
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase' }}>
                Customer Profile
              </span>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111111', marginTop: '4px' }}>
                {activeOrder.customer?.name || 'Valued Perfume Client'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#7A7570', marginTop: '2px' }}>
                {activeOrder.customer?.email || 'customer@luxury.com'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#111111', marginTop: '6px', fontWeight: 500 }}>
                Payment: {activeOrder.paymentMethod || 'Credit Card'}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C5A059', textTransform: 'uppercase' }}>
                Destination Address
              </span>
              <div style={{ fontSize: '0.825rem', color: '#111111', marginTop: '4px', lineHeight: 1.4, fontWeight: 500 }}>
                {activeOrder.customer?.address || 'Private Residence Address'}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#7A7570', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={12} /> Express Courier Delivery
              </div>
            </div>
          </div>

          {/* Ordered Items List */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                fontSize: '0.875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#7A7570',
                marginBottom: '12px'
              }}
            >
              Purchased Fragrance Selections
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(activeOrder.items || []).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '12px 16px',
                    border: '1px solid #E8E3DC',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <img
                      src={item.product?.image || 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80'}
                      alt={item.product?.name}
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '10px',
                        objectFit: 'cover',
                        border: '1px solid #E8E3DC'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111111' }}>
                        {item.product?.name}
                      </div>
                      <div style={{ fontSize: '0.775rem', color: '#7A7570' }}>
                        Qty: {item.quantity} • Volume: {item.volume || '100ml'}
                      </div>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#111111' }}>
                      {formatPrice((item.product?.price || 0) * (item.quantity || 1))}
                    </div>
                  </div>

                  {/* Custom Scent Formula Breakdown */}
                  {item.customFormula && (
                    <div
                      style={{
                        marginTop: '4px',
                        padding: '10px 14px',
                        backgroundColor: '#FAF7F4',
                        borderRadius: '12px',
                        border: '1px dashed #D5CEC4',
                        fontSize: '0.775rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#C5A059' }}>
                        <Sparkles size={14} />
                        <span>Bespoke Scent Architecture Formula</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginTop: '4px' }}>
                        <div style={{ backgroundColor: '#FFFFFF', padding: '6px 8px', borderRadius: '8px', border: '1px solid #E8E3DC' }}>
                          <span style={{ color: '#7A7570', fontSize: '0.7rem', display: 'block', fontWeight: 600 }}>Top Note</span>
                          <span style={{ fontWeight: 600, color: '#111111' }}>🍋 {item.customFormula.topNote || 'Bergamot'}</span>
                        </div>
                        <div style={{ backgroundColor: '#FFFFFF', padding: '6px 8px', borderRadius: '8px', border: '1px solid #E8E3DC' }}>
                          <span style={{ color: '#7A7570', fontSize: '0.7rem', display: 'block', fontWeight: 600 }}>Heart Note</span>
                          <span style={{ fontWeight: 600, color: '#111111' }}>🌹 {item.customFormula.heartNote || 'Rose'}</span>
                        </div>
                        <div style={{ backgroundColor: '#FFFFFF', padding: '6px 8px', borderRadius: '8px', border: '1px solid #E8E3DC' }}>
                          <span style={{ color: '#7A7570', fontSize: '0.7rem', display: 'block', fontWeight: 600 }}>Base Note</span>
                          <span style={{ fontWeight: 600, color: '#111111' }}>🪵 {item.customFormula.baseNote || 'Oud Wood'}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Grand Total Breakdown */}
          <div
            style={{
              padding: '16px 20px',
              backgroundColor: '#111111',
              borderRadius: '20px',
              color: '#FFFFFF',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <span style={{ fontSize: '0.8rem', color: '#D5CEC4' }}>Total Amount Charged</span>
              <div style={{ fontSize: '0.75rem', color: '#C5A059', fontWeight: 500 }}>
                Includes luxury tax & express shipping
              </div>
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              {formatPrice(activeOrder.total || 0)}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions (Printed receipt & back to atelier buttons) */}
        <div
          className="no-print"
          style={{
            padding: '20px 28px',
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid var(--border-light, #E8E3DC)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          {/* Print Digital Receipt Button */}
          <button
            type="button"
            onClick={handlePrintReceipt}
            className="btn-secondary"
            style={{
              flex: 1,
              padding: '14px',
              fontSize: '0.9rem',
              borderRadius: '9999px'
            }}
          >
            <Printer size={16} />
            <span>Print Digital Receipt</span>
          </button>

          {/* Back to Atelier Button */}
          <button
            type="button"
            onClick={handleClose}
            className="btn-primary"
            style={{
              flex: 1,
              padding: '14px',
              fontSize: '0.9rem',
              borderRadius: '9999px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
            }}
          >
            <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Back to Atelier</span>
            <ArrowRight size={16} color="#FFFFFF" />
          </button>
        </div>
      </div>
    </div>
  );
}
