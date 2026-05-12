import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section className="py-24 bg-drp-black border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-drp-cherry/5 blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="glass-card p-12 md:p-20 relative overflow-hidden">
           <div className="absolute top-10 left-10 opacity-5 rotate-12 -z-0">
              <Mail size={300} />
           </div>

           <div className="relative z-10 max-w-2xl mx-auto text-center">
              <span className="text-drp-cherry font-space uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Insider Access</span>
              <h2 className="text-5xl md:text-7xl mb-6">JOIN THE <span className="text-drp-cherry italic">VAULT.</span></h2>
              <p className="text-drp-cream/40 mb-12 text-lg leading-relaxed">
                 Get exclusive first access to mystery flavors, limited merchandise drops, and entry into national giveaways. 
              </p>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative max-w-md mx-auto group"
                  >
                     <input 
                       type="email" 
                       required
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       placeholder="yourname@email.com"
                       className="w-full bg-white/5 border border-white/20 rounded-full py-6 px-10 focus:outline-none focus:border-drp-cherry transition-all text-white font-space placeholder:text-white/20"
                     />
                     <button 
                       type="submit"
                       className="absolute right-3 top-3 bottom-3 bg-drp-cherry text-white px-8 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                     >
                        <ArrowRight size={20} />
                     </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 py-4"
                  >
                     <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-2">
                        <CheckCircle2 size={32} />
                     </div>
                     <h3 className="text-2xl font-display">WELCOME TO THE SQUAD</h3>
                     <p className="text-sm text-drp-cream/40">Check your inbox for a special welcome gift.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-20">
                 {['Exclusive Access', 'Mystery Drops', 'Rewards'].map((tag) => (
                   <span key={tag} className="text-[10px] font-space uppercase tracking-[0.3em] font-bold">
                      {tag}
                   </span>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
