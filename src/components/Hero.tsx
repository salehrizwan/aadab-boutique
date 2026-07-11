import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data';

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <div className="relative bg-[#efece6] overflow-hidden min-h-[600px] md:min-h-[700px] flex items-center">
      
      {/* Decorative ambient subtle background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#000" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Side: Elegant Serif Text */}
        <div className="w-full md:w-1/2 text-left z-10 max-w-lg md:max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] md:text-xs font-sans font-semibold uppercase tracking-[0.3em] text-stone-500 block mb-3"
          >
            Aadab Ready-To-Wear
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-stone-900 leading-none font-bold uppercase tracking-tight mb-6"
          >
            Summer <br />
            <span className="italic font-light text-stone-800">Edit</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed mb-8 max-w-md"
          >
            Crafted in premium air-jet summer lawn, featuring fine embroidery, delicate scalloped lace finishes, and blooming prints inspired by nature. Modest, airy elegance for the modern woman.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button
              onClick={onShopClick}
              className="px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold rounded-full flex items-center gap-3 transition-transform hover:-translate-y-1 shadow-md cursor-pointer group"
            >
              Shop Now
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right Side: Portrait Image showcasing beautiful Eastern garment */}
        <div className="w-full md:w-1/2 relative flex justify-center md:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm md:max-w-md aspect-3/4 rounded-2xl overflow-hidden shadow-2xl border border-stone-200"
          >
            <img
              src={HERO_BANNER_IMAGE}
              alt="Aadab Summer Collection"
              className="w-full h-full object-cover transform scale-100 hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

      </div>
    </div>
  );
}
