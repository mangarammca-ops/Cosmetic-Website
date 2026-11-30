import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Product } from '../data/products';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="px-6 py-5 bg-[#1A1A1A] text-[#FDFBF7] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-[#E0A899] fill-current" />
              <h2 className="font-serif text-lg font-bold tracking-wider">Your Luxury Wishlist</h2>
              <span className="bg-[#E0A899] text-[#1A1A1A] text-xs font-bold px-2 py-0.5 rounded-full">
                {wishlistItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistItems.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-[#F4EBE1] rounded-full flex items-center justify-center mx-auto text-[#8C6D53]">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">Your wishlist is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Save your favorite lipsticks, serums, and accessories by clicking the heart icon on any product.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-colors"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              wishlistItems.map((product) => (
                <div 
                  key={product.id}
                  className="flex gap-4 p-4 bg-white rounded-2xl border border-[#EBE1D4] shadow-sm relative group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl bg-[#F7F3EE] flex-shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-sm text-[#1A1A1A] line-clamp-1">
                          {product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveFromWishlist(product)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[11px] uppercase tracking-widest text-[#8C6D53] font-semibold mt-0.5">
                        {product.category}
                      </p>

                      <p className="text-xs font-bold text-[#1A1A1A] mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          onAddToCart(product);
                          onRemoveFromWishlist(product);
                        }}
                        className="w-full py-2 bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-wider rounded-xl hover:bg-[#E0A899] hover:text-[#1A1A1A] transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {wishlistItems.length > 0 && (
            <div className="p-6 bg-white border-t border-[#EADBC8]">
              <button
                onClick={onClose}
                className="w-full py-3.5 bg-[#1A1A1A] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
