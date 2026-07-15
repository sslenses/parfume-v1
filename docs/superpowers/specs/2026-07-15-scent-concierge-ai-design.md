# Scent Concierge AI - Feature Design Specification

**Date**: 2026-07-15  
**Feature**: Interactive Scent Concierge AI Chatbot Drawer & Custom Formula Engine  
**Status**: Approved by User  

---

## 1. Goal & Product Context

The **Scent Concierge AI** is an interactive, conversational luxury fragrance assistant for the Haute Parfumerie SaaS application. It acts as a digital Master Perfumer, guiding customers through personal scent discovery, matching catalog items based on mood and occasion, and automatically generating custom bespoke fragrance formulas that can be applied directly into the interactive Scent Blender.

---

## 2. Component Architecture & State Management

### 2.1 New Component
- **`src/components/ScentConciergeModal.jsx`**:
  - Floating trigger launcher pill (`Ask Scent AI ✨`) rendered at fixed bottom-right position (`bottom: 96px`, `right: 24px`).
  - Glassmorphic slide-over chat drawer backdrop overlay and conversation panel.
  - Interactive starter prompt chips, message list, rich media product recommendation cards, and custom formula action cards.

### 2.2 Global Context Updates (`src/context/AppContext.jsx`)
- **State Properties**:
  - `isConciergeOpen` (boolean): Controls visibility of the Scent Concierge Chat Drawer.
  - `conciergeMessages` (array): Chronological chat history items containing `{ id, sender, text, timestamp, recommendations, customFormula }`.
- **Context Handlers**:
  - `setIsConciergeOpen(isOpen)`: Toggle drawer visibility.
  - `sendConciergeMessage(text)`: Appends user message and triggers AI response matching logic.
  - `applyFormulaToBlender(customFormula)`: Populates Scent Blender selection state and smoothly scrolls to the Scent Blender section on Storefront.

---

## 3. User Experience & Rich Media Interactions

### 3.1 Floating Trigger Launcher
- Positioned floating above bottom navigation bar.
- Styled in Deep Charcoal (`#111111`) with glassmorphism blur, gold border accent (`#C5A059`), and pulsing subtle indicator badge.

### 3.2 Chat Drawer Header & Conversation Flow
- Master Perfumer avatar header with online status tag and clear chat action.
- Pre-populated starter chips for instant single-tap prompts:
  1. *"🌹 Recommend a luxury floral evening fragrance"*
  2. *"✨ Create a custom romantic dinner scent formula"*
  3. *"🌿 Fresh long-lasting daily work fragrance"*

### 3.3 Rich Message Cards
- **Catalog Recommendation Card**:
  - Perfume bottle thumbnail image, title, price, star rating, and one-click black pill button `+ Add to Bag`.
- **Custom Bespoke Formula Card**:
  - Olfactory breakdown: Top Note, Heart Note, Base Note, and suggested custom bottle inscription.
  - Single-click action button `✨ Apply to Scent Blender` which closes the drawer and scrolls directly to `#custom-blender`.

---

## 4. Intelligence Matching Engine

### 4.1 Knowledge Base Matrix
- **Top Notes**: Bergamot, Wild Lemon, Pink Pepper, Sea Salt.
- **Heart Notes**: Damask Rose, Jasmine Sambac, Lavender, Orange Blossom.
- **Base Notes**: Sandalwood, Bourbon Vanilla, Cedar, Ambergris.
- **Catalog Fragrance Mapping**: Chanel N°5 L'EAU, Blanche Velvet, Oud Supreme, Rose Impériale, Solar Citrus, Amber Wild, Floral Blossom, Fresh Eucalyptus.

### 4.2 Natural Response Processing Engine
- Evaluates user input for occasion (e.g. dinner, work, gift, date), mood (e.g. romantic, fresh, sensual, bold), and scent preferences.
- Returns personalized conversational guidance alongside embedded rich recommendation payloads.

---

## 5. Verification & Testing Plan

### 5.1 Manual Verification
- Verify clicking `Ask Scent AI ✨` trigger opens the drawer smoothly with glassmorphism backdrop.
- Verify clicking starter prompt chips sends messages and receives rich AI responses.
- Verify `+ Add to Bag` inside chat adds the recommended product directly into the cart drawer.
- Verify `✨ Apply to Scent Blender` inside chat smoothly scrolls to `#custom-blender` and populates the Top, Heart, Base notes, and label inscription.
- Verify responsive view on mobile (`<768px`) and desktop viewports.
