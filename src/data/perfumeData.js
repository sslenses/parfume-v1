export const initialProducts = [
  {
    id: 1,
    name: "Chanel N°5 L'EAU",
    brand: "Maison de Parfum",
    category: "Fresh",
    price: 175.00,
    rating: 4.9,
    stock: 24,
    volume: "100ml",
    description: "A modern, fresh iteration of the timeless classic. Radiant citrus accords merged with soft May Rose and smooth cedarwood.",
    topNotes: ["Lemon", "Mandarin", "Orange", "Neroli"],
    heartNotes: ["May Rose", "Jasmine", "Ylang-Ylang"],
    baseNotes: ["Cedarwood", "White Musk"],
    image: "/images/chanel_n5.png"
  },
  {
    id: 2,
    name: "Blanche Velvet",
    brand: "Atelier Silk",
    category: "Blossom",
    price: 145.00,
    rating: 4.8,
    stock: 18,
    volume: "50ml",
    description: "An ethereal embrace of pure white cotton, delicate violet leaves, and creamy sandalwood notes for a soothing aura.",
    topNotes: ["White Pepper", "Aldehydes"],
    heartNotes: ["Violet", "Peony", "Neroli"],
    baseNotes: ["Sandalwood", "Musk"],
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Oud Supreme",
    brand: "Imperial Scents",
    category: "Woody",
    price: 245.00,
    rating: 5.0,
    stock: 12,
    volume: "100ml",
    description: "A mysterious and regal blend of rare Cambodian agarwood, saffron spice, and smoky amber resin.",
    topNotes: ["Saffron", "Cardamom", "Incense"],
    heartNotes: ["Cambodian Oud", "Rose Petals"],
    baseNotes: ["Amber", "Leather", "Patchouli"],
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Rose Impériale",
    brand: "Royal Botanics",
    category: "Rose",
    price: 195.00,
    rating: 4.9,
    stock: 30,
    volume: "100ml",
    description: "Hand-picked Grasse roses combined with sparkling bergamot and warm Tahitian vanilla for an intoxicating sillage.",
    topNotes: ["Bergamot", "Pink Pepper"],
    heartNotes: ["Grasse Rose", "Damask Rose"],
    baseNotes: ["Vanilla Absolute", "Ambrette"],
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Solar Citrus",
    brand: "Soliel Parfums",
    category: "Citrus",
    price: 120.00,
    rating: 4.8,
    stock: 45,
    volume: "50ml",
    description: "Crisp Italian bergamot infused with sun-kissed grapefruit and warm amber, capturing golden hour in a bottle.",
    topNotes: ["Grapefruit", "Calabrian Bergamot"],
    heartNotes: ["Orange Blossom", "Petitgrain"],
    baseNotes: ["Golden Amber", "Vetiver"],
    image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Amber Wild",
    brand: "Nuit Noire",
    category: "Amber",
    price: 210.00,
    rating: 4.9,
    stock: 15,
    volume: "100ml",
    description: "Dark, sensual amber infused with exotic clove, labdanum, and warm tonka bean notes for rich warmth.",
    topNotes: ["Nutmeg", "Clove Buds"],
    heartNotes: ["Golden Amber", "Labdanum"],
    baseNotes: ["Tonka Bean", "Madagascar Vanilla"],
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Floral Blossom",
    brand: "Atelier Silk",
    category: "Blossom",
    price: 135.00,
    rating: 4.8,
    stock: 35,
    volume: "50ml",
    description: "A sprawling bouquet of star jasmine, sweet gardenia, and fresh honeysuckle grounded by subtle cashmere wood.",
    topNotes: ["Honeysuckle", "Dewy Greens"],
    heartNotes: ["Star Jasmine", "Gardenia"],
    baseNotes: ["Cashmere Wood", "White Musk"],
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Fresh Eucalyptus",
    brand: "Verdant Alchemy",
    category: "Fresh",
    price: 150.00,
    rating: 4.9,
    stock: 28,
    volume: "100ml",
    description: "Invigorating blue eucalyptus leaves combined with crushed mint leaves, tea tree notes, and crisp cedar wood.",
    topNotes: ["Crushed Mint", "Blue Eucalyptus"],
    heartNotes: ["Green Tea", "Cardamom"],
    baseNotes: ["Cedarwood", "Oakmoss"],
    image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80"
  }
];

