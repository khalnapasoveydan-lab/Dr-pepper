import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Info } from 'lucide-react';
import { cn } from '../lib/utils';

const flavors = [
  {
    id: 'original',
    name: 'Original',
    tagline: 'The 23 Flavor Blend',
    color: '#711F25',
    secondary: '#B31B1B',
    desc: 'The iconic blend of 23 flavors that defines the Dr Pepper experience.',
  },
  {
    id: 'zero',
    name: 'Zero Sugar',
    tagline: 'Bold Taste, Zero Compromise',
    color: '#0A0A0A',
    secondary: '#333333',
    desc: 'The same unique 23-flavor blend, now with zero sugar and maximum refreshment.',
  },
  {
    id: 'cherry',
    name: 'Cherry',
    tagline: 'Extra Smooth, Extra Red',
    color: '#3D0C11',
    secondary: '#800000',
    desc: 'A splash of sweet cherry flavor added to our legendary original blend.',
  },
  {
    id: 'cream-soda',
    name: 'Cream Soda',
    tagline: 'Velvety & Unique',
    color: '#F5C469',
    secondary: '#D4AF37',
    desc: 'The smooth richness of cream soda paired with the bold spice of Dr Pepper.',
  },
];

export default function ProductShowcase() {
  const [activeFlavor, setActiveFlavor] = useState(flavors[0]);

  return (
    <section id="flavors" className="py-24 bg-drp-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-drp-cherry font-space uppercase tracking-widest text-sm font-bold">Pick Your Poison</span>
            <h2 className="text-5xl md:text-7xl mt-4">CHOOSE YOUR <br />IDENTITY.</h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-drp-cream/50 mb-4"
          >
            From the original classic to our latest bold creations, there's a Dr Pepper for every personality. Find yours below.
          </motion.p>
        </div>

        {/* Product UI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Flavor List */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {flavors.map((flavor) => (
              <button
                key={flavor.id}
                onClick={() => setActiveFlavor(flavor)}
                className={cn(
                  "group relative p-6 rounded-2xl flex items-center justify-between transition-all duration-300 border",
                  activeFlavor.id === flavor.id 
                    ? "bg-white/10 border-white/20" 
                    : "bg-transparent border-white/5 hover:bg-white/5"
                )}
              >
                <div className="flex flex-col items-start">
                  <span className={cn(
                    "text-xs font-space uppercase tracking-widest transition-colors",
                    activeFlavor.id === flavor.id ? "text-drp-cherry" : "text-drp-cream/40"
                  )}>
                    {flavor.tagline}
                  </span>
                  <span className="text-2xl font-display uppercase">{flavor.name}</span>
                </div>
                <ArrowRight 
                  className={cn(
                    "transition-all duration-300",
                    activeFlavor.id === flavor.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  )} 
                />
              </button>
            ))}
          </div>

          {/* Visualization */}
          <div className="lg:col-span-8 relative aspect-video flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlavor.id}
                initial={{ opacity: 0, scale: 0.9, rotateY: 45 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotateY: -45 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative z-10 w-full h-full flex items-center justify-center"
              >
                {/* Visual Representation of the Can */}
                <div 
                  className="w-48 h-80 rounded-[3rem] shadow-2xl relative overflow-hidden"
                  style={{ backgroundColor: activeFlavor.color }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/20" />
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <span className="text-white/20 font-display text-4xl transform -rotate-90 origin-center translate-y-16">
                      {activeFlavor.name}
                    </span>
                  </div>
                  {/* condensation drops placeholder */}
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:10px_10px]" />
                </div>

                {/* Info Overlay */}
                <motion.div 
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.3 }}
                   className="absolute bottom-10 right-0 max-w-xs glass-card p-6"
                >
                  <h3 className="text-xl mb-2 flex items-center gap-2">
                    <Info size={18} className="text-drp-cherry" />
                    Flavor Profile
                  </h3>
                  <p className="text-sm text-drp-cream/70 leading-relaxed">
                    {activeFlavor.desc}
                  </p>
                  <button className="mt-4 text-xs font-space uppercase tracking-widest text-drp-cherry hover:text-white transition-colors">
                    Detailed Stats +
                  </button>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Background Glow */}
            <div 
              className="absolute inset-0 blur-[150px] opacity-20 -z-0 transition-colors duration-1000"
              style={{ backgroundColor: activeFlavor.secondary }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
