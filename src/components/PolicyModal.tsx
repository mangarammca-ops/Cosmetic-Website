import React from 'react';
import { X, Shield, FileText, RefreshCw } from 'lucide-react';

interface PolicyModalProps {
  policyType: 'privacy' | 'terms' | 'return' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      icon: <Shield className="w-6 h-6 text-[#8C6D53]" />,
      text: `At GLOWÉ BEAUTY, we take your privacy with the utmost seriousness. All personal data, including your name, shipping address, and contact details, are encrypted with SSL protocols and stored securely. We never sell, rent, or lease your customer data to third-party advertisers. Your information is used solely to fulfill your luxury orders, provide personalized beauty recommendations, and enhance your shopping experience.`
    },
    terms: {
      title: 'Terms & Conditions',
      icon: <FileText className="w-6 h-6 text-[#8C6D53]" />,
      text: `Welcome to GLOWÉ BEAUTY. By accessing and purchasing from our website, you agree to abide by our terms of service. All product formulas, brand imagery, logos, and copywriting are the exclusive property of GLOWÉ BEAUTY Paris & New York. Prices and promotional offers are subject to change without prior notice. We reserve the right to limit order quantities and refuse service to anyone at our discretion.`
    },
    return: {
      title: 'Return & Refund Policy',
      icon: <RefreshCw className="w-6 h-6 text-[#8C6D53]" />,
      text: `We take immense pride in the uncompromising luxury and quality of our cosmetics and skincare. If you are not completely enchanted by your purchase, you may return any gently used or unopened item within 30 days of delivery for a full refund to your original payment method. Complimentary return shipping labels are included in every luxury order box.`
    }
  }[policyType];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#FDFBF7] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#EADBC8] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[#F2E5D8] rounded-full flex items-center justify-center">
            {content.icon}
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1A1A1A]">{content.title}</h2>
            <p className="text-xs text-gray-500">GLOWÉ BEAUTY Official Guidelines</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#555555] leading-relaxed bg-white p-5 rounded-2xl border border-[#EBE1D4]">
          <p>{content.text}</p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#EADBC8] text-center">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#333333] transition-colors"
          >
            Close Policy
          </button>
        </div>
      </div>
    </div>
  );
};
