import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, User, X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import Logo from './Logo';

interface HeaderProps {
  cartItems: CartItem[];
  onUpdateCartQty: (productId: string, size: string, change: number) => void;
  onRemoveFromCart: (productId: string, size: string) => void;
  onCheckoutOpen: () => void;
  onTabChange: (tab: 'home' | 'tracking' | 'feedback') => void;
  activeMainTab: 'home' | 'tracking' | 'feedback';
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  cartItems,
  onUpdateCartQty,
  onRemoveFromCart,
  onCheckoutOpen,
  onTabChange,
  activeMainTab,
  searchQuery,
  onSearchChange
}: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  const handleLogoClick = () => {
    onTabChange('home');
    onSearchChange('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShopClick = () => {
    onTabChange('home');
    onSearchChange('');
    setTimeout(() => {
      const element = document.getElementById('shop-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleContactClick = () => {
    // Scroll to footer
    const element = document.getElementById('footer-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Upper Announcement Bar */}
      <div className="bg-stone-900 text-stone-100 text-[10px] font-sans font-medium uppercase tracking-[0.2em] py-2.5 text-center px-4">
        ✨ FREE SHIPPING ON ALL READY-TO-WEAR ORDERS OVER RS. 5,000 NATIONWIDE ✨
      </div>

      {/* Main Header Container */}
      <header className="sticky top-0 z-40 bg-[#fcfbfa]/90 backdrop-blur-md border-b border-stone-200/50">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          
          {/* Left: Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-sans font-semibold uppercase tracking-[0.2em]">
            <button
              onClick={() => { onTabChange('home'); onSearchChange(''); }}
              className={`hover:text-stone-900 transition-colors cursor-pointer ${
                activeMainTab === 'home' ? 'text-stone-950 font-bold' : 'text-stone-400'
              }`}
            >
              Home
            </button>
            <button
              onClick={handleShopClick}
              className="text-stone-400 hover:text-stone-900 transition-colors cursor-pointer"
            >
              Shop
            </button>
            <button
              onClick={() => onTabChange('feedback')}
              className={`hover:text-stone-900 transition-colors cursor-pointer ${
                activeMainTab === 'feedback' ? 'text-stone-950 font-bold' : 'text-stone-400'
              }`}
            >
              Reviews
            </button>
            <button
              onClick={() => onTabChange('tracking')}
              className={`hover:text-stone-900 transition-colors cursor-pointer ${
                activeMainTab === 'tracking' ? 'text-stone-950 font-bold' : 'text-stone-400'
              }`}
            >
              Tracking
            </button>
          </nav>

          {/* Mobile Hamburguer Placeholder Link */}
          <div className="flex lg:hidden gap-4 text-[10px] font-sans font-semibold uppercase tracking-widest text-stone-500">
            <button 
              onClick={() => onTabChange('home')}
              className={activeMainTab === 'home' ? 'text-stone-950 font-bold' : ''}
            >
              Home
            </button>
            <button 
              onClick={() => onTabChange('feedback')}
              className={activeMainTab === 'feedback' ? 'text-stone-950 font-bold' : ''}
            >
              Reviews
            </button>
            <button 
              onClick={() => onTabChange('tracking')}
              className={activeMainTab === 'tracking' ? 'text-stone-950 font-bold' : ''}
            >
              Track
            </button>
          </div>

          {/* Middle: Brand Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 cursor-pointer" onClick={handleLogoClick}>
            <Logo />
          </div>

          {/* Right: Search, Profile, Cart Bag */}
          <div className="flex items-center gap-4 md:gap-6 text-stone-600">
            {/* Profile */}
            <button className="p-1 hover:text-stone-900 transition-colors cursor-pointer hidden sm:block" title="My Account">
              <User size={16} />
            </button>

            {/* Search Input Toggle */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 140, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    placeholder="Search collection..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="mr-2 text-xs p-1.5 border border-stone-200 bg-white rounded-full pl-3 pr-2 focus:outline-hidden text-stone-800 font-sans"
                  />
                )}
              </AnimatePresence>
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-1 hover:text-stone-900 transition-colors cursor-pointer"
                title="Search Products"
              >
                {isSearchOpen ? <X size={16} /> : <Search size={16} />}
              </button>
            </div>

            {/* Cart Icon Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 text-stone-900 hover:text-stone-600 transition-colors cursor-pointer flex items-center gap-1.5"
              title="Shopping Bag"
            >
              <div className="relative">
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-stone-900 text-white text-[9px] font-sans font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center ring-2 ring-[#fcfbfa]">
                    {cartCount}
                  </span>
                )}
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* Slide-over Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/40 backdrop-blur-xs flex justify-end">
            {/* Click backdrop to close */}
            <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative bg-[#fcfbfa] w-full max-w-md h-full shadow-2xl flex flex-col justify-between"
            >
              {/* Cart Header */}
              <div className="p-6 border-b border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={18} className="text-stone-900" />
                  <h3 className="font-serif text-lg font-semibold tracking-wider uppercase text-stone-900">
                    YOUR SHOPPING BAG ({cartCount})
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 text-stone-400 hover:text-stone-900 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 divide-y divide-stone-100">
                {cartItems.length > 0 ? (
                  cartItems.map((item, index) => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="py-4 flex gap-4 text-sm">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-22 object-cover rounded bg-stone-100 border border-stone-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <h4 className="font-serif font-medium text-xs text-stone-900 truncate uppercase">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveFromCart(item.product.id, item.selectedSize)}
                            className="text-stone-400 hover:text-red-500 p-0.5 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <p className="text-[11px] text-stone-400 mb-2">Size: {item.selectedSize}</p>

                        <div className="flex items-center justify-between">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-stone-200 rounded-full h-8 bg-white scale-90 origin-left">
                            <button
                              onClick={() => onUpdateCartQty(item.product.id, item.selectedSize, -1)}
                              className="px-2 text-stone-500 hover:text-stone-900"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="w-5 text-center text-xs font-semibold font-sans">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateCartQty(item.product.id, item.selectedSize, 1)}
                              className="px-2 text-stone-500 hover:text-stone-900"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <span className="text-xs font-semibold text-stone-800">
                            Rs. {(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <ShoppingBag size={48} className="text-stone-200 mb-3" />
                    <p className="text-stone-400 text-sm font-light max-w-xs">
                      Your premium shopping bag is currently empty. Shop our new Summer Edits to add pieces!
                    </p>
                    <button
                      onClick={() => { setIsCartOpen(false); handleShopClick(); }}
                      className="mt-4 px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-sans text-[10px] font-semibold uppercase tracking-widest rounded-full cursor-pointer"
                    >
                      Shop Collection
                    </button>
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-stone-50 border-t border-stone-200 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-500">Subtotal Amount</span>
                    <span className="font-semibold text-stone-900 text-base">Rs. {cartSubtotal.toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-stone-400 leading-tight">
                    * Taxes, duties, and home shipping rates calculated dynamically during checkout. Free shipping on orders over Rs. 5,000.
                  </p>
                  
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      onCheckoutOpen();
                    }}
                    className="w-full bg-stone-900 hover:bg-stone-800 text-white font-sans font-medium uppercase tracking-widest text-xs py-4 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                  >
                    Proceed to Checkout
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
