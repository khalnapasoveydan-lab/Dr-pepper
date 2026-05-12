import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, ExternalLink } from 'lucide-react';

const products = [
  { id: 1, name: 'The 1885 Hoodie', price: '$55', cat: 'Apparel', imgColor: '#711F25' },
  { id: 2, name: 'Cherry Red Snapback', price: '$28', cat: 'Accessories', imgColor: '#B31B1B' },
  { id: 3, name: 'Vintage Metal Sign', price: '$42', cat: 'Home', imgColor: '#C0C0C0' },
  { id: 4, name: '23 Flavor T-Shirt', price: '$32', cat: 'Apparel', imgColor: '#0A0A0A' },
];

export default function Merch({ onAddToCart }: { onAddToCart: () => void }) {
  return (
    <section id="merch" className="py-24 bg-drp-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div>
             <span className="text-drp-cherry font-space uppercase tracking-widest text-xs font-bold">Limited Drops</span>
             <h2 className="text-5xl md:text-7xl mt-4 uppercase">DRIP BY <br /> <span className="text-drp-cherry italic">DR PEPPER.</span></h2>
          </div>
          <button className="flex items-center gap-2 text-sm font-space uppercase tracking-widest text-drp-silver hover:text-white transition-colors pb-2 border-b border-white/20">
             Shop All Merch <ExternalLink size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
           {products.map((p, i) => (
             <motion.div
               key={p.id}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="group"
             >
               <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 bg-white/5 border border-white/10">
                  <div 
                    className="absolute inset-0 opacity-20 group-hover:scale-110 transition-transform duration-700" 
                    style={{ backgroundColor: p.imgColor }}
                  />
                  
                  {/* Floating Action Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                     <button className="w-10 h-10 rounded-full bg-drp-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-drp-cherry">
                        <Heart size={16} />
                     </button>
                     <button 
                       onClick={onAddToCart}
                       className="w-10 h-10 rounded-full bg-drp-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-drp-cherry"
                     >
                        <ShoppingCart size={16} />
                     </button>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <span className="text-white/5 font-display text-8xl rotate-[-45deg] select-none">MERCH</span>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                     <button 
                       onClick={onAddToCart}
                       className="w-full py-4 bg-white text-drp-black font-space font-bold uppercase tracking-widest text-xs rounded-xl shadow-2xl"
                     >
                        Add to Cart
                     </button>
                  </div>
               </div>

               <div className="flex items-start justify-between px-2">
                  <div>
                    <h4 className="text-xl font-display uppercase tracking-wide group-hover:text-drp-cherry transition-colors">{p.name}</h4>
                    <p className="text-[10px] font-space uppercase tracking-[0.2em] text-drp-silver/40">{p.cat}</p>
                  </div>
                  <span className="text-drp-cherry font-space font-bold">{p.price}</span>
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
