import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Heart } from 'lucide-react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';

interface ProductGridProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  searchQuery: string;
}

const TABS = [
  'SELLERS',
  'SUMMER EDIT',
  'ON THE MENU',
  'FESTIVE\'26',
  'FARSHI BY AADAB'
];

export default function ProductGrid({
  onProductClick,
  onAddToCart,
  searchQuery
}: ProductGridProps) {
  const [activeTab, setActiveTab] = useState('SELLERS');

  // Filter based on selected sub-category and search query
  const filteredProducts = INITIAL_PRODUCTS.filter((product) => {
    // 1. Filter by Search Query
    if (searchQuery.trim() !== '') {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
             product.category.toLowerCase().includes(searchQuery.toLowerCase());
    }

    // 2. Filter by Tab
    if (activeTab === 'SELLERS') {
      return product.subCategory === 'Sellers';
    } else if (activeTab === 'SUMMER EDIT') {
      return product.subCategory === 'Summer Edit';
    } else {
      // For other design tabs, fall back to showing items in those category types or all if empty
      // Let's seed a few items or display elegant placeholders
      return product.category === 'Ready To Wear' && product.subCategory === 'Sellers';
    }
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12" id="shop-section">
      {/* Category Header */}
      <div className="text-center mb-6">
        <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-stone-400 block mb-2">
          Discover our most-popular picks
        </span>
        <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-stone-900 uppercase">
          READY TO WEAR
        </h2>
      </div>

      {/* Categories Tabs Slider (Horizontal on mobile) */}
      <div className="w-full border-b border-stone-200/60 mb-10 overflow-x-auto no-scrollbar scroll-smooth">
        <div className="flex justify-start md:justify-center gap-6 md:gap-10 pb-0.5 whitespace-nowrap px-4">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-xs font-sans font-medium uppercase tracking-[0.2em] border-b-2 transition-all cursor-pointer ${
                activeTab === tab && searchQuery === ''
                  ? 'border-stone-900 text-stone-950 font-semibold'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid listing */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col cursor-pointer"
              onClick={() => onProductClick(product)}
            >
              {/* Product Card Image Container */}
              <div className="relative overflow-hidden bg-stone-100 aspect-3/4 rounded-lg mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Sub-badge */}
                <span className="absolute left-3 top-3 bg-white text-stone-950 font-sans text-[8px] font-bold tracking-wider px-2 py-1 uppercase rounded-xs">
                  {product.category}
                </span>

                {/* Hover Quick View / Add overlay */}
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                  <div className="w-full bg-white text-stone-900 p-3 rounded-md text-center text-xs font-sans tracking-widest uppercase font-medium shadow-lg hover:bg-stone-900 hover:text-white transition-all flex items-center justify-center gap-1.5">
                    <Eye size={12} />
                    Quick View
                  </div>
                </div>
              </div>

              {/* Product Info (Matching screenshot styling) */}
              <div className="text-left flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-sm font-medium text-stone-950 tracking-wider group-hover:text-stone-600 transition-colors uppercase leading-none mb-1">
                    {product.name}
                  </h3>
                  <span className="text-[9px] font-sans font-light tracking-widest text-stone-400 uppercase block mb-2">
                    AADAB LUXURY BRAND
                  </span>
                </div>
                <div className="flex items-center justify-between mt-auto pt-1">
                  <span className="text-sm font-medium text-stone-800 font-sans">
                    Rs. {product.price.toLocaleString()}
                  </span>
                  
                  {/* Shopping bag small button */}
                  <div className="text-stone-400 hover:text-stone-900 transition-colors p-1">
                    <ShoppingBag size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-stone-200 rounded-xl bg-white max-w-xl mx-auto">
          <ShoppingBag size={36} className="mx-auto text-stone-300 mb-3" />
          <h3 className="font-serif text-lg font-medium text-stone-800 mb-1">No Collection Items Found</h3>
          <p className="text-xs text-stone-400 font-light px-6">
            We are currently stitching new ready-to-wear garments for the "{activeTab}" collection. Please check our bestseller collection or search above!
          </p>
          <button
            onClick={() => setActiveTab('SELLERS')}
            className="mt-4 px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-sans text-[10px] font-medium uppercase tracking-widest rounded-full cursor-pointer transition-colors"
          >
            Show Best Sellers
          </button>
        </div>
      )}
    </div>
  );
}
