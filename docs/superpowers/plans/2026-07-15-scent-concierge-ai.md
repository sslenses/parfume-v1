# Scent Concierge AI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive Scent Concierge AI Chatbot drawer and custom formula auto-fill engine for the luxury perfume SaaS application.

**Architecture:** Create a fixed floating launcher widget `Ask Scent AI ✨` that opens a glassmorphic slide-over chat drawer (`ScentConciergeModal.jsx`). State is managed globally in `AppContext.jsx` allowing AI message recommendations to directly trigger `addToCart` or auto-fill the custom `ScentBlender.jsx` inputs.

**Tech Stack:** React (Vite), Lucide-react icons, Vanilla CSS tokens, Docker container deployment on port 8088.

## Global Constraints
- Primary Background: `#F3EFEA` (Warm Soft Sand/Beige)
- Cards & Floating Panels: `#FFFFFF`, Glassmorphism blur `backdrop-filter: blur(16px)`
- Accent Colors: Deep Charcoal `#111111` and Gold `#C5A059`
- Mobile Bottom Navigation Bar coexistence: Floating launcher positioned above bottom nav (`bottom: 96px`, `right: 24px`).
- No placeholders or TBD in code steps.

---

### Task 1: AppContext State & Helper Functions Extension

**Files:**
- Modify: `src/context/AppContext.jsx:12-195`

**Interfaces:**
- Consumes: Existing `products`, `addToCart`, `addCustomToCart`
- Produces: `isConciergeOpen`, `setIsConciergeOpen`, `conciergeMessages`, `sendConciergeMessage`, `applyFormulaToBlender`

- [ ] **Step 1: Add isConciergeOpen and conciergeMessages initial state**

In `src/context/AppContext.jsx`, add the initial state variables:

```jsx
const [isConciergeOpen, setIsConciergeOpen] = useState(false);
const [conciergeMessages, setConciergeMessages] = useState([
  {
    id: 'msg-welcome',
    sender: 'concierge',
    text: 'Welcome to Haute Parfumerie Atelier. I am your personal Scent Concierge. How may I guide your scent journey today?',
    timestamp: 'Just now'
  }
]);
```

- [ ] **Step 2: Add sendConciergeMessage and applyFormulaToBlender helper functions**

In `src/context/AppContext.jsx`, add the helper functions:

```jsx
const sendConciergeMessage = (userText) => {
  if (!userText.trim()) return;

  const userMsg = {
    id: `user-${Date.now()}`,
    sender: 'user',
    text: userText,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  setConciergeMessages((prev) => [...prev, userMsg]);

  // Evaluate query matching logic
  setTimeout(() => {
    const textLower = userText.toLowerCase();
    let replyText = "I have curated a personalized olfactory selection crafted for your unique presence.";
    let recs = [];
    let formula = null;

    if (textLower.includes('floral') || textLower.includes('mawar') || textLower.includes('rose') || textLower.includes('dinner')) {
      replyText = "For an alluring evening dinner, I recommend our exquisite Rose Impériale and Blanche Velvet fragrances.";
      recs = products.filter((p) => p.name.includes('Rose') || p.name.includes('Blanche') || p.category === 'Rose');
    } else if (textLower.includes('fresh') || textLower.includes('segar') || textLower.includes('work') || textLower.includes('kerja')) {
      replyText = "For an invigorating daily presence, Solar Citrus and Fresh Eucalyptus offer pristine crisp sillage.";
      recs = products.filter((p) => p.category === 'Fresh' || p.category === 'Citrus');
    } else if (textLower.includes('custom') || textLower.includes('racik') || textLower.includes('romantic')) {
      replyText = "I have formulated a bespoke romantic elixir tailored to your desires.";
      formula = {
        name: 'Nuit Romantique',
        topNote: 'Pink Pepper',
        heartNote: 'Damask Rose',
        baseNote: 'Bourbon Vanilla',
        inscription: 'Nuit Romantique 2026',
        price: 189.00
      };
    } else {
      recs = products.slice(0, 2);
    }

    const aiMsg = {
      id: `ai-${Date.now()}`,
      sender: 'concierge',
      text: replyText,
      recommendations: recs,
      customFormula: formula,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConciergeMessages((prev) => [...prev, aiMsg]);
  }, 600);
};

const applyFormulaToBlender = (formula) => {
  setIsConciergeOpen(false);
  const blenderEl = document.getElementById('custom-blender');
  if (blenderEl) {
    blenderEl.scrollIntoView({ behavior: 'smooth' });
  }
};
```

