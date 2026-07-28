# Luxury Perfume SaaS Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a luxury Perfume SaaS web application with a unified desktop & mobile aesthetic (`#F3EFEA` warm sand canvas, floating white panels, pill controls), custom fragrance blender ("Your Fragrance Message"), multi-step checkout with simulated payment gateway, and an Admin Management Dashboard.

**Architecture:** A modern single-page React app built with Vite, utilizing React Context (`AppContext`) for unified global state (Catalog, Custom Formulas, Cart, Orders, Admin mode). Styled with modular CSS design tokens in `index.css`.

**Tech Stack:** React 18, Vite, Lucide React Icons, Vanilla CSS Design System.

## Global Constraints
- Primary Background: `#F3EFEA` (Warm Sand/Beige)
- Card Containers: `#FFFFFF` with `border-radius: 28px` and soft elevation shadows.
- Action Buttons & Chips: `#111111` deep black rounded pills with white text.
- Full desktop & mobile responsive consistency.
- Realistic dummy data and fully working interactive checkout & admin status modifier.

---

### Task 1: Initialize Vite Project & Design System Tokens

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `src/index.css`
- Create: `src/App.jsx`
- Create: `src/main.jsx`

**Interfaces:**
- Consumes: None
- Produces: CSS Tokens (`--bg-sand`, `--bg-card`, `--text-dark`, `--accent-black`, `--radius-xl`) and base Vite React scaffolding.

- [ ] **Step 1: Scaffolding Vite React App in current directory**
Run: `npx -y create-vite@latest ./ --template react`

- [ ] **Step 2: Install lucide-react icons**
Run: `npm install lucide-react`

- [ ] **Step 3: Define CSS Variables & Core Design System in `src/index.css`**
Define warm sand background `#F3EFEA`, font styles, floating card mixins, black pill buttons, responsive layout variables.

- [ ] **Step 4: Verify initial setup build**
Run: `npm run build`
Expected: Successful compilation with zero errors.

---

### Task 2: Create Mock Data Model & AppContext Provider

**Files:**
- Create: `src/data/perfumeData.js`
- Create: `src/context/AppContext.jsx`
- Modify: `src/main.jsx`

**Interfaces:**
- Consumes: None
- Produces: `useApp()` hook delivering `{ products, categories, cart, orders, isCartOpen, customBlend, activeMode, dispatch }`.

