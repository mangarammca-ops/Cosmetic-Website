import React, { useState } from 'react';
import { X, User, Mail, Lock, Sparkles, LogOut, CheckCircle2 } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [email, setEmail] = useState('sophia.laurent@vogue.com');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Sophia Laurent');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Profile updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#FDFBF7] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#EADBC8] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2 mb-6">
          <div className="w-16 h-16 bg-[#F2E5D8] text-[#8C6D53] rounded-full flex items-center justify-center mx-auto shadow-sm">
            <User className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
            {isLoggedIn ? 'GLOWÉ VIP Account' : 'Sign In to GLOWÉ'}
          </h2>
          <p className="text-xs text-gray-500">
            {isLoggedIn ? 'Manage your luxury profile & order history.' : 'Access exclusive offers and personalized beauty recommendations.'}
          </p>
        </div>

        {successMsg && (
          <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {isLoggedIn ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
              />
            </div>

            <div className="bg-[#F2E8DF] p-4 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between font-semibold">
                <span>VIP Tier:</span>
                <span className="text-[#8C6D53] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Diamond Member
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Orders Placed:</span>
                <span className="font-bold text-[#1A1A1A]">8 Orders</span>
              </div>
              <div className="flex justify-between">
                <span>Reward Points:</span>
                <span className="font-bold text-[#1A1A1A]">1,450 Points ($45 value)</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#1A1A1A] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-colors"
            >
              Save Profile Changes
            </button>

            <button
              type="button"
              onClick={() => setIsLoggedIn(false)}
              className="w-full py-2.5 bg-transparent text-gray-500 hover:text-red-600 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Email Address</label>
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full p-3 text-xs bg-white border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
              />
            </div>

            <button
              onClick={() => {
                setIsLoggedIn(true);
                setSuccessMsg('Welcome back, Sophia!');
                setTimeout(() => setSuccessMsg(''), 3000);
              }}
              className="w-full py-3.5 bg-[#1A1A1A] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-colors"
            >
              Sign In / Register
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
