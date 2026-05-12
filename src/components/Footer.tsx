import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Youtube, Facebook, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-drp-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          {/* Brand Column */}
          <div className="flex flex-col gap-8">
            <span className="text-4xl font-display text-white tracking-tighter">
              DR <span className="text-drp-cherry italic">PEPPER</span>
            </span>
            <p className="text-drp-cream/30 text-sm leading-relaxed max-w-xs">
              One of One. A unique identity since 1885. Built for the bold, the originals, and those who never settle for the ordinary.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Columns */}
          <div>
            <h4 className="text-xs font-space font-bold uppercase tracking-[0.3em] text-drp-cherry mb-8">Navigation</h4>
            <ul className="flex flex-col gap-4">
              {['Home', 'Flavors', 'History', 'Store Locator', 'Merchandise'].map(link => (
                <li key={link}>
                  <a href="#" className="text-drp-cream/60 hover:text-white transition-colors flex items-center gap-2 group">
                    {link} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-space font-bold uppercase tracking-[0.3em] text-drp-cherry mb-8">Legal</h4>
            <ul className="flex flex-col gap-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Accessibility', 'Supply Chain'].map(link => (
                <li key={link}>
                  <a href="#" className="text-drp-cream/60 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-space font-bold uppercase tracking-[0.3em] text-drp-cherry mb-8">Headquarters</h4>
            <p className="text-drp-cream/40 text-sm leading-relaxed">
              Dr Pepper Museum <br />
              300 S 5th St, Waco, <br />
              TX 76701, USA
            </p>
            <div className="mt-8">
               <h4 className="text-xs font-space font-bold uppercase tracking-[0.3em] text-drp-cherry mb-2">Connect</h4>
               <p className="text-drp-cream/60 text-sm underline cursor-pointer hover:text-white transition-colors">
                  contact@drpepper.com
               </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
           <span className="text-[10px] font-space uppercase tracking-[0.4em] text-drp-cream/10">
              © {currentYear} Dr Pepper/Seven Up, Inc. All rights reserved.
           </span>
           <div className="flex items-center gap-2">
             <span className="text-[10px] font-space uppercase tracking-[0.4em] text-drp-cream/10">Built with</span>
             <div className="h-4 w-4 bg-drp-cherry rounded-full animate-pulse" />
             <span className="text-[10px] font-space uppercase tracking-[0.4em] text-drp-cream/10">Premium Experience</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
