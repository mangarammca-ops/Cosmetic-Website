export interface Product {
  id: string;
  name: string;
  category: 
    | 'Lipsticks & Lip Gloss'
    | 'Foundations & Concealers'
    | 'Face Powders & Blush'
    | 'Eyeshadows & Eyeliners'
    | 'Mascara'
    | 'Face Serums'
    | 'Moisturizers'
    | 'Sunscreens'
    | 'Beauty Accessories';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage?: string;
  description: string;
  ingredients: string[];
  skinType: string;
  shades?: { name: string; hex: string }[];
  isBestSeller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  discountBadge?: string;
}

export const CATEGORIES = [
  'All Products',
  'Lipsticks & Lip Gloss',
  'Foundations & Concealers',
  'Face Powders & Blush',
  'Eyeshadows & Eyeliners',
  'Mascara',
  'Face Serums',
  'Moisturizers',
  'Sunscreens',
  'Beauty Accessories',
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'glow-101',
    name: 'Luminous Velvet Matte Lipstick',
    category: 'Lipsticks & Lip Gloss',
    price: 38.00,
    originalPrice: 46.00,
    rating: 4.9,
    reviewsCount: 328,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800',
    secondaryImage: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&q=80&w=800',
    description: 'An ultra-creamy, weightless matte lipstick infused with hyaluronic acid and rosehip oil for 12-hour comfortable wear without feathering.',
    ingredients: ['Hyaluronic Acid', 'Rosehip Seed Oil', 'Vitamin E', 'Squalane'],
    skinType: 'All Skin Types',
    shades: [
      { name: 'Parisian Rose', hex: '#D9777F' },
      { name: 'Nude Cashmere', hex: '#C89D84' },
      { name: 'Velvet Ruby', hex: '#8B1E24' },
      { name: 'Toasted Mauve', hex: '#A66B72' }
    ],
    isBestSeller: true,
    isFeatured: true,
    discountBadge: '15% OFF'
  },
  {
    id: 'glow-102',
    name: 'Radiant Silk Liquid Foundation',
    category: 'Foundations & Concealers',
    price: 54.00,
    rating: 4.8,
    reviewsCount: 512,
    image: 'https://images.unsplash.com/photo-1631729371454-94ffc6104c96?auto=format&fit=crop&q=80&w=800',
    description: 'A buildable, medium-to-full coverage liquid foundation with a second-skin luminous finish that blurs imperfections instantly.',
    ingredients: ['Niacinamide', 'Peptides', 'Glycerin', 'SPF 20 Mineral Filter'],
    skinType: 'Normal, Dry, Combination',
    shades: [
      { name: 'Fair Alabaster', hex: '#F3E5D8' },
      { name: 'Warm Vanilla', hex: '#E6C9B3' },
      { name: 'Golden Honey', hex: '#C89F82' },
      { name: 'Rich Amber', hex: '#9E6C4E' }
    ],
    isBestSeller: true,
    isFeatured: true
  },
  {
    id: 'glow-103',
    name: '24K Gold Rejuvenating Face Serum',
    category: 'Face Serums',
    price: 88.00,
    originalPrice: 105.00,
    rating: 5.0,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    description: 'A luxurious anti-aging elixir infused with 24-karat gold flakes and botanical collagen to restore youthful elasticity and deep hydration.',
    ingredients: ['24K Gold Colloidal', 'Marine Collagen', 'Botanical Peptides', 'Aloe Vera Leaf Juice'],
    skinType: 'Mature, Dry, Dull Skin',
    isNew: true,
    isFeatured: true,
    discountBadge: 'SPECIAL'
  },
  {
    id: 'glow-104',
    name: 'Celestial Shimmer Eyeshadow Palette',
    category: 'Eyeshadows & Eyeliners',
    price: 62.00,
    rating: 4.9,
    reviewsCount: 240,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800',
    description: '12 highly pigmented velvety mattes and multidimensional rose gold foils designed for effortless blending and hypnotic eye looks.',
    ingredients: ['Mica', 'Jojoba Esters', 'Silica', 'Vitamin C Derivative'],
    skinType: 'All Skin Types',
    isBestSeller: true
  },
  {
    id: 'glow-105',
    name: 'Hydro-Drench Gel Moisturizer',
    category: 'Moisturizers',
    price: 48.00,
    rating: 4.7,
    reviewsCount: 309,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
    description: 'An oil-free whipped water cream that drenches skin in 72-hour continuous hydration while strengthening the moisture barrier.',
    ingredients: ['Multi-Molecular Hyaluronic Acid', 'Ceramide NP', 'Centella Asiatica', 'Green Tea Extract'],
    skinType: 'Oily, Combination, Sensitive',
    isNew: true
  },
  {
    id: 'glow-106',
    name: 'Rose Quartz Sculpting Facial Roller',
    category: 'Beauty Accessories',
    price: 32.00,
    rating: 4.8,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    description: 'Handcrafted genuine rose quartz dual-sided tool to boost microcirculation, de-puff under-eyes, and enhance serum absorption.',
    ingredients: ['100% Natural Rose Quartz Stone', 'Reinforced Zinc Alloy Handle'],
    skinType: 'All Skin Types'
  },
  {
    id: 'glow-107',
    name: 'Ultra-Lift Lengthening Mascara',
    category: 'Mascara',
    price: 29.00,
    rating: 4.6,
    reviewsCount: 412,
    image: 'https://images.unsplash.com/photo-1631729371358-1f37e1957c5e?auto=format&fit=crop&q=80&w=800',
    description: 'Clump-free, smudge-proof formula with a curved silicone brush that lifts, curls, and stretches lashes to dramatic new heights.',
    ingredients: ['Panthenol (Pro-Vitamin B5)', 'Carnauba Wax', 'Acrylates Copolymer'],
    skinType: 'All Eye Sensitivities',
    isBestSeller: true
  },
  {
    id: 'glow-108',
    name: 'Solar Shield SPF 50+ Invisible Sunscreen',
    category: 'Sunscreens',
    price: 42.00,
    rating: 4.9,
    reviewsCount: 298,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800',
    description: 'A featherlight, broad-spectrum SPF 50+ fluid that leaves zero white cast, serving as the ultimate velvety makeup primer.',
    ingredients: ['Zinc Oxide (Nano-free)', 'Niacinamide', 'Vitamin E', 'Raspberry Seed Oil'],
    skinType: 'All Skin Types',
    isNew: true
  },
  {
    id: 'glow-109',
    name: 'Petal Blush & Highlighting Duo',
    category: 'Face Powders & Blush',
    price: 40.00,
    rating: 4.8,
    reviewsCount: 188,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    description: 'Silky baked powder blush paired with a champagne highlighter for a lit-from-within flush of healthy vitality.',
    ingredients: ['Squalane', 'Boron Nitride', 'Synthetic Fluorphlogopite'],
    skinType: 'All Skin Types'
  },
  {
    id: 'glow-110',
    name: 'Pro Luxury 8-Piece Makeup Brush Set',
    category: 'Beauty Accessories',
    price: 85.00,
    originalPrice: 110.00,
    rating: 5.0,
    reviewsCount: 134,
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-soft cruelty-free vegan taklon bristles with weighted rose gold brass ferrules for flawless professional application.',
    ingredients: ['Vegan Taklon Bristles', 'Recycled Aluminum Ferrule', 'FSC Certified Birch Wood Handle'],
    skinType: 'All Skin Types',
    isFeatured: true,
    discountBadge: '22% OFF'
  },
  {
    id: 'glow-111',
    name: 'Night Repair Botanical Elixir Oil',
    category: 'Face Serums',
    price: 72.00,
    rating: 4.9,
    reviewsCount: 215,
    image: 'https://images.unsplash.com/photo-1608248597359-f53835614ebc?auto=format&fit=crop&q=80&w=800',
    description: 'A restorative overnight treatment oil packed with botanical antioxidants and bakuchiol to smooth texture while you sleep.',
    ingredients: ['Bakuchiol (Natural Retinol Alternative)', 'Jojoba Oil', 'Evening Primrose Oil', 'Blue Tansy Extract'],
    skinType: 'Dry, Combination, Mature',
    isBestSeller: true
  },
  {
    id: 'glow-112',
    name: 'Precision Waterproof Liquid Eyeliner',
    category: 'Eyeshadows & Eyeliners',
    price: 26.00,
    rating: 4.7,
    reviewsCount: 340,
    image: 'https://images.unsplash.com/photo-1583241793774-4b953d611802?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-fine felt tip pen delivers high-intensity jet-black pigment that glides on smoothly and stays put for 24 hours.',
    ingredients: ['Carbon Black Free Pigment', 'Styrene/Acrylates Copolymer', 'Butylene Glycol'],
    skinType: 'All Eye Types'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sophia Laurent',
    role: 'Vogue Beauty Editor',
    comment: 'GLOWÉ BEAUTY has completely transformed my daily routine. The Luminous Foundation feels like second skin and photographs like an absolute dream.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Verified Luxury Client',
    comment: 'The packaging is pure art on my vanity, and the 24K Gold Serum leaves my skin glowing all day long. Unmatched elegance!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 3,
    name: 'Chloe Davenport',
    role: 'Makeup Artist',
    comment: 'As a professional MUA, I demand longevity and pigment. GLOWÉ Velvet Matte Lipsticks outlast every luxury brand in my kit.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200'
  }
];
