import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Truck, ShieldCheck, ArrowRight, Package } from 'lucide-react';
import { cn } from '../lib/utils';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Checkout({ isOpen, onClose }: CheckoutProps) {
  // Default Infos as requested
  const [formData, setFormData] = useState({
    fullName: 'John Alderton',
    email: 'john.alderton@drpepper.com',
    address: '123 Pepper St, Suite 23',
    city: 'Waco',
    state: 'TX',
    zip: '76701',
    cardNumber: '**** **** **** 1885',
    expiry: '12/29',
    cvv: '***'
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-drp-black/60 backdrop-blur-md z-[200] cursor-none"
          />

          {/* Slide-over */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-drp-black border-l border-white/10 z-[201] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] overflow-y-auto no-scrollbar"
          >
            <div className="p-8 md:p-12">
              {/* Header */}
              <div className="flex items-center justify-between mb-12">
                <div>
                  <span className="text-drp-cherry font-space uppercase tracking-widest text-xs font-bold">Secure Checkout</span>
                  <h2 className="text-4xl mt-2">CONFIRM <span className="text-drp-cherry italic">ORDER.</span></h2>
                </div>
                <button 
                  onClick={onClose}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-drp-cherry transition-all group"
                >
                  <X size={20} className="group-hover:rotate-90 transition-transform" />
                </button>
              </div>

              {/* Order Summary */}
              <div className="glass-card p-6 mb-10">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
                  <div className="w-16 h-16 rounded-xl bg-drp-burgundy/20 flex items-center justify-center text-drp-cherry">
                    <Package size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">The Authentic Experience Box</h4>
                    <p className="text-xs text-drp-cream/40">Limited Collection Bundle</p>
                  </div>
                  <span className="font-display text-xl">$23.00</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-drp-cream/40">Subtotal</span>
                    <span>$23.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-drp-cream/40">Shipping</span>
                    <span className="text-green-500">FREE</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-3 border-t border-white/5">
                    <span>Total</span>
                    <span className="text-drp-cherry">$23.00</span>
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <div className="space-y-8">
                {/* Shipping Info */}
                <div>
                  <div className="flex items-center gap-2 mb-4 text-drp-cherry">
                    <Truck size={16} />
                    <h3 className="text-xs font-space font-bold uppercase tracking-widest">Shipping Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase tracking-widest text-white/30 ml-2">Full Name</label>
                      <input 
                        type="text" 
                        defaultValue={formData.fullName}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-drp-cherry transition-all mt-1"
                      />
                    </div>
                    <div className="md:col-span-2">
                       <label className="text-[10px] uppercase tracking-widest text-white/30 ml-2">Address</label>
                       <input 
                         type="text" 
                         defaultValue={formData.address}
                         className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-drp-cherry transition-all mt-1"
                       />
                    </div>
                    <div>
                       <label className="text-[10px] uppercase tracking-widest text-white/30 ml-2">City</label>
                       <input 
                         type="text" 
                         defaultValue={formData.city}
                         className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-drp-cherry transition-all mt-1"
                       />
                    </div>
                    <div>
                       <label className="text-[10px] uppercase tracking-widest text-white/30 ml-2">Zip Code</label>
                       <input 
                         type="text" 
                         defaultValue={formData.zip}
                         className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-drp-cherry transition-all mt-1"
                       />
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div>
                  <div className="flex items-center gap-2 mb-4 text-drp-cherry">
                    <CreditCard size={16} />
                    <h3 className="text-xs font-space font-bold uppercase tracking-widest">Payment Method</h3>
                  </div>
                  <div className="glass-card p-6 border-drp-cherry/30 bg-drp-cherry/5 relative overflow-hidden group">
                     {/* Decorative background circle */}
                     <div className="absolute top-0 right-0 w-32 h-32 bg-drp-cherry/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                     
                     <div className="relative mb-6">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 block mb-1">Card Number</label>
                        <div className="text-xl font-display tracking-widest">{formData.cardNumber}</div>
                     </div>
                     <div className="flex gap-8">
                        <div>
                           <label className="text-[10px] uppercase tracking-widest text-white/30 block mb-1">Exp Date</label>
                           <div className="text-sm font-space font-bold tracking-widest">{formData.expiry}</div>
                        </div>
                        <div>
                           <label className="text-[10px] uppercase tracking-widest text-white/30 block mb-1">CVV</label>
                           <div className="text-sm font-space font-bold tracking-widest">{formData.cvv}</div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="mt-12 space-y-6">
                <button className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-3">
                  Place Order <ArrowRight size={20} />
                </button>
                <div className="flex items-center justify-center gap-2 text-drp-cream/30 text-[10px] font-space uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-green-500" />
                  SSL Encrypted & 100% Secure Transaction
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
