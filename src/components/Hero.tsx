import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import Scene from './Scene';

export default function Hero({ onBuyNow }: { onBuyNow: () => void }) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-drp-black">
      {/* Background Cinematic Texture */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-drp-black via-transparent to-drp-black opacity-80" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-drp-burgundy/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center z-10">
        {/* Text Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-drp-silver font-space uppercase tracking-[0.4em] text-sm">
              Authentic Since 1885
            </span>
            <h1 className="text-7xl md:text-8xl lg:text-9xl mt-2 leading-[0.8] tracking-tighter">
              ONE <br /> OF <span className="text-drp-cherry italic">ONE.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-drp-cream/60 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed"
          >
            A unique blend of 23 signature flavors. No imitation can match the smooth, bold, and perfectly balanced taste of the original.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4"
          >
            <button className="btn-primary w-full sm:w-auto">Explore Flavors</button>
            <button onClick={onBuyNow} className="btn-outline w-full sm:w-auto">Buy Now</button>
          </motion.div>
        </div>

        {/* 3D Scene */}
        <div className="relative h-[400px] lg:h-[700px] w-full">
           <Scene />
           <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1.5, delay: 0.5 }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full max-w-md max-h-md bg-drp-cherry/10 rounded-full blur-[80px]"
           />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-space uppercase tracking-[0.3em] text-drp-silver/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-drp-cherry"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
