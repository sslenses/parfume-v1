# Design Specification: Luxury Perfume SaaS Web App (Desktop & Mobile Unified UI)

## 1. Overview
The goal is to build a high-end, luxury Perfume SaaS web application with a unified desktop & mobile design system inspired by the warm beige/sand aesthetic (`#F3EFEA`). The desktop layout expands the mobile UI into a spacious, responsive multi-column layout while keeping full visual consistency (floating soft-white rounded cards, black pill buttons, warm neutral canvas, clean typography).

## 2. Target Aesthetics & Design System
- **Color Palette**:
  - Main Background: `#F3EFEA` (Warm Soft Sand)
  - Card Background: `#FFFFFF` (Pure White)
  - Dark Accent / Primary Buttons: `#111111` (Deep Charcoal/Black)
  - Text Primary: `#181818` (Strong Charcoal)
  - Text Muted: `#7D7771` (Warm Soft Grey)
  - Border / Accent lines: `#E8E3DC`
- **Typography**: Google Fonts `Outfit` / `Plus Jakarta Sans` for clean geometric headings and readable body text.
- **Card Styling**:
  - `border-radius`: `28px`
  - `box-shadow`: `0 16px 36px rgba(0, 0, 0, 0.03), 0 4px 12px rgba(0, 0, 0, 0.02)`
- **Pill Buttons & Inputs**: Fully rounded (`border-radius: 9999px`) with black/white high contrast interaction design.

## 3. Architecture & Tech Stack
- **Framework**: React 18 + Vite (SPA)
- **State Management**: React `useState` & `useContext` for Cart, Filter, Custom Scent Blender, and Order Checkout status.
- **Styling**: Vanilla CSS (`src/index.css`) with modular design tokens (`:root` CSS variables).
- **Icons**: Lucide Icons / Clean SVG Icons.

## 4. Key Features & Application Modules

### A. Navigation & Top Header
- Logo ("PARFUME.CO" / "EAU DE PARFUM")
- Category Navigation Chips (Rose, Blossom, Woody, Fresh, Amber, Citrus)
- Global Search input with instant filter
- Cart Indicator Badge with quick side drawer trigger
- Interactive Fragrance Customizer launch button

### B. Hero Onboarding Section ("Your Fragrance Message")
- Large featured fragrance visual banner
- Slogan: "Formulated according to your wishes"
- Action button: "Start Custom Blend" / "Explore Collection"

### C. Product Catalog & Category Explorer ("Select Your Favorite Products")
- Filter chips with item counts (e.g. 🌹 Rose (11), 🌼 Blossom (14), 🌲 Woody (9), 🍋 Citrus (8))
- Product Grid displaying rich dummy perfume cards:
  - Chanel N°5 L'EAU ($135.00)
  - Eau Premium Floral ($69.99)
  - Maison Oud Supreme ($185.00)
  - Blanche Velvet ($120.00)
  - Amber & Wild Rose ($95.00)
  - Solar Citrus Eau ($110.00)
- Quick "Add to Cart" button & Wishlist heart toggle

### D. Interactive Scent Blender Tool ("Create Your Custom Message")
- Allows users to pick Top Notes, Heart Notes, and Base Notes
- Live preview of custom perfume bottle label with personalized message
- Volume selection (50ml, 100ml)
- Add custom formulated perfume directly to cart

### E. Product Detail View Modal
- Detailed description, volume options, ingredient pyramid, similar fragrance recommendations.

### F. Side Drawer Shopping Cart
- Item quantity modifiers (+ / -), subtotal, promo code application (`LUXURY10` for 10% off), shipping estimation.

### G. Checkout & Payment Simulation Modal
- Customer details (Name, Address, Delivery selection)
- Payment Method Selection (Credit Card, QRIS Instant, Virtual Account Bank Transfer)
- Simulated payment processing spinner -> Completed Order State
- Printable / Viewable digital Receipt & Invoice Modal with breakdown.

## 5. Verification & Testing Plan
- Validate responsiveness across Desktop (1440px+), Laptop (1024px), Tablet (768px), and Mobile (375px).
- Verify smooth cart interactions, item additions, quantity updates, custom scent label generation, and mock payment order flow.
