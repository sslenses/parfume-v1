import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, Check, Sliders, Feather, Layers, Droplets } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ScentBlender() {
  const { addCustomToCart, activeCustomFormula, formatPrice, t } = useApp();

  // Selection state options
  const topNoteOptions = ['Bergamot', 'Wild Lemon', 'Pink Pepper', 'Sea Salt'];
  const heartNoteOptions = ['Damask Rose', 'Jasmine Sambac', 'Lavender', 'Orange Blossom'];
  const baseNoteOptions = ['Sandalwood', 'Bourbon Vanilla', 'Cedar', 'Ambergris'];

  // Current selections state
  const [topNote, setTopNote] = useState('Bergamot');
  const [heartNote, setHeartNote] = useState('Damask Rose');
  const [baseNote, setBaseNote] = useState('Sandalwood');
  const [inscription, setInscription] = useState('For My Love');
  const [size, setSize] = useState('100ml'); // '50ml' or '100ml'

  // Pre-fill state when a custom formula is applied from Scent Concierge AI
  useEffect(() => {
    if (activeCustomFormula) {
      if (activeCustomFormula.topNote && topNoteOptions.includes(activeCustomFormula.topNote)) {
        setTopNote(activeCustomFormula.topNote);
      }
      if (activeCustomFormula.heartNote && heartNoteOptions.includes(activeCustomFormula.heartNote)) {
        setHeartNote(activeCustomFormula.heartNote);
      }
      if (activeCustomFormula.baseNote && baseNoteOptions.includes(activeCustomFormula.baseNote)) {
        setBaseNote(activeCustomFormula.baseNote);
      }
      if (activeCustomFormula.inscription) {
        setInscription(activeCustomFormula.inscription);
      }
    }
  }, [activeCustomFormula]);

  // Price calculation: $149.00 for 50ml, $189.00 for 100ml
  const price = size === '50ml' ? 149.00 : 189.00;

  const handleAddToCart = () => {
    addCustomToCart({
      name: inscription ? `Custom: "${inscription}"` : 'Bespoke Custom Elixir',
      topNote,
      heartNote,
      baseNote,
      inscription: inscription || 'For My Love',
      volume: size,
      price,
      image: '/images/custom_bottle.png'
    });
  };

  return (
    <section
      id="custom-blender"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '28px',
        border: '1px solid var(--border-light, #E8E3DC)',
        boxShadow: 'var(--shadow-card, 0 16px 36px rgba(0, 0, 0, 0.035))',
        padding: 'clamp(24px, 4vw, 44px)',
        marginBottom: '48px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background ambient subtle gradient */}
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-5%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(197, 160, 89, 0.06) 0%, rgba(255, 255, 255, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(32px, 4vw, 48px)',
          alignItems: 'start',
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Left Column: Live Perfume Bottle Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Card Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              alignSelf: 'flex-start',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              backgroundColor: '#FAF7F4',
              border: '1px solid #E8E3DC',
              color: '#C5A059'
            }}
          >
            <Sparkles size={14} color="#C5A059" />
            <span>Live Interactive Preview</span>
          </div>

          {/* Visual Perfume Bottle Display with Inscription Overlay */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '360px',
              backgroundColor: '#FAF7F4',
              borderRadius: '20px',
              border: '1px solid #E8E3DC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              padding: '24px'
            }}
          >
            {/* Ambient Circle Backdrop */}
            <div
              style={{
                position: 'absolute',
                width: '240px',
                height: '240px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(197, 160, 89, 0.15) 0%, rgba(250, 247, 244, 0.4) 70%)',
                zIndex: 0
              }}
            />

            {/* Perfume Bottle Image */}
            <img
              src="/images/custom_bottle.png"
              alt="Custom Perfume Bottle Preview"
              style={{
                position: 'relative',
                zIndex: 1,
                maxHeight: '300px',
                maxWidth: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.12))'
              }}
            />

            {/* Engraving Inscription Overlay on Bottle Label */}
            <div
              style={{
                position: 'absolute',
                zIndex: 2,
                top: '52%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(197, 160, 89, 0.4)',
                borderRadius: '10px',
                padding: '12px 18px',
                textAlign: 'center',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                minWidth: '180px',
                maxWidth: '85%'
              }}
            >
              <div
                style={{
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#C5A059',
                  marginBottom: '4px'
                }}
              >
                Atelier Bespoke
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#111111',
                  fontStyle: 'italic',
                  wordBreak: 'break-word',
                  lineHeight: 1.25
                }}
              >
                "{inscription.trim() || 'For My Love'}"
              </div>
              <div
                style={{
                  fontSize: '0.65rem',
                  color: '#7A7570',
                  marginTop: '4px',
                  fontWeight: 500
                }}
              >
                {size} • Eau de Parfum
              </div>
            </div>
          </div>

          {/* Formula Breakdown Card */}
          <div
            style={{
              backgroundColor: '#FAF7F4',
              borderRadius: '16px',
              border: '1px solid #E8E3DC',
              padding: '20px'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '14px',
                paddingBottom: '10px',
                borderBottom: '1px solid #E8E3DC'
              }}
            >
              <Droplets size={16} color="#C5A059" />
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#111111' }}>
                Bespoke Formula Breakdown
              </h4>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: '#7A7570', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Feather size={14} color="#7A7570" /> Top Note:
                </span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#111111' }}>{topNote}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: '#7A7570', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Layers size={14} color="#7A7570" /> Heart Note:
                </span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#111111' }}>{heartNote}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: '#7A7570', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sliders size={14} color="#7A7570" /> Base Note:
                </span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#111111' }}>{baseNote}</span>
              </div>
            </div>

            {/* Calculated Price Display */}
            <div
              style={{
                marginTop: '16px',
                paddingTop: '14px',
                borderTop: '1px dashed #D5CEC4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <span style={{ fontSize: '0.75rem', color: '#7A7570', display: 'block' }}>Formulated Price</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#111111' }}>Volume ({size})</span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#111111'
                }}
              >
                {formatPrice(price)}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Scent Blender Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                fontSize: 'clamp(1.5rem, 3vw, 1.85rem)',
                fontWeight: 700,
                color: '#111111',
                marginBottom: '6px',
                lineHeight: 1.2
              }}
            >
              {t('createCustomTitle')}
            </h2>
            <p className="text-muted" style={{ fontSize: '0.95rem', color: '#7A7570' }}>
              Formulated according to your wishes
            </p>
          </div>

          {/* Top Note Selector */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#111111',
                marginBottom: '10px'
              }}
            >
              {t('topNoteLabel')} <span style={{ color: '#7A7570', fontWeight: 400 }}>(Initial Impression)</span>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {topNoteOptions.map((option) => {
                const isSelected = topNote === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTopNote(option)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '9999px',
                      fontSize: '0.85rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                      border: isSelected ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: isSelected ? '#111111' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#111111',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {isSelected && <Check size={14} />}
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Heart Note Selector */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#111111',
                marginBottom: '10px'
              }}
            >
              {t('heartNoteLabel')} <span style={{ color: '#7A7570', fontWeight: 400 }}>(Core Personality)</span>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {heartNoteOptions.map((option) => {
                const isSelected = heartNote === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setHeartNote(option)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '9999px',
                      fontSize: '0.85rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                      border: isSelected ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: isSelected ? '#111111' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#111111',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {isSelected && <Check size={14} />}
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Base Note Selector */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#111111',
                marginBottom: '10px'
              }}
            >
              {t('baseNoteLabel')} <span style={{ color: '#7A7570', fontWeight: 400 }}>(Lasting Sillage)</span>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {baseNoteOptions.map((option) => {
                const isSelected = baseNote === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBaseNote(option)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '9999px',
                      fontSize: '0.85rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                      border: isSelected ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: isSelected ? '#111111' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#111111',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {isSelected && <Check size={14} />}
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottle Label Engraving Input */}
          <div>
            <label
              htmlFor="engraving-input"
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#111111',
                marginBottom: '8px'
              }}
            >
              {t('bottleEngravingLabel')}
            </label>
            <input
              id="engraving-input"
              type="text"
              value={inscription}
              onChange={(e) => setInscription(e.target.value)}
              placeholder="e.g. For My Love, Atelier 2026"
              maxLength={32}
              style={{
                width: '100%',
                padding: '12px 18px',
                borderRadius: '16px',
                border: '1px solid #E8E3DC',
                backgroundColor: '#FAF7F4',
                fontSize: '0.925rem',
                fontFamily: 'var(--font-body)',
                color: '#111111',
                outline: 'none',
                transition: 'border-color 0.2s ease, background-color 0.2s ease'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#C5A059';
                e.currentTarget.style.backgroundColor = '#FFFFFF';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E8E3DC';
                e.currentTarget.style.backgroundColor = '#FAF7F4';
              }}
            />
          </div>

          {/* Bottle Size Pills */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#111111',
                marginBottom: '10px'
              }}
            >
              {t('selectVolumeLabel')}
            </label>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { label: `50ml (${formatPrice(149)})`, value: '50ml' },
                { label: `100ml (${formatPrice(189)})`, value: '100ml' }
              ].map((item) => {
                const isSelected = size === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSize(item.value)}
                    style={{
                      flex: 1,
                      padding: '12px 18px',
                      borderRadius: '9999px',
                      fontSize: '0.9rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                      border: isSelected ? '1px solid #111111' : '1px solid #E8E3DC',
                      backgroundColor: isSelected ? '#111111' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#111111',
                      textAlign: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Pill Button */}
          <div style={{ marginTop: '8px' }}>
            <button
              type="button"
              onClick={handleAddToCart}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '16px 28px',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '9999px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                backgroundColor: '#111111',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                transition: 'all 0.25s ease'
              }}
            >
              <Plus size={18} />
              <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{t('addCustomToCart')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
