import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, Check, Sparkles } from 'lucide-react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedShade?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number, selectedShade?: string) => void;
  onRemoveItem: (productId: string, selectedShade?: string) => void;
  onProceedToCheckout: (discountAmount: number, promoCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountPercent: number } | null>(null);
  const [promoError, setPromoError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = appliedPromo ? (subtotal * appliedPromo.discountPercent) / 100 : 0;
  const shipping = subtotal >= 50 || subtotal === 0 ? 0 : 5.99;
  const finalTotal = subtotal - discountAmount + shipping;

  const freeShippingThreshold = 50;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const codeClean = promoInput.trim().toUpperCase();
    if (codeClean === 'GLOW20') {
      setAppliedPromo({ code: 'GLOW20', discountPercent: 20 });
      setPromoError('');
      setPromoInput('');
    } else if (codeClean === 'LUXURY10') {
      setAppliedPromo({ code: 'LUXURY10', discountPercent: 10 });
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code. Try GLOW20');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="px-6 py-5 bg-[#1A1A1A] text-[#FDFBF7] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-[#E0A899]" />
              <h2 className="font-serif text-lg font-bold tracking-wider">Your Shopping Bag</h2>
              <span className="bg-[#E0A899] text-[#1A1A1A] text-xs font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#F2E8DF] p-4 border-b border-[#E4D1BE]">
            {subtotal >= freeShippingThreshold ? (
              <p className="text-xs font-semibold text-emerald-800 flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Congratulations! You qualify for Free Express Shipping.
              </p>
            ) : (
              <div>
                <p className="text-xs font-medium text-[#1A1A1A] mb-1.5 flex items-center justify-between">
                  <span>Add <strong className="text-[#8C6D53]">${(freeShippingThreshold - subtotal).toFixed(2)}</strong> more for Free Shipping</span>
                  <span>{progressPercent.toFixed(0)}%</span>
                </p>
                <div className="w-full bg-white rounded-full h-2 overflow-hidden border border-[#D8C5B2]">
                  <div 
                    className="bg-gradient-to-r from-[#E0A899] to-[#D4AF37] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-[#F4EBE1] rounded-full flex items-center justify-center mx-auto text-[#8C6D53]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">Your bag is currently empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Explore our luxury collection of lipsticks, foundations, and serums to start shopping.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div 
                  key={`${item.product.id}-${item.selectedShade || 'default'}-${idx}`}
                  className="flex gap-4 p-4 bg-white rounded-2xl border border-[#EBE1D4] shadow-sm relative group"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl bg-[#F7F3EE] flex-shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-sm text-[#1A1A1A] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedShade)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.selectedShade && (
                        <p className="text-[11px] text-[#8C6D53] font-medium mt-0.5">
                          Shade: {item.selectedShade}
                        </p>
                      )}

                      <p className="text-xs font-bold text-[#1A1A1A] mt-1">
                        ${item.product.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#D8C5B2] rounded-lg bg-[#FDFBF7]">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1, item.selectedShade)}
                          className="p-1.5 text-gray-600 hover:text-black"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1, item.selectedShade)}
                          className="p-1.5 text-gray-600 hover:text-black"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#1A1A1A]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-[#EADBC8] space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Promo Code (e.g. GLOW20)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs border border-[#D8C5B2] rounded-xl bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-bold uppercase rounded-xl hover:bg-[#333333] transition-colors"
                >
                  Apply
                </button>
              </form>
              {promoError && <p className="text-[11px] text-red-600">{promoError}</p>}
              {appliedPromo && (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-2 rounded-xl text-xs text-emerald-800">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Check className="w-4 h-4 text-emerald-600" /> Code {appliedPromo.code} applied ({appliedPromo.discountPercent}% OFF)
                  </span>
                  <button onClick={() => setAppliedPromo(null)} className="text-xs underline">Remove</button>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1A1A1A]">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount ({appliedPromo?.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#1A1A1A]">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#1A1A1A] pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-lg font-serif">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onProceedToCheckout(discountAmount, appliedPromo?.code || '');
                }}
                className="w-full py-4 bg-[#1A1A1A] text-white text-sm font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-all shadow-lg flex items-center justify-center gap-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[10px] text-center text-gray-400">
                Taxes calculated at checkout • 30-day luxury guarantee
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
