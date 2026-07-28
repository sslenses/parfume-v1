# Product Requirement Document (PRD): Luxury Perfume SaaS Platform

## 1. Executive Summary & Vision
The **Luxury Perfume SaaS Platform** is a premium direct-to-consumer (D2C) and custom fragrance blend web application. It combines high-end boutique storefront aesthetic (warm soft sand/beige `#F3EFEA`, floating rounded white panels, deep charcoal typography, sleek pill buttons) with an interactive **Fragrance Customizer Engine** ("Your Fragrance Message") and a complete **Admin Management Dashboard**.

---

## 2. Platform Architecture & User Roles

### 2.1 Actors & Roles
1. **End User (Customer)**:
   - Browses luxury perfume catalog with category filtering & live search.
   - Creates bespoke custom perfumes via the Fragrance Blender tool (custom notes & bottle label message).
   - Manages items in Shopping Cart (adjust quantity, apply promo codes).
   - Completes multi-step Checkout & payment simulation (Credit Card, QRIS, Bank Transfer).
   - Views order status, invoice details, and order history.
2. **Admin (Store Manager / Scent Artisan)**:
   - Monitors sales metrics, revenue, and order statuses via Admin Dashboard.
   - Manages Product Catalog (Create, Edit, Delete, Stock update, Price management).
   - Manages Customer Orders (View order breakdown, update fulfillment status: *Processing*, *Blending*, *Shipped*, *Delivered*).
   - Manages Custom Scent Formulas and ingredients (Top, Heart, Base Notes registry).

---

## 3. Comprehensive Use Cases

### 3.1 Storefront & Customer Use Cases (UC-C)

#### **UC-C01: Browse & Filter Product Catalog**
- **Goal**: Allow users to explore perfumes by category (Rose, Blossom, Woody, Fresh, Amber, Citrus) or search term.
- **Input**: Category selection, search keywords.
- **Output**: Real-time filtered grid of luxury perfume cards with high-res bottle images, price, volume, and quick add-to-cart button.

#### **UC-C02: Create Bespoke Custom Fragrance ("Your Fragrance Message")**
- **Goal**: Enable customers to blend their own scent and personalize the bottle inscription.
- **Steps**:
  1. Select **Top Note** (e.g., Bergamot, Wild Lemon, Pink Pepper, Sea Salt).
  2. Select **Heart Note** (e.g., Damask Rose, Jasmine Sambac, Lavender, Orange Blossom).
  3. Select **Base Note** (e.g., Sandalwood, Bourbon Vanilla, Cedar, Ambergris).
  4. Enter custom bottle label text (e.g. *"For My Love, Sophia"* or *"Eternal Summer 2026"*).
  5. Choose bottle capacity (50ml / 100ml).
  6. Live preview updates of perfume bottle design and fragrance pyramid summary.
  7. Add custom creation to cart ($149.00 - $189.00).

#### **UC-C03: Product Detail Inspection**
- **Goal**: Display rich fragrance details in a modal overlay.
- **Output**: High-res imagery, scent notes hierarchy (Top, Heart, Base), longevity rating, customer reviews, and recommended similar fragrances.

#### **UC-C04: Cart & Promotion Management**
- **Goal**: Manage shopping bag contents.
- **Features**: Slide-out drawer, quantity incremental adjustments, item removal, instant promo validation (e.g. `LUXURY10` for 10% discount), subtotal & estimated shipping calculation.

#### **UC-C05: Multi-Step Checkout & Payment Simulation**
- **Goal**: Provide seamless, frictionless order placement.
- **Steps**:
  1. **Shipping Details**: Name, Email, Address, Shipping Method (Standard Luxury Express, Next-Day Courier).
  2. **Payment Gateway Selection**:
     - QRIS (Instant QR code display & countdown timer)
     - Credit Card (Simulated card inputs with instant authorization)
     - Virtual Account Bank Transfer (BCA, Mandiri, BNI simulated account numbers)
  3. **Order Processing**: Animated loader showing secure payment verification.
  4. **Order Receipt & Confirmation**: Display invoice number, summary, shipping tracking ID, and option to view/print digital invoice.

#### **UC-C06: Customer Order History & Tracking**
- **Goal**: View active and past orders with real-time status tracker (*Order Placed -> Fragrance Blending -> Quality Check -> Shipped -> Delivered*).

---

### 3.2 Admin Dashboard Use Cases (UC-A)

#### **UC-A01: Sales & Analytics Overview**
- **Goal**: Overview of SaaS revenue, active orders, total customers, and top-selling fragrance blends.
- **Metrics**: Total Revenue ($), Total Orders, Custom Blend Ratio vs Ready Perfumes, Stock Alerts.

#### **UC-A02: Product Catalog Inventory Management**
- **Goal**: CRUD operation on ready-made products.
- **Actions**: Add new perfume product, edit name/price/stock/category/image, toggle active status.

#### **UC-A03: Custom Scent Notes Registry**
- **Goal**: Manage available fragrance ingredients for the custom blender engine.
- **Actions**: Add/Edit Top, Heart, and Base notes with description and stock availability.

#### **UC-A04: Order Fulfillment Management**
- **Goal**: Process and update incoming customer orders.
- **Actions**: Filter orders by status (*Pending Payment*, *Processing*, *Blending*, *Shipped*, *Completed*), view custom bottle label instructions, change status with automated customer log updates.

---

## 4. Visual & UI Component System

### 4.1 Palette Tokens
```css
:root {
  --bg-sand: #F3EFEA;
  --bg-card: #FFFFFF;
  --text-dark: #111111;
  --text-muted: #7A7570;
  --border-subtle: #E8E3DC;
  --accent-black: #111111;
  --accent-cream: #FAF7F2;
  --accent-gold: #D4AF37;
  --shadow-float: 0 16px 36px rgba(0, 0, 0, 0.035), 0 4px 12px rgba(0, 0, 0, 0.02);
  --radius-xl: 28px;
  --radius-pill: 9999px;
}
```

### 4.2 Application Navigation Structure
- **Global Header**: Logo | Catalog | Scent Blender | Admin Toggle | Search Bar | Cart Icon (with badge counter)
- **Top Mode Switcher**:
  - `Customer Storefront View`
  - `Admin Control Dashboard`

---

## 5. Mock Data Model Schema

### 5.1 Product Entity
```typescript
interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'Rose' | 'Blossom' | 'Woody' | 'Fresh' | 'Amber' | 'Citrus';
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  volume: string;
}
```

### 5.2 Custom Formula Entity
```typescript
interface CustomFormula {
  id: string;
  topNote: string;
  heartNote: string;
  baseNote: string;
  labelMessage: string;
  bottleSize: '50ml' | '100ml';
  price: number;
  customName: string;
}
```

### 5.3 Order Entity
```typescript
interface Order {
  id: string;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: 'QRIS' | 'Credit Card' | 'Virtual Account';
  paymentStatus: 'Paid' | 'Pending';
  fulfillmentStatus: 'Order Placed' | 'Blending Scent' | 'Packaging' | 'Shipped' | 'Delivered';
  createdAt: string;
}
```

---

## 6. Verification & Implementation Acceptance Checklist
1. **UI Consistency**: Warm sand aesthetic with white floating card grid matching screenshot.
2. **Interactive Cart**: Real-time total calculation, quantity updates, promo code applied state.
3. **Fragrance Blender**: Functional live bottle label update and custom formulation flow.
4. **Checkout Simulation**: Interactive payment selection and smooth transition to animated payment approval & invoice display.
5. **Admin Portal**: Fully accessible via top nav toggle with operational order status modifier and catalog table.
