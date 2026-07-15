# Multi-Currency & Multi-Language Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Multi-Currency (IDR default, USD, EUR) and Multi-Language (ID, EN) engine with UI selectors in Navbar and global price formatting across the entire app.

**Architecture:** Create `translations.js` dictionary, update `AppContext.jsx` with `currency` ('IDR' default), `language` ('ID' default), `formatPrice` function, and `t` translation helper. Add currency & language pill selectors in `Navbar.jsx`, and replace hardcoded price/string formats across components.

**Tech Stack:** React (Vite), Lucide-react, Vanilla CSS tokens.

## Global Constraints
- Default Currency: `IDR` (`Rp 2.160.000` for 135 base price)
- Exchange rates: 1 USD = 16,000 IDR, 1 USD = 0.92 EUR
- Default Language: `ID` (Bahasa Indonesia)
- High contrast luxury aesthetic preserved across all selectors

---

### Task 1: Translation Dictionary & AppContext Engine Extension

**Files:**
- Create: `src/data/translations.js`
- Modify: `src/context/AppContext.jsx`

**Interfaces:**
- Consumes: Raw USD prices & dictionary key strings
- Produces: `currency`, `setCurrency`, `language`, `setLanguage`, `formatPrice(usdAmount)`, `t(key)`

- [ ] **Step 1: Create translations.js dictionary**

Create `src/data/translations.js`:

```javascript
export const translations = {
  ID: {
    brandSubtitle: 'HAUTE PARFUMERIE',
    searchPlaceholder: 'Cari aroma parfum mewah...',
    myAccount: 'Akun Saya',
    storefront: 'Toko',
    adminPanel: 'Panel Admin',
    cart: 'Keranjang',
    heroTitle: 'Pesan Aroma Pribadi Anda',
    heroSubtitle: 'Diracik khusus sesuai dengan impian dan kepribadian Anda',
    heroCta: 'Racik Parfum Kustom',
    catalogHeading: 'Pilihan Parfum Favorit Anda',
    catalogSubtitle: 'Temukan beragam koleksi produk parfum eksklusif',
    allCategories: 'Semua',
    addToCart: 'Tambah',
    createCustomTitle: 'Buat Pesan Aroma Kustom Anda',
    topNoteLabel: '1. Pilih Top Note (Impresi Awal)',
    heartNoteLabel: '2. Pilih Heart Note (Kepribadian Utama)',
    baseNoteLabel: '3. Pilih Base Note (Daya Tahan Aroma)',
    bottleEngravingLabel: '4. Ukiran Label Botol',
    selectVolumeLabel: '5. Pilih Volume Botol',
    addCustomToCart: 'Tambah Racikan Kustom ke Keranjang',
    shoppingBagTitle: 'Tas Belanja',
    proceedToCheckout: 'Lanjut ke Pembayaran',
    askScentAi: 'Tanya Scent AI',
    conciergeTitle: 'Scent Concierge AI'
  },
  EN: {
    brandSubtitle: 'HAUTE PARFUMERIE',
    searchPlaceholder: 'Search luxury scents...',
    myAccount: 'My Account',
    storefront: 'Storefront',
    adminPanel: 'Admin Panel',
    cart: 'Cart',
    heroTitle: 'Your Fragrance Message',
    heroSubtitle: 'Formulated according to your wishes and personality',
    heroCta: 'Create Custom Scent',
    catalogHeading: 'Select Your Favorite Products',
    catalogSubtitle: 'Find a wide variety of luxury perfume products',
    allCategories: 'All',
    addToCart: 'Add',
    createCustomTitle: 'Create Your Custom Fragrance Message',
    topNoteLabel: '1. Select Top Note (Initial Impression)',
    heartNoteLabel: '2. Select Heart Note (Core Personality)',
    baseNoteLabel: '3. Select Base Note (Lasting Sillage)',
    bottleEngravingLabel: '4. Bottle Label Engraving',
    selectVolumeLabel: '5. Select Bottle Volume',
    addCustomToCart: 'Add Custom Scent to Bag',
    shoppingBagTitle: 'Shopping Bag',
    proceedToCheckout: 'Proceed to Checkout',
    askScentAi: 'Ask Scent AI',
    conciergeTitle: 'Scent Concierge AI'
  }
};
```

- [ ] **Step 2: Update AppContext.jsx with currency, language, formatPrice, and t**

