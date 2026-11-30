import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, HeartHandshake } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onExploreCollection: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onExploreCollection }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#F7F1EB] via-[#F4EBE1] to-[#F2E5D8]">
      {/* Background Decorative Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#E0A899]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#E0A899]/20 border border-[#E0A899]/40 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#593830]">
              <Sparkles className="w-3.5 h-3.5 text-[#C48677]" />
              <span>New Spring Luxury Collection 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight leading-[1.15]">
              Enhance Your <br />
              <span className="italic font-normal text-[#8C6D53]">Natural Beauty</span>
            </h1>

            <p className="text-base sm:text-lg text-[#555555] max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Discover Beauty. Experience Luxury. Formulated with rare botanicals, 24K gold infusions, and weightless silky pigments crafted for the modern icon.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto px-8 py-4 bg-[#1A1A1A] text-[#FDFBF7] text-sm font-medium tracking-widest uppercase rounded-full hover:bg-[#333333] transition-all transform hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-3 group"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreCollection}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-[#1A1A1A] text-[#1A1A1A] text-sm font-medium tracking-widest uppercase rounded-full hover:bg-[#1A1A1A] hover:text-[#FDFBF7] transition-all"
              >
                Explore Collection
              </button>
            </div>

            {/* Trust Metrics */}
            <div className="pt-8 border-t border-[#E2D4C3] grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="font-serif text-2xl font-bold text-[#1A1A1A]">100%</p>
                <p className="text-xs text-[#666666] tracking-wider uppercase">Cruelty Free</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#1A1A1A]">50K+</p>
                <p className="text-xs text-[#666666] tracking-wider uppercase">Happy Clients</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#1A1A1A]">4.9★</p>
                <p className="text-xs text-[#666666] tracking-wider uppercase">Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Imagery Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
                  alt="Luxury cosmetics model"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="bg-[#E0A899] text-[#1A1A1A] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
                    Bestseller
                  </span>
                  <h3 className="font-serif text-xl font-bold mt-2">Petal Blush & Highlighter Duo</h3>
                  <p className="text-xs text-gray-200 mt-1">Sculpt and illuminate with radiant golden undertones.</p>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute -top-6 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#EADBC8] hidden sm:flex items-center gap-3 animate-bounce duration-1000">
                <div className="w-10 h-10 rounded-full bg-[#FCEBEF] flex items-center justify-center text-[#E0A899]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1A1A1A]">Vogue Beauty Award</p>
                  <p className="text-[10px] text-gray-500">Best Luxury Formula 2026</p>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#EADBC8] hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F2E5D8] flex items-center justify-center text-[#8C6D53]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1A1A1A]">Dermatologist Tested</p>
                  <p className="text-[10px] text-gray-500">Safe for sensitive skin</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Perks Footer Banner */}
      <div className="bg-[#F2E8DF] border-t border-[#E4D1BE] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#8C6D53] shadow-sm flex-shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A1A1A]">Pure & Clean Ingredients</h4>
                <p className="text-xs text-[#666666]">Paraben & sulfate-free luxury</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#8C6D53] shadow-sm flex-shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A1A1A]">100% Cruelty Free</h4>
                <p className="text-xs text-[#666666]">Never tested on animals</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#8C6D53] shadow-sm flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A1A1A]">Secure Checkout</h4>
                <p className="text-xs text-[#666666]">Encrypted & protected payments</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#8C6D53] shadow-sm flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A1A1A]">Complimentary Samples</h4>
                <p className="text-xs text-[#666666]">Two deluxe samples in every box</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
