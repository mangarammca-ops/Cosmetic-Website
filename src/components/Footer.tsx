import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle2, Instagram, Facebook, Twitter, Award } from 'lucide-react';

interface FooterProps {
  onOpenPolicy: (policy: 'privacy' | 'terms' | 'return') => void;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy, setActiveTab }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#FDFBF7] pt-16 pb-12 border-t border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Banner */}
        <div className="bg-gradient-to-r from-[#2A2421] to-[#362D28] rounded-3xl p-8 sm:p-12 mb-16 border border-[#443831] shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#E0A899]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-3">
              <span className="bg-[#E0A899]/20 text-[#E0A899] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                VIP Newsletter
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Receive 15% Off Your First Order
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-md">
                Subscribe to receive insider access to limited edition product drops, private beauty masterclasses, and seasonal sales.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 p-4 rounded-2xl flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Welcome to GLOWÉ VIP!</p>
                    <p className="text-xs text-emerald-300">Check your inbox for your 15% welcome code.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-4 py-3.5 bg-black/40 border border-[#55463E] rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#E0A899]"
                  />
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#E0A899] text-[#1A1A1A] text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-[#F2C5B8] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-serif text-3xl font-bold tracking-widest text-white">
              GLOWÉ
            </span>
            <span className="block text-[10px] tracking-[0.35em] text-[#E0A899] uppercase font-sans font-semibold">
              Paris • New York • Milan
            </span>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Crafting uncompromising luxury cosmetics and clean botanical skincare for the modern icon. Empowering natural beauty through science and sustainable elegance.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#E0A899] hover:text-[#1A1A1A] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#E0A899] hover:text-[#1A1A1A] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#pinterest" aria-label="Pinterest" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#E0A899] hover:text-[#1A1A1A] transition-colors">
                <Award className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Shop All Products
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('makeup'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Makeup Collection
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('skincare'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Skincare & Serums
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  About Our Brand
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Contact Atelier
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><span className="text-gray-300 font-medium">Concierge Hotline:</span> +1 (800) 555-GLOW</li>
              <li><span className="text-gray-300 font-medium">Email:</span> care@glowebeauty.com</li>
              <li><span className="text-gray-300 font-medium">Hours:</span> Mon-Fri: 9am - 7pm EST</li>
              <li><span className="text-gray-300 font-medium">Shipping:</span> Worldwide Express Delivery</li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white">
              Legal & Policies
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button onClick={() => onOpenPolicy('privacy')} className="hover:text-[#E0A899] transition-colors text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('terms')} className="hover:text-[#E0A899] transition-colors text-left">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('return')} className="hover:text-[#E0A899] transition-colors text-left">
                  Return & Refund Policy
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 GLOWÉ BEAUTY INC. All rights reserved.</p>
          <div className="flex space-x-6">
            <button onClick={() => onOpenPolicy('privacy')} className="hover:text-gray-300">Privacy</button>
            <button onClick={() => onOpenPolicy('terms')} className="hover:text-gray-300">Terms</button>
            <button onClick={() => onOpenPolicy('return')} className="hover:text-gray-300">Returns</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
