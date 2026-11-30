import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, CreditCard, Truck, Sparkles } from 'lucide-react';
import { CartItem } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  promoCode: string;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  promoCode,
  onOrderComplete,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    firstName: 'Sophia',
    lastName: 'Laurent',
    email: 'sophia.laurent@vogue.com',
    phone: '+1 (555) 382-9100',
    address: '742 Evergreen Terrace, Suite 4B',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'United States',
    paymentMethod: 'credit-card',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '•••',
  });

  const [orderId, setOrderId] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 50 || subtotal === 0 ? 0 : 5.99;
  const finalTotal = subtotal - discountAmount + shipping;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'GLOW-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setStep('success');
    onOrderComplete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EADBC8] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        {step === 'form' && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-white/80 rounded-full text-[#1A1A1A] hover:bg-black hover:text-white transition-colors shadow-md"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {step === 'form' ? (
          <div className="p-6 sm:p-10 space-y-6">
            <div className="text-center space-y-2">
              <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Secure SSL Checkout
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                GLOWÉ BEAUTY Checkout
              </h2>
              <p className="text-xs text-gray-500">
                Complete your details below to finalize your luxury beauty order.
              </p>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Customer Contact */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-[10px]">1</span>
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-[10px]">2</span>
                  Shipping Address
                </h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Street Address (e.g. 123 Luxury Ave)"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="State"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="ZIP Code"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-[10px]">3</span>
                  Payment Method
                </h3>
                <div className="bg-white border border-[#D8C5B2] rounded-2xl p-4 space-y-4">
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" defaultChecked className="accent-[#1A1A1A]" />
                      <CreditCard className="w-4 h-4 text-[#8C6D53]" /> Credit Card
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" className="accent-[#1A1A1A]" />
                      Apple Pay / Google Pay
                    </label>
                  </div>

                  <div className="space-y-3 pt-2">
                    <input
                      type="text"
                      placeholder="Card Number (•••• •••• •••• ••••)"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="w-full p-3 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none font-mono"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                        className="p-3 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                        className="p-3 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Summary & Submit */}
              <div className="bg-[#F2E8DF] p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span>Items Total ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>Discount ({promoCode})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-medium">
                  <span>Express Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#1A1A1A] pt-2 border-t border-[#E4D1BE]">
                  <span>Total Amount</span>
                  <span className="text-base font-serif">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#1A1A1A] text-white text-sm font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-[#E0A899]" />
                <span>Pay ${finalTotal.toFixed(2)} & Place Order</span>
              </button>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Order Confirmed
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1A1A1A]">
                Thank You, {formData.firstName}!
              </h2>
              <p className="text-sm text-gray-600 max-w-sm mx-auto">
                Your luxury order has been successfully placed and is being carefully prepared in our Paris atelier.
              </p>
            </div>

            <div className="bg-[#F2E8DF] p-6 rounded-2xl max-w-md mx-auto text-left space-y-3 text-xs">
              <div className="flex justify-between border-b border-[#E4D1BE] pb-2">
                <span className="text-gray-500">Order Reference:</span>
                <span className="font-mono font-bold text-[#1A1A1A]">{orderId}</span>
              </div>
              <div className="flex justify-between border-b border-[#E4D1BE] pb-2">
                <span className="text-gray-500">Shipping Recipient:</span>
                <span className="font-semibold text-[#1A1A1A]">{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="flex justify-between border-b border-[#E4D1BE] pb-2">
                <span className="text-gray-500">Delivery Address:</span>
                <span className="font-semibold text-[#1A1A1A] text-right">{formData.address}, {formData.city}</span>
              </div>
              <div className="flex justify-between pt-1 font-bold text-sm">
                <span>Total Paid:</span>
                <span className="font-serif text-base">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={onClose}
                className="px-8 py-3.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#333333] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