- [ ] **Step 1: Create `src/data/perfumeData.js`**
Include 8 rich perfume products (Chanel N°5 L'EAU, Blanche Velvet, Oud Supreme, Rose Impériale, Solar Citrus, Amber Wild, Floral Blossom, Fresh Eucalyptus) with top/heart/base notes, price, category, rating, image, and initial mock admin orders.

- [ ] **Step 2: Create `src/context/AppContext.jsx`**
Implement state for:
- Storefront catalog & search filter
- Shopping Cart items, quantity updates, promo code (`LUXURY10` = 10% off)
- Custom Scent Builder formulation state
- Admin/Storefront Mode Toggle (`'customer'` vs `'admin'`)
- Orders list with status updates (`'Order Placed'`, `'Blending Scent'`, `'Shipped'`, `'Delivered'`).

- [ ] **Step 3: Wrap App with AppProvider in `src/main.jsx`**

---

### Task 3: Global Navigation Bar & View Mode Switcher

**Files:**
- Create: `src/components/Navbar.jsx`

**Interfaces:**
- Consumes: `useApp()` from `AppContext`
- Produces: Top header with Logo, Mode Switcher Toggle (Storefront / Admin), Live Search, and Cart Drawer Trigger with Badge count.

- [ ] **Step 1: Create `src/components/Navbar.jsx`**
Implement sleek pill-shaped header matching the screenshot aesthetics, search bar input, cart badge, and top view switcher.

---

### Task 4: Storefront Hero & Category Filters

**Files:**
- Create: `src/components/HeroOnboarding.jsx`
- Create: `src/components/CategoryFilter.jsx`

**Interfaces:**
- Consumes: `categories`, `activeCategory`, `onSelectCategory` from `AppContext`
- Produces: Hero banner ("Your Fragrance Message - Formulated according to your wishes") and interactive category pill selector ("Select Your Favorite Products").

- [ ] **Step 1: Create `src/components/HeroOnboarding.jsx`**
Hero card with beige tone background, product highlight visual, text typography matching image, and CTA to launch Scent Customizer.

- [ ] **Step 2: Create `src/components/CategoryFilter.jsx`**
Category chips (Rose, Blossom, Woody, Fresh, Amber, Citrus) displaying icon, item count, and active highlight state.

---

### Task 5: Product Grid & Detail Inspection Modal

**Files:**
- Create: `src/components/ProductCard.jsx`
- Create: `src/components/ProductGrid.jsx`
- Create: `src/components/ProductDetailModal.jsx`

**Interfaces:**
- Consumes: `products`, `activeCategory`, `searchQuery` from `AppContext`
- Produces: Product cards with perfume photos, quick add-to-cart, and detailed fragrance modal with notes pyramid.

- [ ] **Step 1: Create `src/components/ProductCard.jsx`**
Floating white card, bottle thumbnail, title, price, wishlist heart button, and black `+ Add To Cart` pill button.

- [ ] **Step 2: Create `src/components/ProductGrid.jsx`**
Responsive grid mapping filtered products.

- [ ] **Step 3: Create `src/components/ProductDetailModal.jsx`**
Modal overlay showing high-res bottle photo, Scent Notes Breakdown (Top, Heart, Base), volume select, and "Similar This" recommendations matching the 3rd mockup screen in the reference photo.

---

### Task 6: Interactive Scent Blender Tool ("Your Fragrance Message")

**Files:**
- Create: `src/components/ScentBlender.jsx`

**Interfaces:**
- Consumes: `addCustomToCart` from `AppContext`
- Produces: Step-by-step fragrance creator tool with note selection (Top, Heart, Base), bottle label engraving text input, capacity select, and add-to-cart handler.

- [ ] **Step 1: Create `src/components/ScentBlender.jsx`**
Interactive controls:
- Top Note Picker (Bergamot, Wild Lemon, Pink Pepper, Sea Salt)
- Heart Note Picker (Damask Rose, Jasmine, Lavender, Orange Blossom)
- Base Note Picker (Sandalwood, Bourbon Vanilla, Cedar, Ambergris)
- Bottle Label Inscription input (Real-time render on bottle visualization)
- Capacity Selector (50ml / 100ml)
- Add Custom Perfume to Cart button ($149.00).

---

### Task 7: Side Cart Drawer & Promo Code Engine

**Files:**
- Create: `src/components/CartDrawer.jsx`

**Interfaces:**
- Consumes: `cart`, `updateQuantity`, `removeFromCart`, `applyPromoCode`, `closeCart`, `openCheckout` from `AppContext`
- Produces: Slide-over cart panel with order subtotal, discount calculation, item list, andProceed to Checkout CTA.

- [ ] **Step 1: Create `src/components/CartDrawer.jsx`**
Slide-over drawer with item previews, quantity +/- buttons, promo code entry (`LUXURY10`), price summary breakdown, and transition to Checkout.

---

### Task 8: Multi-Step Checkout & Simulated Payment Gateway

**Files:**
- Create: `src/components/CheckoutModal.jsx`
- Create: `src/components/OrderConfirmationModal.jsx`

**Interfaces:**
- Consumes: `cart`, `placeOrder`, `activeOrder`, `clearCart` from `AppContext`
- Produces: Multi-step payment modal (Address -> Payment Method: QRIS / Credit Card / Bank Transfer -> Simulated Authorization -> Order Invoice modal with printable receipt).

- [ ] **Step 1: Create `src/components/CheckoutModal.jsx`**
Forms for Customer details, shipping choice, and payment tabs with instant QRIS QR display, virtual account copy buttons, and credit card input.

- [ ] **Step 2: Create `src/components/OrderConfirmationModal.jsx`**
Processing state loader followed by success confirmation, order ID, shipping tracking stepper, and detailed downloadable digital receipt invoice.

---

### Task 9: Admin Control Dashboard & Fulfillment Center

**Files:**
- Create: `src/components/admin/AdminDashboard.jsx`
- Create: `src/components/admin/AdminOrders.jsx`
- Create: `src/components/admin/AdminProducts.jsx`

**Interfaces:**
- Consumes: `orders`, `products`, `updateOrderStatus`, `addProduct` from `AppContext`
- Produces: Admin dashboard with revenue stats cards, status modifier select dropdowns for customer orders (*Processing*, *Blending*, *Shipped*, *Delivered*), and catalog inventory manager.

- [ ] **Step 1: Create `src/components/admin/AdminDashboard.jsx`**
Header metrics (Total Sales Revenue, Orders Count, Active Custom Blends, Stock Status).

- [ ] **Step 2: Create `src/components/admin/AdminOrders.jsx`**
Order table listing custom message instructions, customer address, payment status, and dropdown selector to modify fulfillment stage in real time.

- [ ] **Step 3: Create `src/components/admin/AdminProducts.jsx`**
Product catalog table with add new product modal.

---

### Task 10: Asset Generation & Final System Integration

**Files:**
- Create: Bespoke perfume images via `generate_image` tool
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: All components from Tasks 3 - 9
- Produces: Complete, polished end-to-end luxury Perfume SaaS web application.

- [ ] **Step 1: Generate high-resolution studio perfume bottle images**
Generate luxury perfume bottle images matching the beige aesthetic for product cards and custom blender.

- [ ] **Step 2: Assemble main layout in `src/App.jsx`**
Combine Storefront Navigation, Hero Onboarding, Category Filter, Product Grid, Scent Blender section, Cart Drawer, Checkout Modals, and Admin Dashboard view switch.

- [ ] **Step 3: Run full production build & verification**
Run: `npm run build`
Expected: Zero build errors.
