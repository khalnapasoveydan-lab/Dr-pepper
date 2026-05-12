import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Youtube, Share2 } from 'lucide-react';

const socialPosts = [
  { id: 1, type: 'video', views: '2.4M', author: '@pepperfan_99', color: '#711F25' },
  { id: 2, type: 'image', likes: '142k', author: '@soda_king', color: '#B31B1B' },
  { id: 3, type: 'video', views: '840k', author: '@dr_p_official', color: '#3D0C11' },
  { id: 4, type: 'image', likes: '12k', author: '@vintage_vibes', color: '#0A0A0A' },
];

export default function Community() {
  return (
    <section className="py-24 bg-drp-black border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row items-end justify-between gap-8">
        <div>
           <span className="text-drp-cherry font-space uppercase tracking-widest text-xs font-bold">Social Wall</span>
           <h2 className="text-6xl md:text-8xl mt-4">THE <span className="text-drp-cherry italic">SQUAD.</span></h2>
        </div>
        <div className="flex gap-4 mb-4">
           {[Instagram, Twitter, Youtube].map((Icon, i) => (
             <button key={i} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-drp-black transition-all">
                <Icon size={20} />
             </button>
           ))}
        </div>
      </div>

      {/* Horizontal Scroll / Grid */}
      <div className="flex gap-6 overflow-x-auto pb-12 px-6 scrollbar-hide no-scrollbar">
        {socialPosts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 w-72 md:w-80 h-[450px] rounded-3xl relative overflow-hidden group cursor-pointer"
            style={{ backgroundColor: post.color }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 z-10 p-6 flex flex-col justify-end">
               <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-white font-bold">{post.author}</span>
                    <span className="text-white/60 text-xs">{post.likes || post.views} {post.likes ? 'likes' : 'views'}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Share2 size={16} className="text-white" />
                  </div>
               </div>
            </div>
            
            {/* Visual Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:scale-110 transition-transform duration-700">
               <Instagram size={120} />
            </div>
            
            {/* Interaction Layer */}
            <div className="absolute top-6 right-6 z-20">
               <div className="bg-drp-cherry text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  Viral
               </div>
            </div>
          </motion.div>
        ))}
        {/* Placeholder for "Join the conversation" */}
        <div className="flex-shrink-0 w-72 md:w-80 h-[450px] rounded-3xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-6 p-8 text-center group hover:border-drp-cherry transition-colors">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-drp-cherry/20 transition-colors">
               <span className="text-4xl">#</span>
            </div>
            <div>
               <h3 className="text-2xl mb-2">JOIN THE SQUAD</h3>
               <p className="text-sm text-drp-cream/40">Tag us in your next break for a chance to be featured.</p>
            </div>
            <button className="text-xs font-space uppercase tracking-widest text-drp-cherry font-bold">
               Learn More
            </button>
        </div>
      </div>
      
      {/* Scroll Hint */}
      <div className="hidden md:flex justify-center mt-8">
         <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
               animate={{ x: ["-100%", "100%"] }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
               className="h-full w-20 bg-drp-cherry"
            />
         </div>
      </div>
    </section>
  );
}
