import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  searchQuery,
  setSearchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Shop All', id: 'shop' },
    { name: 'Makeup', id: 'makeup' },
    { name: 'Skincare', id: 'skincare' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#EADBC8]">
      {/* Top Announcement Bar */}
      <div className="bg-[#1A1A1A] text-[#FDFBF7] text-xs py-2 px-4 text-center font-medium tracking-wider flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#E0A899]" />
        <span>COMPLIMENTARY SHIPPING ON ORDERS OVER $50 • USE CODE: <strong className="text-[#E0A899]">GLOW20</strong> FOR 20% OFF</span>
        <Sparkles className="w-3.5 h-3.5 text-[#E0A899]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1A1A1A] hover:text-[#E0A899] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button 
              onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-left group"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-[#1A1A1A] group-hover:opacity-80 transition-opacity">
                GLOWÉ
              </span>
              <span className="block text-[9px] tracking-[0.35em] text-[#8C6D53] uppercase font-sans font-semibold">
                Paris • New York
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-sm font-medium tracking-wider transition-colors relative py-1 ${
                  activeTab === link.id
                    ? 'text-[#1A1A1A] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#1A1A1A]'
                    : 'text-[#555555] hover:text-[#1A1A1A]'
                }`}
              >
                {link.name.toUpperCase()}
              </button>
            ))}
          </nav>

          {/* Right Icons: Search, Wishlist, Cart, Account */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            
            {/* Search Input toggle */}
            <div className="relative hidden sm:block">
              {isSearching ? (
                <div className="flex items-center bg-white border border-[#D8C5B2] rounded-full px-3 py-1.5 shadow-sm">
                  <Search className="w-4 h-4 text-[#777777] mr-2" />
                  <input
                    type="text"
                    placeholder="Search luxury products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setActiveTab('shop');
                      }
                    }}
                    autoFocus
                    className="text-xs bg-transparent focus:outline-none w-44 sm:w-56 text-[#1A1A1A]"
                  />
                  <button 
                    onClick={() => { setIsSearching(false); setSearchQuery(''); }}
                    className="text-xs text-gray-400 hover:text-black ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearching(true)}
                  className="p-2 text-[#1A1A1A] hover:text-[#E0A899] transition-colors rounded-full hover:bg-[#F2E8DF]"
                  title="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-[#1A1A1A] hover:text-[#E0A899] transition-colors rounded-full hover:bg-[#F2E8DF] relative"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#1A1A1A] text-[#FDFBF7] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button
              onClick={onOpenCart}
              className="p-2 text-[#1A1A1A] hover:text-[#E0A899] transition-colors rounded-full hover:bg-[#F2E8DF] relative"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#E0A899] text-[#1A1A1A] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account */}
            <button
              onClick={onOpenAccount}
              className="p-2 text-[#1A1A1A] hover:text-[#E0A899] transition-colors rounded-full hover:bg-[#F2E8DF] hidden sm:block"
              title="Account"
            >
              <User className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-4 pb-3 sm:hidden">
        <div className="flex items-center bg-white border border-[#D8C5B2] rounded-full px-3 py-2 shadow-sm">
          <Search className="w-4 h-4 text-[#777777] mr-2" />
          <input
            type="text"
            placeholder="Search luxury cosmetics & skincare..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setActiveTab('shop');
              }
            }}
            className="text-xs bg-transparent focus:outline-none w-full text-[#1A1A1A]"
          />
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFBF7] border-b border-[#EADBC8] px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium tracking-wider transition-colors ${
                activeTab === link.id
                  ? 'bg-[#E0A899]/20 text-[#1A1A1A] font-semibold'
                  : 'text-[#555555] hover:bg-gray-100'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-3 border-t border-gray-200 flex items-center justify-between px-3">
            <button 
              onClick={() => { onOpenAccount(); setMobileMenuOpen(false); }}
              className="flex items-center gap-2 text-sm text-[#1A1A1A] font-medium"
            >
              <User className="w-4 h-4 text-[#E0A899]" /> My Account / Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
