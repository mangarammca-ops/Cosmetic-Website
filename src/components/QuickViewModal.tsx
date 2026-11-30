import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Check, ShieldCheck, Sparkles, Minus, Plus } from 'lucide-react';
import { Product } from '../data/products';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedShade?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(
    product.shades && product.shades.length > 0 ? product.shades[0].name : undefined
  );
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients'>('details');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedShade);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#FDFBF7] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EADBC8] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/80 rounded-full text-[#1A1A1A] hover:bg-black hover:text-white transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left: Image gallery */}
          <div className="relative bg-[#F4EBE1] p-8 flex items-center justify-center">
            {product.discountBadge && (
              <span className="absolute top-6 left-6 bg-[#1A1A1A] text-[#FDFBF7] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.discountBadge}
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="max-h-96 w-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Right: Info & Actions */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#8C6D53] font-bold">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                  <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                  <span className="text-xs font-bold">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] mt-2">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 mt-3">
                <span className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 mt-6 gap-6">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 text-xs font-bold tracking-wider uppercase transition-colors relative ${
                    activeTab === 'details'
                      ? 'text-[#1A1A1A] border-b-2 border-[#1A1A1A]'
                      : 'text-gray-400 hover:text-black'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 text-xs font-bold tracking-wider uppercase transition-colors relative ${
                    activeTab === 'ingredients'
                      ? 'text-[#1A1A1A] border-b-2 border-[#1A1A1A]'
                      : 'text-gray-400 hover:text-black'
                  }`}
                >
                  Key Ingredients
                </button>
              </div>

              {activeTab === 'details' ? (
                <div className="mt-4 space-y-4">
                  <p className="text-sm text-[#555555] leading-relaxed">
                    {product.description}
                  </p>
                  <div className="bg-[#F4EBE1]/60 p-3.5 rounded-xl space-y-1 text-xs">
                    <p className="font-semibold text-[#1A1A1A] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#8C6D53]" /> Skin Suitability:
                    </p>
                    <p className="text-gray-600 pl-5">{product.skinType}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <p className="text-xs text-gray-500">Formulated with pure, ethically sourced botanicals:</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {product.ingredients.map((ing, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#1A1A1A] bg-white p-2 rounded-lg border border-[#EBE1D4]">
                        <Sparkles className="w-3.5 h-3.5 text-[#E0A899]" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Shades selector if available */}
              {product.shades && product.shades.length > 0 && (
                <div className="mt-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2">
                    Select Shade: <span className="font-normal text-[#8C6D53]">{selectedShade}</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {product.shades.map((shade) => (
                      <button
                        key={shade.name}
                        onClick={() => setSelectedShade(shade.name)}
                        className={`w-8 h-8 rounded-full transition-all relative ${
                          selectedShade === shade.name ? 'ring-2 ring-offset-2 ring-[#1A1A1A]' : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: shade.hex }}
                        title={shade.name}
                      >
                        {selectedShade === shade.name && (
                          <Check className="w-4 h-4 text-white mx-auto drop-shadow" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 pt-6 border-t border-[#EBE1D4] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center border border-[#D8C5B2] rounded-full bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 text-gray-600 hover:text-black"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 text-gray-600 hover:text-black"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3 rounded-full border transition-all ${
                    isWishlisted ? 'bg-[#E0A899] text-white border-[#E0A899]' : 'border-gray-300 text-gray-700 hover:border-black'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`w-full py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-3 ${
                  added ? 'bg-green-700 text-white' : 'bg-[#1A1A1A] text-white hover:bg-[#333333]'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{added ? 'Added to Bag Successfully!' : `Add to Bag • $${(product.price * quantity).toFixed(2)}`}</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
