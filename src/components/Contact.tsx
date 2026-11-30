import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="bg-[#FDFBF7] py-16 sm:py-24 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="bg-[#E0A899]/20 text-[#8C6D53] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            Concierge Assistance
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A]">
            Get in Touch with Our Atelier
          </h1>
          <p className="text-sm text-gray-600">
            Whether you need shade-matching guidance or order support, our luxury concierge team is here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details & Map Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-[#EBE1D4] shadow-sm space-y-6">
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Contact Information</h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F2E5D8] flex items-center justify-center text-[#8C6D53] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1A]">Flagship Atelier</p>
                    <p className="text-gray-600">350 Fifth Avenue, 42nd Floor, New York, NY 10118</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F2E5D8] flex items-center justify-center text-[#8C6D53] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1A]">Concierge Phone</p>
                    <p className="text-gray-600">+1 (800) 555-GLOW (4569)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F2E5D8] flex items-center justify-center text-[#8C6D53] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1A]">Email Assistance</p>
                    <p className="text-gray-600">care@glowebeauty.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F2E5D8] flex items-center justify-center text-[#8C6D53] flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1A]">Operating Hours</p>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 7:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Card */}
            <div className="bg-[#1A1A1A] text-white p-6 rounded-3xl space-y-3 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between">
                <h4 className="font-serif text-lg font-bold">New York Flagship Store</h4>
                <Sparkles className="w-5 h-5 text-[#E0A899]" />
              </div>
              <p className="text-xs text-gray-300">
                Visit our experiential beauty boutique for personalized shade matching and custom facials.
              </p>
              <div className="w-full h-40 bg-[#333333] rounded-2xl overflow-hidden relative flex items-center justify-center border border-[#444]">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#E0A899_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="text-center z-10 space-y-1">
                  <MapPin className="w-8 h-8 text-[#E0A899] mx-auto animate-bounce" />
                  <p className="text-xs font-bold tracking-wider">Fifth Avenue, Manhattan</p>
                  <p className="text-[10px] text-gray-400">Interactive Map View Active</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#EBE1D4] shadow-sm space-y-6">
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Send Us a Message</h3>
              
              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-serif font-bold text-lg text-emerald-900">Message Received!</h4>
                  <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                    Thank you for reaching out. Our luxury concierge team will respond to your email within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Sophia Laurent"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full p-3.5 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="sophia@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-3.5 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Foundation Shade Consultation"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full p-3.5 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Your Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="How can our beauty concierge assist you today?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full p-3.5 text-xs bg-[#FDFBF7] border border-[#D8C5B2] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1A1A1A] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333333] transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Secure Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