export const scentNotesCatalog = {
  topNotes: [
    { id: 't1', name: 'Bergamot', icon: '🍋', description: 'Bright, citrusy zest with floral warmth' },
    { id: 't2', name: 'Pink Pepper', icon: '🌶️', description: 'Spicy, electric berries' },
    { id: 't3', name: 'Wild Pear', icon: '🍐', description: 'Crisp, sweet orchard freshness' },
    { id: 't4', name: 'Sea Salt & Mint', icon: '🌿', description: 'Cool marine breeze' },
    { id: 't5', name: 'Sicilian Lemon', icon: '🍋', description: 'Vibrant sun-kissed citrus' }
  ],
  heartNotes: [
    { id: 'h1', name: 'Damask Rose', icon: '🌹', description: 'Velvety floral petal sweetness' },
    { id: 'h2', name: 'French Jasmine', icon: '🌸', description: 'Intense nocturnal white floral' },
    { id: 'h3', name: 'Midnight Violet', icon: '💜', description: 'Powdery, subtle elegance' },
    { id: 'h4', name: 'Lavender Provence', icon: '🪻', description: 'Aromatic herbaceous accord' },
    { id: 'h5', name: 'Iris Absolute', icon: '✨', description: 'Earthy luxury iris bloom' }
  ],
  baseNotes: [
    { id: 'b1', name: 'Royal Oud Wood', icon: '🪵', description: 'Smoky, resinous dark timber' },
    { id: 'b2', name: 'White Amber', icon: '💎', description: 'Warm glowing golden balsam' },
    { id: 'b3', name: 'Tahitian Vanilla', icon: '🍦', description: 'Creamy, rich dessert spice' },
    { id: 'b4', name: 'Cedarwood Atlas', icon: '🌲', description: 'Dry crisp forest wood' },
    { id: 'b5', name: 'Clean Musk', icon: '☁️', description: 'Sensual second-skin radiance' }
  ]
};

export const initialOrders = [
  {
    id: 'ORD-8921',
    customer: {
      name: 'Eleanor Vance',
      email: 'eleanor.vance@luxury.co',
      address: '740 Park Ave, New York, NY 10021'
    },
    items: [
      {
        id: 'cart-sample-1',
        product: { name: "Chanel N°5 L'EAU", price: 175.00, brand: "Maison de Parfum" },
        quantity: 1,
        volume: '100ml'
      },
      {
        id: 'cart-sample-2',
        product: { name: "Custom Bespoke Elixir", price: 210.00, brand: "Custom Atelier" },
        quantity: 1,
        volume: '100ml',
        customFormula: {
          name: 'Eleanor Night Bloom',
          topNote: 'Pink Pepper',
          heartNote: 'Damask Rose',
          baseNote: 'Royal Oud Wood',
          bottleDesign: 'Gold Leaf Monogram'
        }
      }
    ],
    status: 'Blending Scent',
    total: 385.00,
    discountApplied: 0,
    createdAt: '2026-07-12T14:32:00.000Z'
  },
  {
    id: 'ORD-7740',
    customer: {
      name: 'Julian Thorne',
      email: 'j.thorne@atelier.com',
      address: '12 Rue du Faubourg Saint-Honoré, Paris'
    },
    items: [
      {
        id: 'cart-sample-3',
        product: { name: "Oud Supreme", price: 245.00, brand: "Imperial Scents" },
        quantity: 2,
        volume: '100ml'
      }
    ],
    status: 'Shipped',
    total: 441.00,
    discountApplied: 0.10,
    createdAt: '2026-07-10T09:15:00.000Z'
  }
];
