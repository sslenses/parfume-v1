import React, { createContext, useContext, useState } from 'react';
import { initialProducts, initialOrders } from '../data/perfumeData';
import { translations } from '../data/translations';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewMode, setViewMode] = useState('customer'); // 'customer' or 'admin'
  const [orders, setOrders] = useState(initialOrders);
  const [activeOrder, setActiveOrder] = useState(null);

  const [currency, setCurrency] = useState('IDR');
  const [language, setLanguage] = useState('ID');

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

  const t = (key) => {
    return translations[language]?.[key] || translations['EN']?.[key] || key;
  };

  // Scent Concierge state
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [activeCustomFormula, setActiveCustomFormula] = useState(null);
  const [conciergeMessages, setConciergeMessages] = useState([
    {
      id: 'msg-welcome',
      sender: 'concierge',
      text: 'Welcome to Haute Parfumerie Atelier. I am your personal Scent Concierge. How may I guide your scent journey today?',
      timestamp: 'Just now'
    }
  ]);

  // Add standard product to cart
  const addToCart = (product, quantity = 1, volume = '100ml') => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.volume === volume && !item.customFormula
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        return [
          ...prevCart,
          {
            id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            product,
            quantity,
            volume,
            customFormula: null
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  // Add custom fragrance to cart
  const addCustomToCart = (customFormula) => {
    const customProduct = {
      id: `custom-prod-${Date.now()}`,
      name: customFormula.name || 'Custom Bespoke Elixir',
      brand: 'Bespoke Atelier',
      price: customFormula.price || 195.00,
      image: customFormula.image || 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
      category: 'Custom',
      description: `Custom blend with top: ${customFormula.topNote || 'N/A'}, heart: ${customFormula.heartNote || 'N/A'}, base: ${customFormula.baseNote || 'N/A'}`
    };

    const cartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      product: customProduct,
      quantity: 1,
      volume: customFormula.volume || '100ml',
      customFormula
    };

    setCart((prev) => [...prev, cartItem]);
    setIsCartOpen(true);
  };

  // Update item quantity in cart
  const updateCartQty = (cartItemId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  // Remove item from cart
  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  // Apply promo code ('LUXURY10' -> 10% off)
  const applyPromo = (code) => {
    if (!code) return false;
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'LUXURY10') {
      setPromoDiscount(0.10);
      return true;
    }
    return false;
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Place order
  const placeOrder = (customerDetails, paymentMethod = 'Credit Card') => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const discount = subtotal * promoDiscount;
    const finalTotal = Math.max(0, subtotal - discount);

    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: customerDetails,
      items: [...cart],
      paymentMethod,
      status: 'Blending Scent',
      subtotal,
      total: Number(finalTotal.toFixed(2)),
      discountApplied: promoDiscount,
      createdAt: new Date().toISOString()
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
  };

  // Update order status (Admin)
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
  };

  // Add new product (Admin)
  const addProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: newProduct.id || Date.now(),
      price: Number(newProduct.price) || 99.00,
      rating: Number(newProduct.rating) || 5.0,
      stock: Number(newProduct.stock) || 20
    };
    setProducts((prev) => [productWithId, ...prev]);
  };

  // Toggle view mode between customer & admin
  const toggleViewMode = () => {
    setViewMode((prev) => (prev === 'customer' ? 'admin' : 'customer'));
  };

  // Send message to Scent Concierge and generate AI matching response
  const sendConciergeMessage = (userText) => {
    if (!userText || !userText.trim()) return;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: userText,
      timestamp: timeString
    };

    setConciergeMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const lower = userText.toLowerCase();
      let replyText = '';
      let recommendations = null;
      let customFormula = null;

      if (['floral', 'mawar', 'rose', 'dinner'].some((k) => lower.includes(k))) {
        replyText = "For an elegant evening affair, I highly recommend our exquisite floral masterpieces: Rose Impériale and Blanche Velvet.";
        recommendations = products.filter(
          (p) => p.name.includes('Rose Impériale') || p.name.includes('Blanche Velvet')
        );
      } else if (['fresh', 'segar', 'work', 'kerja'].some((k) => lower.includes(k))) {
        replyText = "For an invigorating daily boost at work, Solar Citrus and Fresh Eucalyptus are ideal matches for clean freshness.";
        recommendations = products.filter(
          (p) => p.name.includes('Solar Citrus') || p.name.includes('Fresh Eucalyptus')
        );
      } else if (['custom', 'racik', 'romantic'].some((k) => lower.includes(k))) {
        replyText = "I have crafted a romantic bespoke elixir tailored just for you. You can preview and load this formula directly into our Custom Atelier Blender below.";
        customFormula = {
          name: 'Nuit Romantique',
          topNote: 'Pink Pepper',
          heartNote: 'Damask Rose',
          baseNote: 'Bourbon Vanilla',
          inscription: 'Nuit Romantique 2026',
          price: 189.00
        };
      } else {
        replyText = "I have curated a selection of our signature haute perfumerie scents for your journey:";
        recommendations = products.slice(0, 2);
      }

      const aiMsg = {
        id: 'ai-' + Date.now(),
        sender: 'concierge',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        ...(recommendations ? { recommendations } : {}),
        ...(customFormula ? { customFormula } : {})
      };

      setConciergeMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  const applyFormulaToBlender = (formula) => {
    setActiveCustomFormula(formula);
    setIsConciergeOpen(false);
    const element = document.getElementById('custom-blender');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        setProducts,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        cart,
        addToCart,
        addCustomToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        promoDiscount,
        applyPromo,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isDetailOpen,
        setIsDetailOpen,
        isProfileOpen,
        setIsProfileOpen,
        selectedProduct,
        setSelectedProduct,
        viewMode,
        setViewMode,
        toggleViewMode,
        orders,
        setOrders,
        updateOrderStatus,
        activeOrder,
        setActiveOrder,
        placeOrder,
        addProduct,
        isConciergeOpen,
        setIsConciergeOpen,
        conciergeMessages,
        sendConciergeMessage,
        applyFormulaToBlender,
        activeCustomFormula,
        currency,
        setCurrency,
        language,
        setLanguage,
        formatPrice,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
