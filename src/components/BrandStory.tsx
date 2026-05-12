import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const milestones = [
  { year: '1885', title: 'The Birth', desc: 'Pharmacist Charles Alderton creates the first Dr Pepper in Waco, Texas. Predating Coca-Cola by a year.' },
  { year: '1904', title: 'World View', desc: 'Introduced to millions at the St. Louis World\'s Fair, becoming a national obsession.' },
  { year: '1970', title: 'The Blend', desc: 'The secret 23-flavor recipe is finalized and locked in a high-security vault.' },
  { year: 'Today', title: 'One of One', desc: 'Continuing to be the most unique, un-imitable soda in the global beverage market.' },
];

export default function BrandStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section id="story" ref={containerRef} className="py-32 bg-drp-black overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 mb-24 relative">
        <motion.h2 
          className="text-[12vw] opacity-5 absolute -top-20 -left-10 select-none"
          style={{ x }}
        >
          HISTORY HISTORY HISTORY
        </motion.h2>
        
        <div className="relative z-10">
          <span className="text-drp-cherry font-space uppercase tracking-[0.4em] text-xs font-bold">Our Legacy</span>
          <h2 className="text-6xl md:text-8xl mt-4 leading-none">THE SECRET <br /> OF THE <span className="text-drp-cherry italic">TWENTY-THREE.</span></h2>
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {milestones.map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="flex flex-col gap-6 group"
          >
            <div className="text-7xl font-display text-white/10 group-hover:text-drp-cherry/30 transition-colors duration-500">
              {item.year}
            </div>
            <div className="h-[2px] w-full bg-white/10 relative overflow-hidden">
              <motion.div 
                initial={{ x: "-100%" }}
                whileInView={{ x: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.2 + 0.5 }}
                className="absolute inset-0 bg-drp-cherry"
              />
            </div>
            <h3 className="text-2xl font-display uppercase tracking-wider">{item.title}</h3>
            <p className="text-drp-cream/40 text-sm leading-relaxed font-light">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Cinematic Quote */}
      <div className="mt-32 w-full px-6 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl text-center"
        >
          <p className="text-3xl md:text-5xl font-display italic text-drp-silver/20 leading-tight">
            "It’s not a cola. It’s not a root beer. It’s a category of one. The most misunderstood, yet most loved blend in beverage history."
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
             <div className="h-px w-12 bg-drp-cherry" />
             <span className="text-xs font-space uppercase tracking-[0.5em] text-drp-cherry">The Master Blender</span>
             <div className="h-px w-12 bg-drp-cherry" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
