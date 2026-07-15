import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, Plus, Sliders } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ScentConciergeModal() {
  const {
    isConciergeOpen,
    setIsConciergeOpen,
    conciergeMessages,
    sendConciergeMessage,
    applyFormulaToBlender,
    addToCart
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isConciergeOpen) {
      scrollToBottom();
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [conciergeMessages, isConciergeOpen]);

  // Keyboard shortcut: Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isConciergeOpen) {
        setIsConciergeOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isConciergeOpen, setIsConciergeOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal || !inputVal.trim()) return;
    sendConciergeMessage(inputVal);
    setInputVal('');
  };

  const starterChips = [
    "🌹 Recommend a luxury floral evening fragrance",
    "✨ Create a custom romantic dinner scent formula",
    "🌿 Fresh long-lasting daily work fragrance"
  ];

  // Floating Launcher Button
  if (!isConciergeOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsConciergeOpen(true)}
        aria-label="Ask Scent Concierge AI"
        style={{
          position: 'fixed',
          bottom: '96px',
          right: '24px',
          zIndex: 890,
          backgroundColor: '#111111',
          border: '1px solid #C5A059',
          borderRadius: '9999px',
          padding: '12px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          color: '#FFFFFF',
          fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
          fontWeight: 600,
          fontSize: '0.9rem',
          letterSpacing: '0.02em',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25), 0 2px 8px rgba(197, 160, 89, 0.25)',
          transition: 'all 0.25s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
          e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 0, 0, 0.35), 0 4px 14px rgba(197, 160, 89, 0.35)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.25), 0 2px 8px rgba(197, 160, 89, 0.25)';
        }}
      >
        <Sparkles size={18} color="#C5A059" />
        <span>Ask Scent AI</span>
      </button>
    );
  }

  // Slide-Over Chat Drawer Modal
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
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 999,
        display: 'flex',
        justifyContent: 'flex-end',
        transition: 'opacity 0.3s ease'
      }}
      onClick={() => setIsConciergeOpen(false)}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          height: '100vh',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-10px 0 35px rgba(0, 0, 0, 0.2)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111111 0%, #2A2624 100%)',
            padding: '20px 22px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(197, 160, 89, 0.3)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(197, 160, 89, 0.15)',
                border: '1px solid #C5A059',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Bot size={22} color="#C5A059" />
            </div>
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading, "Outfit", sans-serif)',
                  color: '#FFFFFF',
                  letterSpacing: '0.02em'
                }}
              >
                Scent Concierge AI
              </h3>
              <p
                style={{
                  margin: '2px 0 0 0',
                  fontSize: '0.75rem',
                  color: '#C5A059',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#10B981',
                    display: 'inline-block'
                  }}
                />
                Master Olfactory Assistant • Active
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsConciergeOpen(false)}
            aria-label="Close Concierge"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              color: '#FFFFFF',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)')}
          >
            <X size={18} />
          </button>
        </div>

        {/* Quick Consult Starter Chips Bar */}
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: '#FAF7F4',
            borderBottom: '1px solid #E8E3DC',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#9A782E'
            }}
          >
            Quick Consult Starters
          </span>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingBottom: '4px',
              scrollbarWidth: 'none'
            }}
          >
            {starterChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => sendConciergeMessage(chip)}
                style={{
                  whiteSpace: 'nowrap',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E8E3DC',
                  color: '#111111',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                  flexShrink: 0
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#C5A059';
                  e.currentTarget.style.backgroundColor = '#FAF7F4';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E8E3DC';
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages Body */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            backgroundColor: '#FAF9F6',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {conciergeMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isUser ? 'flex-end' : 'flex-start',
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '88%'
                }}
              >
                {/* Bubble */}
                <div
                  style={{
                    backgroundColor: isUser ? '#111111' : '#FAF7F4',
                    color: isUser ? '#FFFFFF' : '#111111',
                    border: isUser ? 'none' : '1px solid #E8E3DC',
                    borderRadius: isUser ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                    padding: '12px 16px',
                    fontSize: '0.875rem',
                    lineHeight: '1.45',
                    boxShadow: isUser
                      ? '0 4px 12px rgba(0, 0, 0, 0.15)'
                      : '0 2px 8px rgba(0, 0, 0, 0.04)',
                    wordBreak: 'break-word'
                  }}
                >
                  {msg.text}
                </div>

                {/* Recommendations Cards */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div
                    style={{
                      marginTop: '10px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      width: '100%'
                    }}
                  >
                    {msg.recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #E8E3DC',
                          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)'
                        }}
                      >
                        <img
                          src={rec.image}
                          alt={rec.name}
                          style={{
                            width: '46px',
                            height: '46px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                            flexShrink: 0
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h4
                            style={{
                              margin: 0,
                              fontSize: '0.85rem',
                              fontWeight: 600,
                              color: '#111111',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {rec.name}
                          </h4>
                          <span
                            style={{
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              color: '#9A782E',
                              display: 'block',
                              marginTop: '2px'
                            }}
                          >
                            ${Number(rec.price).toFixed(2)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(rec)}
                          style={{
                            backgroundColor: '#111111',
                            color: '#FFFFFF',
                            borderRadius: '9999px',
                            padding: '6px 14px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            flexShrink: 0,
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#333333')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#111111')}
                        >
                          <Plus size={13} color="#FFFFFF" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Custom Bespoke Formula Card */}
                {msg.customFormula && (
                  <div
                    style={{
                      marginTop: '10px',
                      padding: '14px 16px',
                      borderRadius: '14px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #C5A059',
                      boxShadow: '0 4px 16px rgba(197, 160, 89, 0.18)',
                      width: '100%'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '8px'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: '#C5A059'
                        }}
                      >
                        Bespoke Formula Summary
                      </span>
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          color: '#111111'
                        }}
                      >
                        ${Number(msg.customFormula.price || 189.00).toFixed(2)}
                      </span>
                    </div>

                    <h4
                      style={{
                        margin: '0 0 8px 0',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        color: '#111111',
                        fontFamily: 'var(--font-heading, "Outfit", sans-serif)'
                      }}
                    >
                      {msg.customFormula.name}
                    </h4>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '6px',
                        backgroundColor: '#FAF7F4',
                        padding: '8px 10px',
                        borderRadius: '8px',
                        marginBottom: '12px',
                        fontSize: '0.75rem'
                      }}
                    >
                      <div>
                        <span style={{ display: 'block', color: '#888888', fontSize: '0.65rem' }}>Top</span>
                        <strong style={{ color: '#111111' }}>{msg.customFormula.topNote || 'N/A'}</strong>
                      </div>
                      <div>
                        <span style={{ display: 'block', color: '#888888', fontSize: '0.65rem' }}>Heart</span>
                        <strong style={{ color: '#111111' }}>{msg.customFormula.heartNote || 'N/A'}</strong>
                      </div>
                      <div>
                        <span style={{ display: 'block', color: '#888888', fontSize: '0.65rem' }}>Base</span>
                        <strong style={{ color: '#111111' }}>{msg.customFormula.baseNote || 'N/A'}</strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => applyFormulaToBlender(msg.customFormula)}
                      style={{
                        width: '100%',
                        backgroundColor: '#111111',
                        color: '#C5A059',
                        border: '1px solid #C5A059',
                        borderRadius: '9999px',
                        padding: '9px 16px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#C5A059';
                        e.currentTarget.style.color = '#111111';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#111111';
                        e.currentTarget.style.color = '#C5A059';
                      }}
                    >
                      <Sliders size={14} />
                      <span>Apply to Scent Blender</span>
                    </button>
                  </div>
                )}

                {/* Timestamp */}
                <span
                  style={{
                    fontSize: '0.65rem',
                    color: '#888888',
                    marginTop: '4px',
                    padding: '0 4px'
                  }}
                >
                  {msg.timestamp}
                </span>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Form */}
        <form
          onSubmit={handleSend}
          style={{
            padding: '14px 16px',
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #E8E3DC',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask Scent Concierge about notes, mood..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            style={{
              flex: 1,
              height: '42px',
              padding: '0 18px',
              borderRadius: '9999px',
              border: '1px solid #E8E3DC',
              backgroundColor: '#FAF7F4',
              fontSize: '0.85rem',
              color: '#111111',
              outline: 'none',
              transition: 'all 0.2s ease',
              fontFamily: 'var(--font-body, "Inter", sans-serif)'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#C5A059';
              e.target.style.backgroundColor = '#FFFFFF';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#E8E3DC';
              e.target.style.backgroundColor = '#FAF7F4';
            }}
          />
          <button
            type="submit"
            aria-label="Send Message"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#111111',
              border: 'none',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C5A059')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#111111')}
          >
            <Send size={16} color="#FFFFFF" />
          </button>
        </form>
      </div>
    </div>
  );
}
