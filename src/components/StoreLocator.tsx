import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Store, Search, Filter } from 'lucide-react';
import { cn } from '../lib/utils';

const locations = [
  { name: 'Dr P\'s Soda Shop', address: '123 Pepper St, Waco, TX', type: 'Specialty', dist: '0.4 mi' },
  { name: 'Market Central', address: '456 Main Ave, Austin, TX', type: 'Grocery', dist: '1.2 mi' },
  { name: 'Pit Stop Express', address: '789 Highway Dr, El Paso, TX', type: 'Gas Station', dist: '4.8 mi' },
];

export default function StoreLocator() {
  return (
    <section id="locator" className="py-24 bg-drp-black border-none">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Map Section Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative aspect-square lg:aspect-auto h-[400px] lg:h-[600px] rounded-3xl overflow-hidden bg-drp-burgundy/5 border border-white/10"
          >
             {/* Abstract Map UI */}
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:30px:30px]" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                   <motion.div 
                     animate={{ scale: [1, 1.2, 1] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="w-16 h-16 bg-drp-cherry/20 rounded-full flex items-center justify-center"
                   >
                      <div className="w-8 h-8 bg-drp-cherry rounded-full flex items-center justify-center text-white">
                         <MapPin size={16} />
                      </div>
                   </motion.div>
                </div>
             </div>
             
             {/* UI Overlays */}
             <div className="absolute bottom-6 left-6 right-6 glass-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-drp-cherry/20 flex items-center justify-center text-drp-cherry">
                      <Navigation size={18} />
                   </div>
                   <div>
                      <h4 className="text-sm font-bold">Your Location</h4>
                      <p className="text-[10px] text-drp-cream/40">Austin, Texas, USA</p>
                   </div>
                </div>
                <button className="px-4 py-2 bg-white text-drp-black rounded-full text-xs font-bold uppercase tracking-widest">
                   Recenter
                </button>
             </div>
          </motion.div>

          {/* Info Section */}
          <div className="order-1 lg:order-2 flex flex-col gap-8">
            <div>
               <span className="text-drp-cherry font-space uppercase tracking-widest text-xs font-bold">Find Local Refreshment</span>
               <h2 className="text-6xl md:text-8xl mt-4 leading-none">THIRST <br /> <span className="text-drp-cherry italic">NEAR YOU.</span></h2>
            </div>
            
            <div className="relative group">
               <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-drp-cherry transition-colors" />
               <input 
                 type="text" 
                 placeholder="Enter Zip Code or City"
                 className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-16 pr-6 focus:outline-none focus:border-drp-cherry transition-all text-white font-space placeholder:text-white/20"
               />
            </div>

            <div className="flex items-center gap-4 py-2 overflow-x-auto no-scrollbar">
               {['All', 'Delivery', 'Grocery', 'Restaurant'].map((filter, i) => (
                 <button 
                    key={filter}
                    className={cn(
                      "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all whitespace-nowrap",
                      i === 0 ? "bg-white text-drp-black border-white" : "text-white/40 border-white/10 hover:border-white/30"
                    )}
                 >
                    {filter}
                 </button>
               ))}
            </div>

            <div className="flex flex-col gap-4">
               {locations.map((loc, i) => (
                 <motion.div
                   key={loc.name}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="glass-card p-6 flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer"
                 >
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-drp-burgundy/20 flex items-center justify-center text-drp-cherry group-hover:bg-drp-cherry group-hover:text-white transition-all">
                         <Store size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-lg">{loc.name}</h4>
                         <p className="text-xs text-drp-cream/40">{loc.address}</p>
                      </div>
                   </div>
                   <div className="flex flex-col items-end gap-1">
                      <span className="text-drp-cherry text-xs font-bold">{loc.dist}</span>
                      <span className="text-[8px] font-space uppercase tracking-widest text-drp-cream/20">{loc.type}</span>
                   </div>
                 </motion.div>
               ))}
            </div>

            <button className="btn-primary mt-4 py-6 w-full text-xl">
               Find Dr Pepper Near You
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
