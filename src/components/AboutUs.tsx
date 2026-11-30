import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award, Leaf } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div className="bg-[#FDFBF7] py-16 sm:py-24 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Top Hero Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Our Heritage & Philosophy
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] leading-tight">
              Redefining Luxury Beauty Through Science & Nature
            </h1>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              Founded in Paris and perfected in New York, GLOWÉ BEAUTY was born from a singular vision: that luxury cosmetics should never compromise on skin health, ethical responsibility, or performance.
            </p>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              Every formula is meticulously crafted using rare botanical extracts, multi-molecular hyaluronic acids, and clinically proven actives designed to nourish while elevating your natural radiance.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#EADBC8]">
              <div>
                <p className="font-serif text-3xl font-bold text-[#1A1A1A]">100%</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Vegan & Cruelty-Free</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-[#1A1A1A]">24K</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Gold Infused</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-[#1A1A1A]">30+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Global Awards</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
                alt="GLOWÉ Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-[#EBE1D4] shadow-sm space-y-4">
            <div className="w-14 h-14 bg-[#F2E5D8] rounded-2xl flex items-center justify-center text-[#8C6D53]">
              <Leaf className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Clean Botanical Ingredients</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              We ban over 1,800 questionable chemicals. Our ingredients are ethically wild-harvested and dermatologically tested for sensitive skin.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#EBE1D4] shadow-sm space-y-4">
            <div className="w-14 h-14 bg-[#F2E5D8] rounded-2xl flex items-center justify-center text-[#8C6D53]">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Uncompromising Performance</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Long-wear luxury pigments and anti-aging skincare serums that outlast the rigorous demands of professional makeup artists and editors.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#EBE1D4] shadow-sm space-y-4">
            <div className="w-14 h-14 bg-[#F2E5D8] rounded-2xl flex items-center justify-center text-[#8C6D53]">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Sustainable Luxury</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Housed in refillable heavy glass vessels and recyclable rose gold aluminum to protect both your complexion and our planet.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
