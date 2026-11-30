import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';
import { AccountModal } from './components/AccountModal';
import { PolicyModal } from './components/PolicyModal';
import { Footer } from './components/Footer';
import { AboutUs } from './components/AboutUs';
import { Contact } from './components/Contact';
import { PRODUCTS, CATEGORIES, TESTIMONIALS, Product } from './data/products';
import { Sparkles, Star, ArrowRight, ShieldCheck, Tag, Filter, Search, Award } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Wishlist state with localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('glowe_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('glowe_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('glowe_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('glowe_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState('');
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | 'return' | null>(null);

  // Shop filters
  const [selectedCategory, setSelectedCategory] = useState<string>('All Products');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(120);

  // Cart handlers
  const handleAddToCart = (product: Product, quantity = 1, selectedShade?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedShade === selectedShade
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      }
      return [...prev, { product, quantity, selectedShade }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number, selectedShade?: string) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId && item.selectedShade === selectedShade) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (productId: string, selectedShade?: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedShade === selectedShade))
    );
  };

  // Wishlist handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Filtered products calculation
  const getFilteredProducts = () => {
    let result = [...PRODUCTS];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Tab category shortcut
    if (activeTab === 'makeup') {
      result = result.filter((p) =>
        ['Lipsticks & Lip Gloss', 'Foundations & Concealers', 'Face Powders & Blush', 'Eyeshadows & Eyeliners', 'Mascara'].includes(p.category)
      );
    } else if (activeTab === 'skincare') {
      result = result.filter((p) =>
        ['Face Serums', 'Moisturizers', 'Sunscreens'].includes(p.category)
      );
    } else if (activeTab === 'shop' && selectedCategory !== 'All Products') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'new') {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1A1A1A]">
      
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {activeTab === 'home' && (
          <div className="space-y-20 pb-20">
            {/* Hero */}
            <Hero
              onShopNow={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onExploreCollection={() => { setActiveTab('shop'); window.scrollTo({ top: 500, behavior: 'smooth' }); }}
            />

            {/* Featured Best Sellers Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-10">
                <div>
                  <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Curated Icons
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] mt-2">
                    Bestselling Masterpieces
                  </h2>
                </div>
                <button
                  onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="mt-4 sm:mt-0 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#E0A899] flex items-center gap-2 group transition-colors"
                >
                  <span>View All Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.some((w) => w.id === product.id)}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            </div>

            {/* Special Discount Banner */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-[#241D1A] via-[#362A24] to-[#241D1A] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 hidden lg:block">
                  <img
                    src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800"
                    alt="Banner model"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative z-10 max-w-xl space-y-4">
                  <span className="bg-[#E0A899] text-[#1A1A1A] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Limited Time Offer
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                    Spring Radiance Sale: Enjoy 20% Off Storewide
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Transform your vanity with professional luxury formulations. Enter promo code <strong className="text-[#E0A899]">GLOW20</strong> at checkout to redeem your savings.
                  </p>
                  <div>
                    <button
                      onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="px-8 py-4 bg-[#E0A899] text-[#1A1A1A] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#F2C5B8] transition-all shadow-lg flex items-center gap-2"
                    >
                      <span>Shop The Sale</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* New Arrivals Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-10">
                <div>
                  <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Freshly Formulated
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] mt-2">
                    New Arrivals
                  </h2>
                </div>
                <button
                  onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="mt-4 sm:mt-0 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#E0A899] flex items-center gap-2 group transition-colors"
                >
                  <span>Explore New Drop</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRODUCTS.filter((p) => p.isNew).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.some((w) => w.id === product.id)}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            </div>

            {/* Customer Testimonials */}
            <div className="bg-[#F4EBE1]/50 py-20 border-y border-[#EADBC8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
                  <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    Press & Reviews
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
                    Loved by Beauty Editors & Icons
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="bg-white p-8 rounded-3xl border border-[#EBE1D4] shadow-sm flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center text-[#D4AF37] gap-1">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-sm text-gray-700 italic leading-relaxed">
                          "{t.comment}"
                        </p>
                      </div>

                      <div className="flex items-center gap-4 pt-4 border-t border-[#F2E8DF]">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-12 h-12 rounded-full object-cover shadow-sm"
                        />
                        <div>
                          <p className="font-serif font-bold text-sm text-[#1A1A1A]">{t.name}</p>
                          <p className="text-xs text-[#8C6D53] font-medium">{t.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {(activeTab === 'shop' || activeTab === 'makeup' || activeTab === 'skincare') && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EADBC8]">
              <div>
                <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  {activeTab === 'makeup' ? 'Makeup Collection' : activeTab === 'skincare' ? 'Skincare Essentials' : 'Full Catalog'}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] mt-2">
                  {activeTab === 'makeup' ? 'Professional Makeup' : activeTab === 'skincare' ? 'Clinical Skincare' : 'All Luxury Cosmetics'}
                </h1>
              </div>

              {/* Sort & Filter controls */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center bg-white border border-[#D8C5B2] rounded-xl px-3 py-2 shadow-sm">
                  <Filter className="w-4 h-4 text-[#8C6D53] mr-2" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-xs bg-transparent focus:outline-none text-[#1A1A1A] font-medium"
                  >
                    <option value="featured">Sort by: Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="new">Newest Arrivals</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Categories pills for shop view */}
            {activeTab === 'shop' && (
              <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#1A1A1A] text-white shadow-md'
                        : 'bg-white text-gray-600 border border-[#D8C5B2] hover:bg-[#F2E8DF]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 space-y-4">
                <div className="w-16 h-16 bg-[#F4EBE1] rounded-full flex items-center justify-center mx-auto text-[#8C6D53]">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">No luxury products found</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Try adjusting your search keywords or selecting a different category filter.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All Products'); setActiveTab('shop'); }}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest rounded-full"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.some((w) => w.id === product.id)}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}

          </div>
        )}

        {activeTab === 'about' && <AboutUs />}
        {activeTab === 'contact' && <Contact />}

      </main>

      {/* Footer */}
      <Footer
        onOpenPolicy={setActivePolicy}
        setActiveTab={setActiveTab}
      />

      {/* Modals */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty, shade) => handleAddToCart(p, qty, shade)}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.some((w) => w.id === quickViewProduct.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={(discount, code) => {
          setCheckoutDiscount(discount);
          setCheckoutPromoCode(code);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        discountAmount={checkoutDiscount}
        promoCode={checkoutPromoCode}
        onOrderComplete={() => {
          setCartItems([]);
        }}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />

      <PolicyModal
        policyType={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

    </div>
  );
}
