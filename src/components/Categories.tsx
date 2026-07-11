import React from 'react';
import { motion } from 'motion/react';
import { CAT_NEW_IMAGE, CAT_BESTSELLER_IMAGE } from '../data';

interface CategoriesProps {
  onCategorySelect: (category: 'Ready To Wear') => void;
}

export default function Categories({ onCategorySelect }: CategoriesProps) {
  const cats = [
    {
      title: 'New Arrivals',
      tag: 'Ready To Wear',
      image: CAT_NEW_IMAGE,
      desc: 'Freshly woven, contemporary cuts'
    },
    {
      title: 'Best Sellers',
      tag: 'Ready To Wear',
      image: CAT_BESTSELLER_IMAGE,
      desc: 'Our most sought-after designs'
    }
  ];

  const handleClick = (tag: string) => {
    onCategorySelect(tag as 'Ready To Wear');
    const element = document.getElementById('shop-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cats.map((cat, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative h-80 md:h-[420px] rounded-2xl overflow-hidden shadow-xs border border-stone-200 cursor-pointer group"
            onClick={() => handleClick(cat.tag)}
          >
            {/* Background Image */}
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            
            {/* Ambient Dark Gradient Bottom */}
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/70 via-stone-900/10 to-transparent transition-opacity" />

            {/* Content overlays (Matching screenshot text style) */}
            <div className="absolute bottom-6 left-6 text-left text-white z-10">
              <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-stone-200 block mb-1">
                {cat.desc}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-widest uppercase text-white leading-none">
                {cat.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
