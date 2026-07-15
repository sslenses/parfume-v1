import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function HeroOnboarding() {
  const [activeSlide, setActiveSlide] = useState(0);

  const heroSlides = [
    {
      title: "Your Fragrance Message",
      subtitle: "Formulated according to your wishes",
      tag: "HAUTE PARFUMERIE",
      image: "/images/chanel_n5.png"
    },
    {
      title: "Bespoke Olfactory Craft",
      subtitle: "Rare natural accords blended by master perfumers",
      tag: "ARTISANAL FORMULATION",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Signature Sillage",
      subtitle: "An intimate aura designed to elevate every moment",
      tag: "EXCLUSIVE EDITIONS",
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80"
    }
  ];

  const handleActionClick = () => {
    const el = document.getElementById('custom-blender');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 650, behavior: 'smooth' });
    }
  };

  const currentSlide = heroSlides[activeSlide];

  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: '#FFFFFF',
        borderRadius: '32px',
        border: '1px solid var(--border-light, #E8E3DC)',
        padding: '48px 32px 36px',
        boxShadow: 'var(--shadow-card, 0 16px 36px rgba(0, 0, 0, 0.035))',
        marginBottom: '40px',
        overflow: 'hidden'
      }}
    >
      {/* Background Soft Gold Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          right: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(197, 160, 89, 0.08) 0%, rgba(255, 255, 255, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Luxury Tag Badge */}
        <div
          className="pill-outline"
          style={{
            marginBottom: '20px',
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 600,
            color: 'var(--accent-gold, #C5A059)',
            borderColor: 'rgba(197, 160, 89, 0.3)',
            backgroundColor: '#FAF7F4',
            padding: '6px 16px'
          }}
        >
          <Sparkles size={14} color="#C5A059" />
          <span>{currentSlide.tag}</span>
        </div>

        {/* Main Heading */}
        <h1
          style={{
            fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
            fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: '#111111',
            marginBottom: '12px',
            maxWidth: '750px',
            lineHeight: 1.15
          }}
        >
          {currentSlide.title}
        </h1>

        {/* Subtext */}
        <p
          className="text-muted"
          style={{
            fontSize: '1.1rem',
            color: '#7A7570',
            marginBottom: '32px',
            maxWidth: '520px',
            fontWeight: 400
          }}
        >
          {currentSlide.subtitle}
        </p>

        {/* Center Perfume Bottle Showcase Image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '360px',
            height: '300px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              backgroundColor: '#FAF7F4',
              border: '1px solid #E8E3DC',
              zIndex: 0
            }}
          />
          <img
            src={currentSlide.image}
            alt="Luxury Perfume Bottle Showcase"
            style={{
              position: 'relative',
              zIndex: 1,
              maxHeight: '280px',
              maxWidth: '100%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 16px 24px rgba(0, 0, 0, 0.12))',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          />
        </div>

        {/* Black Pill Action Button */}
        <button
          onClick={handleActionClick}
          className="btn-primary"
          style={{
            backgroundColor: '#111111',
            color: '#FFFFFF',
            padding: '14px 32px',
            fontSize: '0.975rem',
            fontWeight: 600,
            borderRadius: '9999px',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            border: 'none',
            transition: 'all 0.25s ease',
            marginBottom: '28px'
          }}
        >
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Create Custom Scent</span>
          <ArrowRight size={18} color="#FFFFFF" />
        </button>

        {/* Slide Indicator Dots at Bottom */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              aria-label={`Slide indicator ${index + 1}`}
              style={{
                width: activeSlide === index ? '28px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                backgroundColor: activeSlide === index ? '#111111' : '#D5CEC4',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