In `src/context/AppContext.jsx`:
1. Import `translations` from `../data/translations`.
2. Add state: `const [currency, setCurrency] = useState('IDR');` and `const [language, setLanguage] = useState('ID');`.
3. Add `formatPrice`:
```javascript
const formatPrice = (amountInUSD) => {
  const num = Number(amountInUSD) || 0;
  if (currency === 'IDR') {
    return `Rp ${Math.round(num * 16000).toLocaleString('id-ID')}`;
  }
  if (currency === 'EUR') {
    return `€${(num * 0.92).toFixed(2)}`;
  }
  return `$${num.toFixed(2)}`;
};
```
4. Add `t`:
```javascript
const t = (key) => {
  return translations[language]?.[key] || translations['EN']?.[key] || key;
};
```
5. Export `currency`, `setCurrency`, `language`, `setLanguage`, `formatPrice`, `t` in Provider `value`.

- [ ] **Step 3: Test build**

Run: `npm run build`  
Expected: PASS with zero compilation errors.

- [ ] **Step 4: Commit**

```bash
git add src/data/translations.js src/context/AppContext.jsx
git commit -m "feat(i18n): add translations dictionary, currency rates, and formatPrice helper"
```

---

### Task 2: Navbar Currency & Language Selectors Integration

**Files:**
- Modify: `src/components/Navbar.jsx`

**Interfaces:**
- Consumes: `useApp()` -> `currency`, `setCurrency`, `language`, `setLanguage`, `t`
- Produces: Interactive currency and language pill dropdown controls in Navbar.

- [ ] **Step 1: Add Currency & Language Selectors in Navbar.jsx**

In `src/components/Navbar.jsx`:
1. Destructure `currency`, `setCurrency`, `language`, `setLanguage`, `t` from `useApp()`.
2. Add `Globe` icon import from `lucide-react`.
3. Render sleek dropdown selector pills inside `navbar-desktop-actions`:
   - Language selector (`ID` / `EN`)
   - Currency selector (`IDR (Rp)` / `USD ($)` / `EUR (€)`)
4. Update static text labels to use `t(...)` (e.g. `t('brandSubtitle')`, `t('myAccount')`, `t('searchPlaceholder')`).

- [ ] **Step 2: Test build**

Run: `npm run build`  
Expected: PASS with zero compilation errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Navbar.jsx
git commit -m "feat(ui): add currency and language selector dropdowns in Navbar"
```

---

### Task 3: Component Price Formatting & Translation Integration

**Files:**
- Modify: `src/components/ProductCard.jsx`
- Modify: `src/components/ProductDetailModal.jsx`
- Modify: `src/components/ScentBlender.jsx`
- Modify: `src/components/CartDrawer.jsx`
- Modify: `src/components/CheckoutModal.jsx`
- Modify: `src/components/OrderConfirmationModal.jsx`
- Modify: `src/components/UserProfileModal.jsx`
- Modify: `src/components/admin/AdminDashboard.jsx`

**Interfaces:**
- Consumes: `formatPrice`, `t` from `useApp()`
- Produces: Unified currency formatting and localized copy across the app.

- [ ] **Step 1: Replace hardcoded price formatting in components**

In each component:
1. Import `formatPrice` and `t` from `useApp()`.
2. Replace `${Number(price).toFixed(2)}` or `$${price}` with `formatPrice(price)`.
3. Update UI labels with `t(...)` strings where applicable.

- [ ] **Step 2: Test production build**

Run: `npm run build`  
Expected: PASS with zero compilation errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/
git commit -m "refactor(i18n): update all product, cart, checkout, blender, and dashboard components to use formatPrice and t"
```

---

### Task 4: Docker Container Rebuild & Acceptance Verification

- [ ] **Step 1: Rebuild Docker image & restart container on port 8088**

Run: `docker build -t parfume-saas-v1 . && docker rm -f parfume-saas-app && docker run -d --name parfume-saas-app -p 8088:80 --restart unless-stopped parfume-saas-v1`

- [ ] **Step 2: Acceptance Verification**

Verify:
1. Page loads with default currency **`IDR (Rp)`** (e.g. `Rp 2.160.000` for $135 base price) and language **`ID`**.
2. Changing currency selector to `USD ($)` or `EUR (€)` instantly updates prices across Storefront, Scent Blender, Cart, Checkout, and Admin metrics.
3. Changing language selector to `EN` updates titles, navbar, and buttons to English.
