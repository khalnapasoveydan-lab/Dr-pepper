/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import BrandStory from './components/BrandStory';
import Campaign from './components/Campaign';
import Community from './components/Community';
import StoreLocator from './components/StoreLocator';
import Merch from './components/Merch';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Checkout from './components/Checkout';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);

  return (
    <div className="bg-drp-black selection:bg-drp-cherry selection:text-white cursor-none">
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-drp-cherry z-[100] origin-left"
        style={{ scaleX }}
      />

      <Checkout isOpen={isCheckoutOpen} onClose={closeCheckout} />

      <Navbar onBuyNow={openCheckout} />
      
      <main>
        <Hero onBuyNow={openCheckout} />
        <ProductShowcase />
        <BrandStory />
        <Campaign onBuyNow={openCheckout} />
        <Community />
        <StoreLocator />
        <Merch onAddToCart={openCheckout} />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
