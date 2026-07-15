# Multi-Currency & Multi-Language Selector - Design Spec

**Date**: 2026-07-15  
**Feature**: Multi-Currency (IDR / USD / EUR, Default: IDR) & Multi-Language (EN / ID) Engine  
**Status**: In Progress  

---

## 1. Overview & Requirements

Introduce a global currency and internationalization (i18n) engine for Haute Parfumerie SaaS. 
- **Default Currency**: `IDR` (`Rp`)
- **Supported Currencies**:
  - `IDR` (Rp, rate multiplier: 16,000)
  - `USD` ($, rate multiplier: 1.0)
  - `EUR` (€, rate multiplier: 0.92)
- **Supported Languages**:
  - `ID` (Bahasa Indonesia)
  - `EN` (English)
- **UI Elements**:
  - Currency and Language selector dropdown pills in the sticky top Navbar.
  - Formatted currency helper function `formatPrice(amountInUSD)` used across all product cards, scent blender, shopping bag drawer, express checkout, order receipts, customer profile, and admin dashboard.
  - Multi-language dictionary `translations` providing seamless text switches for UI headings, buttons, and badges.

---

## 2. Global State & Helper Utilities (`src/context/AppContext.jsx`)

### 2.1 New State Variables
- `currency`: `'IDR'` (default), `'USD'`, or `'EUR'`
- `language`: `'ID'` (default) or `'EN'`

### 2.2 Formatting Helper: `formatPrice(amountInUSD)`
- Converts numeric USD price to current active currency:
  - If `currency === 'IDR'`: `Rp ${Math.round(amountInUSD * 16000).toLocaleString('id-ID')}`
  - If `currency === 'USD'`: `$${Number(amountInUSD).toFixed(2)}`
  - If `currency === 'EUR'`: `€${(amountInUSD * 0.92).toFixed(2)}`

### 2.3 Translation Engine: `t(key)`
- Retrieves dictionary string matching `language` and falling back gracefully.

---

## 3. UI Selectors Integration (`src/components/Navbar.jsx`)

- Compact pill dropdown selectors added into Navbar:
  - **Language Selector**: `🌐 ID` vs `🌐 EN`
  - **Currency Selector**: `🔱 IDR (Rp)` vs `🔱 USD ($)` vs `🔱 EUR (€)`

---

## 4. Acceptance Criteria

- Default page load displays prices in Indonesian Rupiah (`Rp 2.160.000` for a $135 base price).
- Switching currency updates all catalog prices, cart subtotal/discount/delivery, scent blender price calculation, checkout payment summary, and admin metrics immediately.
- Switching language updates page titles, navigation labels, button texts, and filter names.
