import React from 'react';
import { motion } from 'motion/react';
import { Zap, Timer, Flame } from 'lucide-react';

export default function Campaign({ onBuyNow }: { onBuyNow: () => void }) {
  return (
    <section className="py-24 relative overflow-hidden bg-drp-black">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-drp-cherry/50 to-transparent" />
      
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Hype Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group cursor-pointer"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-drp-cherry to-drp-burgundy rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass-card p-8 md:p-12 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-drp-cherry opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-700">
               <Zap size={200} />
            </div>
            
            <div className="flex items-center gap-3 text-drp-cherry mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-drp-cherry opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-drp-cherry"></span>
              </span>
              <span className="text-xs font-space uppercase tracking-widest font-bold">Limited Drop Live</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl mb-6">DARKBERRY <br /> RETURNS.</h2>
            <p className="text-drp-cream/60 max-w-sm mb-8 leading-relaxed">
              The fan-favorite mystery is back. Deep berry notes meet the classic 23 flavors for a limited time only. 
            </p>
            
            <div className="flex items-center gap-8 mb-8">
              <div className="flex flex-col">
                <span className="text-3xl font-display">02</span>
                <span className="text-[10px] font-space uppercase opacity-40">Days</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display">14</span>
                <span className="text-[10px] font-space uppercase opacity-40">Hours</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display">42</span>
                <span className="text-[10px] font-space uppercase opacity-40">Mins</span>
              </div>
            </div>
            
            <button onClick={onBuyNow} className="btn-primary flex items-center gap-2">
              Secure Your Stash <Zap size={16} />
            </button>
          </div>
        </motion.div>

        {/* Content/Secondary Cards */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 flex items-center justify-between group hover:border-drp-cherry/50 transition-colors"
          >
            <div>
              <h3 className="text-2xl mb-2">PICK YOUR PEPPER GIVAWAY</h3>
              <p className="text-sm text-drp-cream/40">Win a year's supply of personalized flavors.</p>
            </div>
            <div className="text-drp-cherry group-hover:scale-110 transition-transform">
              <Flame size={32} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 flex items-center justify-between group hover:border-drp-cherry/50 transition-colors"
          >
            <div>
              <h3 className="text-2xl mb-2">COLLECTOR CAPSULES</h3>
              <p className="text-sm text-drp-cream/40">Exclusive merch drops inspired by the 1885 vault.</p>
            </div>
            <div className="text-drp-cherry group-hover:scale-110 transition-transform">
              <Timer size={32} />
            </div>
          </motion.div>

          {/* Mini community stat */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-drp-burgundy/10 rounded-2xl p-8 border border-drp-burgundy/20"
          >
            <div className="flex -space-x-4 mb-4">
               {[1,2,3,4,5].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-drp-black bg-drp-silver/20 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="user" />
                 </div>
               ))}
               <div className="w-10 h-10 rounded-full border-2 border-drp-black bg-drp-cherry flex items-center justify-center text-[10px] font-bold">
                 +23k
               </div>
            </div>
            <p className="text-sm font-space uppercase tracking-widest text-drp-silver/60">
              Fans joined the hunt today
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
