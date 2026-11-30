import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onQuickView,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden border border-[#EBE1D4] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top badges & Wishlist button */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div>
          {product.discountBadge && (
            <span className="bg-[#1A1A1A] text-[#FDFBF7] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md pointer-events-auto">
              {product.discountBadge}
            </span>
          )}
          {product.isNew && !product.discountBadge && (
            <span className="bg-[#E0A899] text-[#1A1A1A] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md pointer-events-auto">
              New
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`p-2 rounded-full backdrop-blur-md shadow-md transition-all pointer-events-auto ${
            isWishlisted
              ? 'bg-[#E0A899] text-white'
              : 'bg-white/80 text-[#1A1A1A] hover:bg-white hover:text-[#E0A899]'
          }`}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Product Image container */}
      <div 
        className="relative aspect-square overflow-hidden bg-[#F7F3EE] cursor-pointer"
        onClick={() => onQuickView(product)}
      >
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />

        {/* Quick View overlay button */}
        <div className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full bg-white/90 backdrop-blur-md text-[#1A1A1A] py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase shadow-lg hover:bg-[#1A1A1A] hover:text-white transition-colors flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" /> Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-[#8C6D53] font-semibold mb-1">
            {product.category}
          </p>
          <h3 
            onClick={() => onQuickView(product)}
            className="font-serif font-bold text-base text-[#1A1A1A] hover:text-[#8C6D53] cursor-pointer line-clamp-1 transition-colors"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-[#D4AF37]">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-semibold text-[#1A1A1A]">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="mt-4 pt-4 border-t border-[#F2E8DF] flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif font-bold text-lg text-[#1A1A1A]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
              addedAnimation
                ? 'bg-green-700 text-white'
                : 'bg-[#1A1A1A] text-[#FDFBF7] hover:bg-[#E0A899] hover:text-[#1A1A1A]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{addedAnimation ? 'Added!' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