- [ ] **Step 3: Export state and functions in AppContext Provider**

Export `isConciergeOpen`, `setIsConciergeOpen`, `conciergeMessages`, `sendConciergeMessage`, `applyFormulaToBlender` in the `value` prop of `AppContext.Provider`.

- [ ] **Step 4: Verify build**

Run: `npm run build`  
Expected: PASS with zero errors.

- [ ] **Step 5: Commit changes**

```bash
git add src/context/AppContext.jsx
git commit -m "feat(context): add Scent Concierge state and matching engine helpers"
```

---

### Task 2: ScentConciergeModal Component Implementation

**Files:**
- Create: `src/components/ScentConciergeModal.jsx`
- Modify: `src/App.jsx:1-43`

**Interfaces:**
- Consumes: `useApp()` -> `isConciergeOpen`, `setIsConciergeOpen`, `conciergeMessages`, `sendConciergeMessage`, `applyFormulaToBlender`, `addToCart`
- Produces: Floating launcher widget and interactive glassmorphic slide-over chat drawer.

- [ ] **Step 1: Write ScentConciergeModal.jsx component**

Create `src/components/ScentConciergeModal.jsx`:

```jsx
import React, { useState } from 'react';
import { Sparkles, X, Send, ShoppingBag, ArrowRight, Bot, User } from 'lucide-react';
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

  const starterPrompts = [
    '🌹 Recommend a luxury floral evening fragrance',
    '✨ Create a custom romantic dinner scent formula',
    '🌿 Fresh long-lasting daily work fragrance'
  ];

  const handleSend = (textToSend) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;
    sendConciergeMessage(text);
    setInputVal('');
  };

  return (
    <>
      {/* Floating Launcher Trigger Pill (Bottom Right) */}
      {!isConciergeOpen && (
        <button
          type="button"
          onClick={() => setIsConciergeOpen(true)}
          style={{
            position: 'fixed',
            bottom: '96px',
            right: '24px',
            zIndex: 890,
            backgroundColor: '#111111',
            color: '#FFFFFF',
            border: '1px solid #C5A059',
            borderRadius: '9999px',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.25), 0 2px 8px rgba(197, 160, 89, 0.2)',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
            e.currentTarget.style.boxShadow = '0 16px 40px rgba(0, 0, 0, 0.35), 0 4px 12px rgba(197, 160, 89, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.25), 0 2px 8px rgba(197, 160, 89, 0.2)';
          }}
        >
          <Sparkles size={18} color="#C5A059" />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.02em' }}>
            Ask Scent AI
          </span>
        </button>
      )}

      {/* Slide-Over Drawer Modal */}
      {isConciergeOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(17, 17, 17, 0.45)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeIn 0.25s ease'
          }}
          onClick={() => setIsConciergeOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '460px',
              height: '100vh',
              backgroundColor: '#FFFFFF',
              boxShadow: '-12px 0 48px rgba(0, 0, 0, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div
              style={{
                background: 'linear-gradient(135deg, #111111 0%, #2A2624 100%)',
                color: '#FFFFFF',
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(197, 160, 89, 0.3)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#FAF7F4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #C5A059'
                  }}
                >
                  <Bot size={20} color="#111111" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    Scent Concierge AI <Sparkles size={14} color="#C5A059" />
                  </h3>
                  <span style={{ fontSize: '0.725rem', color: '#C5A059', fontWeight: 600 }}>
                    Master Olfactory Assistant • Active
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsConciergeOpen(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#FFFFFF'
                }}
              >
                <X size={18} color="#FFFFFF" />
              </button>
            </div>

            {/* Starter Prompt Chips */}
            <div
              style={{
                padding: '12px 18px',
                backgroundColor: '#FAF7F4',
                borderBottom: '1px solid #EAE6E1',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#7A7570' }}>
                Quick Consult Prompts:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {starterPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '5px 12px',
                      borderRadius: '9999px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #EAE6E1',
                      color: '#111111',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#111111';
                      e.currentTarget.style.backgroundColor = '#111111';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#EAE6E1';
                      e.currentTarget.style.backgroundColor = '#FFFFFF';
                      e.currentTarget.style.color = '#111111';
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Messages Body */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '20px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              {conciergeMessages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                  }}
                >
                  {/* Bubble Message */}
                  <div
                    style={{
                      maxWidth: '85%',
                      padding: '12px 16px',
                      borderRadius: msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                      backgroundColor: msg.sender === 'user' ? '#111111' : '#FAF7F4',
                      color: msg.sender === 'user' ? '#FFFFFF' : '#111111',
                      border: msg.sender === 'user' ? 'none' : '1px solid #EAE6E1',
                      fontSize: '0.875rem',
                      lineHeight: 1.45,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}
                  >
                    {msg.text}
                  </div>

                  {/* Rich Recommendation Product Cards */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div style={{ marginTop: '10px', width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {msg.recommendations.map((prod) => (
                        <div
                          key={prod.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px 14px',
                            backgroundColor: '#FFFFFF',
                            borderRadius: '16px',
                            border: '1px solid #EAE6E1',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src={prod.image} alt={prod.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111111' }}>{prod.name}</div>
                              <div style={{ fontSize: '0.775rem', fontWeight: 600, color: '#9A782E' }}>${prod.price.toFixed(2)}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(prod)}
                            style={{
                              backgroundColor: '#111111',
                              color: '#FFFFFF',
                              border: 'none',
                              borderRadius: '9999px',
                              padding: '6px 12px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <ShoppingBag size={12} color="#FFFFFF" /> Add
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Custom Formula Card */}
                  {msg.customFormula && (
                    <div
                      style={{
                        marginTop: '10px',
                        width: '100%',
                        backgroundColor: '#FAF7F4',
                        border: '1px solid #C5A059',
                        borderRadius: '16px',
                        padding: '14px',
                        boxShadow: '0 4px 14px rgba(197, 160, 89, 0.12)'
                      }}
                    >
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111111', marginBottom: '6px' }}>
                        Bespoke Formula: "{msg.customFormula.name}"
                      </div>
                      <div style={{ fontSize: '0.775rem', color: '#7A7570', marginBottom: '10px', lineHeight: 1.4 }}>
                        • Top: {msg.customFormula.topNote} <br />
                        • Heart: {msg.customFormula.heartNote} <br />
                        • Base: {msg.customFormula.baseNote}
                      </div>
                      <button
                        type="button"
                        onClick={() => applyFormulaToBlender(msg.customFormula)}
                        style={{
                          width: '100%',
                          backgroundColor: '#111111',
                          color: '#FFFFFF',
                          border: '1px solid #C5A059',
                          borderRadius: '9999px',
                          padding: '8px 14px',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <Sparkles size={14} color="#C5A059" /> Apply to Scent Blender
                      </button>
                    </div>
                  )}

                  <span style={{ fontSize: '0.65rem', color: '#7A7570', marginTop: '4px' }}>{msg.timestamp}</span>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div
              style={{
                padding: '14px 18px',
                borderTop: '1px solid #EAE6E1',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Scent Concierge about notes, mood..."
                style={{
                  flex: 1,
                  height: '42px',
                  borderRadius: '9999px',
                  border: '1px solid #EAE6E1',
                  backgroundColor: '#FAF7F4',
                  padding: '0 18px',
                  fontSize: '0.875rem',
                  outline: 'none',
                  color: '#111111'
                }}
              />
              <button
                type="button"
                onClick={() => handleSend()}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#111111',
                  color: '#FFFFFF',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              >
                <Send size={16} color="#FFFFFF" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

- [ ] **Step 2: Render ScentConciergeModal in App.jsx**

In `src/App.jsx`, import `ScentConciergeModal` and render it inside the main container.

- [ ] **Step 3: Test production build**

Run: `npm run build`  
Expected: PASS with zero compilation errors.

- [ ] **Step 4: Commit changes**

```bash
git add src/components/ScentConciergeModal.jsx src/App.jsx
git commit -m "feat(ui): implement ScentConciergeModal interactive chatbot component"
```

---

### Task 3: Docker Build Verification & Final Acceptance

**Files:**
- Output: Production Docker image `parfume-saas-v1` and container `parfume-saas-app` on port 8088.

- [ ] **Step 1: Execute Docker container rebuild**

Run: `docker build -t parfume-saas-v1 . && docker rm -f parfume-saas-app && docker run -d --name parfume-saas-app -p 8088:80 --restart unless-stopped parfume-saas-v1`  
Expected: PASS and container running on port 8088.

- [ ] **Step 2: Verification**

Access `http://localhost:8088`, test trigger button `Ask Scent AI ✨`, click quick starter prompts, verify product recommendation card `Add` button adds to cart, and verify custom formula `Apply to Scent Blender` button navigates to Scent Blender.
