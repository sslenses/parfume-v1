import React, { useState, useEffect } from 'react';
import {
  X,
  CreditCard,
  QrCode,
  Building2,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Truck,
  Lock,
  ChevronRight,
  Sparkles,
  Loader2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    promoDiscount,
    placeOrder,
    formatPrice
  } = useApp();

  // Step state (Step 1: Shipping & Payment, Step 2: Review)
  const [activeStep, setActiveStep] = useState(1);

  // Shipping form fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    shippingOption: 'express' // 'express' (Free) or 'overnight' ($15)
  });

  const [formErrors, setFormErrors] = useState({});

  // Payment tab state
  const [paymentTab, setPaymentTab] = useState('QRIS'); // 'QRIS' | 'Credit Card' | 'Virtual Account'

  // Credit card inputs
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  // Selected Bank for Virtual Account
  const [selectedBank, setSelectedBank] = useState('BCA');
  const [vaCopied, setVaCopied] = useState(false);

  // QRIS Countdown Timer (15 minutes = 900 seconds)
  const [qrisTimer, setQrisTimer] = useState(900);

  // Processing state for 1.5 second delay
  const [isProcessing, setIsProcessing] = useState(false);

  // Countdown timer effect for QRIS
  useEffect(() => {
    let interval = null;
    if (isCheckoutOpen && paymentTab === 'QRIS') {
      interval = setInterval(() => {
        setQrisTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCheckoutOpen, paymentTab]);

  if (!isCheckoutOpen) return null;

  // Totals calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price || 0) * (item.quantity || 1), 0);
  const discountAmount = subtotal * (promoDiscount || 0);
  const shippingFee = formData.shippingOption === 'overnight' ? 15.00 : 0.00;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Input Handlers
  const handleInputChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCardChange = (field, val) => {
    let formatted = val;
    if (field === 'number') {
      // Keep digits only, max 16 digits, format with space every 4 digits
      const digits = val.replace(/\D/g, '').slice(0, 16);
      formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    } else if (field === 'expiry') {
      // MM/YY format
      const digits = val.replace(/\D/g, '').slice(0, 4);
      if (digits.length >= 3) {
        formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
      } else {
        formatted = digits;
      }
    } else if (field === 'cvv') {
      formatted = val.replace(/\D/g, '').slice(0, 4);
    }
    setCardData((prev) => ({ ...prev, [field]: formatted }));
  };

  // Virtual Account Generator based on selected bank
  const bankVAMap = {
    BCA: '8839019283741029',
    Mandiri: '8901238475619283',
    BNI: '9881029384756102'
  };

  const handleCopyVA = () => {
    const vaNum = bankVAMap[selectedBank] || '8839019283741029';
    navigator.clipboard.writeText(vaNum);
    setVaCopied(true);
    setTimeout(() => setVaCopied(false), 2000);
  };

  // Validation
  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Valid email is required';
    if (!formData.address.trim()) errors.address = 'Street address is required';
    if (!formData.city.trim()) errors.city = 'City is required';

    if (paymentTab === 'Credit Card') {
      if (cardData.number.replace(/\s/g, '').length < 16) errors.cardNumber = 'Valid 16-digit card number required';
      if (!cardData.expiry || cardData.expiry.length < 5) errors.cardExpiry = 'Format MM/YY required';
      if (!cardData.cvv || cardData.cvv.length < 3) errors.cardCvv = '3 or 4 digit CVV required';
      if (!cardData.name.trim()) errors.cardName = 'Cardholder name required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePayNow = () => {
    if (!validateForm()) return;

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const customerDetails = {
        name: formData.fullName,
        email: formData.email,
        address: `${formData.address}, ${formData.city}`,
        shippingOption: formData.shippingOption
      };
      placeOrder(customerDetails, paymentTab);
    }, 1500);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.55)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'checkoutFadeIn 0.25s ease'
      }}
      onClick={() => setIsCheckoutOpen(false)}
    >
      <style>{`
        @keyframes checkoutFadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(197, 160, 89, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(197, 160, 89, 0); }
          100% { box-shadow: 0 0 0 0 rgba(197, 160, 89, 0); }
        }
      `}</style>

      {/* Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          width: '100%',
          maxWidth: '920px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 30px 70px rgba(0, 0, 0, 0.22)',
          border: '1px solid var(--border-light, #E8E3DC)',
          position: 'relative'
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '20px 28px',
            borderBottom: '1px solid var(--border-light, #E8E3DC)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FAF7F4'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--accent-gold, #C5A059)'
                  }}
                >
                  Haute Atelier Checkout
                </span>
              </div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0, color: '#111111' }}>
                Express Checkout
              </h2>
            </div>
          </div>

          {/* Stepper progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#111111',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}
              >
                1
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111111' }}>
                Details & Payment
              </span>
            </div>
            <ChevronRight size={16} color="#7A7570" />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.5 }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#E8E3DC',
                  color: '#111111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}
              >
                2
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#7A7570' }}>
                Confirmation
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsCheckoutOpen(false)}
              style={{
                marginLeft: '12px',
                background: '#FFFFFF',
                border: '1px solid var(--border-light, #E8E3DC)',
                cursor: 'pointer',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#111111',
                transition: 'all 0.2s ease'
              }}
              aria-label="Close checkout"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Main Body (2 Columns Layout) */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 340px',
            overflowY: 'auto'
          }}
        >
          {/* Left Column: Forms */}
          <div
            style={{
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              borderRight: '1px solid var(--border-light, #E8E3DC)'
            }}
          >
            {/* Section 1: Shipping Address Form */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px'
                }}
              >
                <Truck size={18} color="var(--accent-gold, #C5A059)" />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#111111' }}>
                  1. Shipping Information
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {/* Full Name */}
                <div style={{ gridColumn: 'span 1' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Victoria Sterling"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      border: formErrors.fullName ? '1px solid #B9381E' : '1px solid #E8E3DC',
                      backgroundColor: '#FAF7F4',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {formErrors.fullName && (
                    <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                      {formErrors.fullName}
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div style={{ gridColumn: 'span 1' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="victoria@luxury.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      border: formErrors.email ? '1px solid #B9381E' : '1px solid #E8E3DC',
                      backgroundColor: '#FAF7F4',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {formErrors.email && (
                    <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                      {formErrors.email}
                    </span>
                  )}
                </div>

                {/* Address */}
                <div style={{ gridColumn: 'span 1' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                    Street Address *
                  </label>
                  <input
                    type="text"
                    placeholder="740 Park Avenue, Suite 12B"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      border: formErrors.address ? '1px solid #B9381E' : '1px solid #E8E3DC',
                      backgroundColor: '#FAF7F4',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {formErrors.address && (
                    <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                      {formErrors.address}
                    </span>
                  )}
                </div>

                {/* City */}
                <div style={{ gridColumn: 'span 1' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                    City & State *
                  </label>
                  <input
                    type="text"
                    placeholder="New York, NY"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      border: formErrors.city ? '1px solid #B9381E' : '1px solid #E8E3DC',
                      backgroundColor: '#FAF7F4',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {formErrors.city && (
                    <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                      {formErrors.city}
                    </span>
                  )}
                </div>
              </div>

              {/* Shipping Method Selection */}
              <div style={{ marginTop: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '6px' }}>
                  Delivery Selection
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <label
                    style={{
                      padding: '10px 14px',
                      borderRadius: '14px',
                      border: formData.shippingOption === 'express' ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: formData.shippingOption === 'express' ? '#FAF7F4' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <input
                      type="radio"
                      name="shippingOption"
                      value="express"
                      checked={formData.shippingOption === 'express'}
                      onChange={() => handleInputChange('shippingOption', 'express')}
                    />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111111' }}>
                        Complimentary Express
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#7A7570' }}>2-3 Business Days • FREE</div>
                    </div>
                  </label>

                  <label
                    style={{
                      padding: '10px 14px',
                      borderRadius: '14px',
                      border: formData.shippingOption === 'overnight' ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: formData.shippingOption === 'overnight' ? '#FAF7F4' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <input
                      type="radio"
                      name="shippingOption"
                      value="overnight"
                      checked={formData.shippingOption === 'overnight'}
                      onChange={() => handleInputChange('shippingOption', 'overnight')}
                    />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111111' }}>
                        VIP Overnight Courier
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#7A7570' }}>Next Business Day • {formatPrice(15)}</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Section 2: Payment Method Selection Tabs */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '14px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Lock size={18} color="var(--accent-gold, #C5A059)" />
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#111111' }}>
                    2. Payment Method
                  </h3>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#2D6A4F', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={14} /> Encrypted 256-bit
                </span>
              </div>

              {/* Payment Tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  backgroundColor: '#FAF7F4',
                  padding: '4px',
                  borderRadius: '16px',
                  border: '1px solid #E8E3DC',
                  marginBottom: '16px'
                }}
              >
                {[
                  { id: 'QRIS', label: 'Instant QRIS', icon: QrCode },
                  { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
                  { id: 'Virtual Account', label: 'Virtual Account', icon: Building2 }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = paymentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPaymentTab(tab.id)}
                      style={{
                        flex: 1,
                        padding: '10px 8px',
                        borderRadius: '12px',
                        border: 'none',
                        backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                        color: isActive ? '#111111' : '#7A7570',
                        fontWeight: isActive ? 600 : 500,
                        fontSize: '0.825rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        boxShadow: isActive ? '0 2px 8px rgba(0, 0, 0, 0.06)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <Icon size={15} color={isActive ? '#111111' : '#7A7570'} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: QRIS */}
              {paymentTab === 'QRIS' && (
                <div
                  style={{
                    backgroundColor: '#FAF7F4',
                    borderRadius: '20px',
                    padding: '20px',
                    border: '1px solid #E8E3DC',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#7A7570' }}>
                      QRIS Code Expires In:
                    </span>
                    <span
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        fontFamily: 'monospace',
                        color: '#B9381E',
                        backgroundColor: '#FDF0ED',
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}
                    >
                      {formatTimer(qrisTimer)}
                    </span>
                  </div>

                  {/* High quality visual QR Code */}
                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      padding: '16px',
                      borderRadius: '16px',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                      border: '1px solid #E8E3DC',
                      margin: '10px 0 14px'
                    }}
                  >
                    <svg width="150" height="150" viewBox="0 0 100 100" fill="#111111">
                      <rect width="100" height="100" fill="#FFFFFF" />
                      {/* Top-Left Corner Box */}
                      <rect x="5" y="5" width="28" height="28" fill="#111111" />
                      <rect x="9" y="9" width="20" height="20" fill="#FFFFFF" />
                      <rect x="13" y="13" width="12" height="12" fill="#111111" />

                      {/* Top-Right Corner Box */}
                      <rect x="67" y="5" width="28" height="28" fill="#111111" />
                      <rect x="71" y="9" width="20" height="20" fill="#FFFFFF" />
                      <rect x="75" y="13" width="12" height="12" fill="#111111" />

                      {/* Bottom-Left Corner Box */}
                      <rect x="5" y="67" width="28" height="28" fill="#111111" />
                      <rect x="9" y="71" width="20" height="20" fill="#FFFFFF" />
                      <rect x="13" y="75" width="12" height="12" fill="#111111" />

                      {/* Random QR Pattern Modules */}
                      <rect x="40" y="8" width="6" height="6" />
                      <rect x="52" y="8" width="6" height="6" />
                      <rect x="40" y="20" width="6" height="12" />
                      <rect x="52" y="20" width="10" height="6" />

                      <rect x="8" y="40" width="12" height="6" />
                      <rect x="24" y="40" width="6" height="12" />
                      <rect x="36" y="38" width="14" height="14" fill="#C5A059" />
                      <rect x="56" y="40" width="14" height="6" />
                      <rect x="76" y="40" width="16" height="6" />

                      <rect x="8" y="54" width="6" height="8" />
                      <rect x="20" y="54" width="10" height="6" />
                      <rect x="54" y="52" width="8" height="12" />
                      <rect x="70" y="52" width="12" height="6" />
                      <rect x="86" y="52" width="6" height="12" />

                      <rect x="40" y="70" width="8" height="8" />
                      <rect x="54" y="70" width="12" height="6" />
                      <rect x="70" y="70" width="6" height="12" />
                      <rect x="82" y="70" width="10" height="10" />

                      <rect x="40" y="84" width="16" height="8" />
                      <rect x="62" y="84" width="10" height="6" />
                      <rect x="78" y="84" width="14" height="8" />
                    </svg>
                  </div>

                  <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111111', marginBottom: '4px' }}>
                    Scan using any banking / e-wallet app
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#7A7570' }}>
                    Supports GoPay, OVO, ShopeePay, BCA Mobile, Livin', & QRIS compatible apps
                  </p>
                </div>
              )}

              {/* TAB 2: CREDIT CARD */}
              {paymentTab === 'Credit Card' && (
                <div
                  style={{
                    backgroundColor: '#FAF7F4',
                    borderRadius: '20px',
                    padding: '20px',
                    border: '1px solid #E8E3DC',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  {/* Card Number */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>
                        Card Number *
                      </label>
                      <span style={{ fontSize: '0.75rem', color: '#7A7570' }}>Visa / Mastercard / Amex</span>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8901"
                        value={cardData.number}
                        onChange={(e) => handleCardChange('number', e.target.value)}
                        maxLength={19}
                        style={{
                          width: '100%',
                          padding: '10px 14px 10px 40px',
                          borderRadius: '12px',
                          border: formErrors.cardNumber ? '1px solid #B9381E' : '1px solid #E8E3DC',
                          backgroundColor: '#FFFFFF',
                          fontSize: '0.875rem',
                          fontFamily: 'monospace',
                          outline: 'none'
                        }}
                      />
                      <CreditCard
                        size={18}
                        style={{
                          position: 'absolute',
                          left: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#7A7570'
                        }}
                      />
                    </div>
                    {formErrors.cardNumber && (
                      <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                        {formErrors.cardNumber}
                      </span>
                    )}
                  </div>

                  {/* Expiry & CVV */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardData.expiry}
                        onChange={(e) => handleCardChange('expiry', e.target.value)}
                        maxLength={5}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '12px',
                          border: formErrors.cardExpiry ? '1px solid #B9381E' : '1px solid #E8E3DC',
                          backgroundColor: '#FFFFFF',
                          fontSize: '0.875rem',
                          outline: 'none'
                        }}
                      />
                      {formErrors.cardExpiry && (
                        <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                          {formErrors.cardExpiry}
                        </span>
                      )}
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                        CVV / CVC *
                      </label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={cardData.cvv}
                        onChange={(e) => handleCardChange('cvv', e.target.value)}
                        maxLength={4}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '12px',
                          border: formErrors.cardCvv ? '1px solid #B9381E' : '1px solid #E8E3DC',
                          backgroundColor: '#FFFFFF',
                          fontSize: '0.875rem',
                          outline: 'none'
                        }}
                      />
                      {formErrors.cardCvv && (
                        <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                          {formErrors.cardCvv}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Cardholder Name */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Name as printed on card"
                      value={cardData.name}
                      onChange={(e) => handleCardChange('name', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '12px',
                        border: formErrors.cardName ? '1px solid #B9381E' : '1px solid #E8E3DC',
                        backgroundColor: '#FFFFFF',
                        fontSize: '0.875rem',
                        outline: 'none'
                      }}
                    />
                    {formErrors.cardName && (
                      <span style={{ fontSize: '0.725rem', color: '#B9381E', marginTop: '2px', display: 'block' }}>
                        {formErrors.cardName}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: VIRTUAL ACCOUNT */}
              {paymentTab === 'Virtual Account' && (
                <div
                  style={{
                    backgroundColor: '#FAF7F4',
                    borderRadius: '20px',
                    padding: '20px',
                    border: '1px solid #E8E3DC',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px'
                  }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#555', marginBottom: '6px' }}>
                      Select Bank Partner
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['BCA', 'Mandiri', 'BNI'].map((bank) => {
                        const isSel = selectedBank === bank;
                        return (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setSelectedBank(bank)}
                            style={{
                              flex: 1,
                              padding: '10px',
                              borderRadius: '12px',
                              border: isSel ? '1px solid #111111' : '1px solid #E8E3DC',
                              backgroundColor: isSel ? '#111111' : '#FFFFFF',
                              color: isSel ? '#FFFFFF' : '#111111',
                              fontWeight: 600,
                              fontSize: '0.85rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s'
                            }}
                          >
                            {bank}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Generated VA display */}
                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '14px',
                      padding: '14px 16px',
                      border: '1px solid #E8E3DC',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#7A7570', fontWeight: 600 }}>
                        {selectedBank} Virtual Account Number
                      </span>
                      <div
                        style={{
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          fontFamily: 'monospace',
                          color: '#111111',
                          letterSpacing: '0.05em',
                          marginTop: '2px'
                        }}
                      >
                        {bankVAMap[selectedBank].replace(/(.{4})/g, '$1 ').trim()}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyVA}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '9999px',
                        border: '1px solid #111111',
                        backgroundColor: vaCopied ? '#2D6A4F' : '#111111',
                        color: '#FFFFFF',
                        fontSize: '0.775rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s'
                      }}
                    >
                      {vaCopied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{vaCopied ? 'Copied!' : 'Copy VA'}</span>
                    </button>
                  </div>

                  <p style={{ fontSize: '0.75rem', color: '#7A7570', margin: 0 }}>
                    Please transfer the exact amount within 2 hours of placing the order. Automatic verification after transfer.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div
            style={{
              padding: '24px',
              backgroundColor: '#FAF7F4',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#111111', marginBottom: '16px' }}>
                Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})
              </h3>

              {/* Item list */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  maxHeight: '260px',
                  overflowY: 'auto',
                  paddingRight: '4px',
                  marginBottom: '20px'
                }}
              >
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      backgroundColor: '#FFFFFF',
                      padding: '10px 12px',
                      borderRadius: '14px',
                      border: '1px solid #E8E3DC'
                    }}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '8px',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.825rem',
                          fontWeight: 600,
                          color: '#111111',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {item.product.name}
                      </div>
                      <div style={{ fontSize: '0.725rem', color: '#7A7570' }}>
                        Qty: {item.quantity} • {item.volume || '100ml'}
                      </div>
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111111' }}>
                      {formatPrice((item.product.price || 0) * (item.quantity || 1))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  paddingTop: '16px',
                  borderTop: '1px solid #E8E3DC',
                  fontSize: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#7A7570' }}>
                  <span>Subtotal</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>{formatPrice(subtotal)}</span>
                </div>

                {promoDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2D6A4F' }}>
                    <span>Promo Discount (10%)</span>
                    <span style={{ fontWeight: 600 }}>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#7A7570' }}>
                  <span>Delivery Method</span>
                  <span style={{ color: '#111111', fontWeight: 500 }}>
                    {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    paddingTop: '10px',
                    borderTop: '1px solid #E8E3DC',
                    marginTop: '4px'
                  }}
                >
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#111111' }}>
                    Total Due
                  </span>
                  <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#111111' }}>
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Button: Pay Now */}
            <div style={{ marginTop: '24px' }}>
              <button
                type="button"
                onClick={handlePayNow}
                disabled={isProcessing}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '16px',
                  fontSize: '0.975rem',
                  fontWeight: 600,
                  borderRadius: '9999px',
                  boxShadow: '0 6px 24px rgba(0, 0, 0, 0.2)',
                  animation: isProcessing ? 'pulseGlow 1.5s infinite' : 'none',
                  opacity: isProcessing ? 0.9 : 1
                }}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <Lock size={16} />
                    <span>Pay Now ({formatPrice(grandTotal)})</span>
                  </>
                )}
              </button>
              <style>{`
                @keyframes spin {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
              `}</style>
              <div
                style={{
                  fontSize: '0.725rem',
                  color: '#7A7570',
                  textAlign: 'center',
                  marginTop: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px'
                }}
              >
                <Sparkles size={12} color="var(--accent-gold, #C5A059)" />
                Guaranteed Authenticity & Complimentary Samples Included
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
