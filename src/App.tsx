import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, ShieldCheck, Heart, User, Clock, CheckCircle, Package } from 'lucide-react';
import { Product, CartItem, Order } from './types';
import { INITIAL_PRODUCTS } from './data';

// Component imports
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductGrid from './components/ProductGrid';
import ProductDetailView from './components/ProductDetailView';
import CheckoutModal from './components/CheckoutModal';
import OrderTracking from './components/OrderTracking';
import FeedbackSection from './components/FeedbackSection';
import Footer from './components/Footer';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'tracking' | 'feedback' | 'product'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [trackedOrderId, setTrackedOrderId] = useState<string>('');

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('aadab_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart items', e);
      }
    }
  }, []);

  // Save cart to localStorage on update
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('aadab_cart', JSON.stringify(items));
  };

  // Add to Cart handler
  const handleAddToCart = (product: Product, size: string, quantity: number) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.product.id === product.id && item.selectedSize === size
    );

    let updatedCart = [...cartItems];

    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart.push({ product, quantity, selectedSize: size });
    }

    saveCart(updatedCart);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab('product');
  };

  const handleBuyNow = (product: Product, size: string, quantity: number) => {
    handleAddToCart(product, size, quantity);
    setIsCheckoutOpen(true);
  };

  // Quick Add (defaults to Medium size and transitions to full view)
  const handleQuickAdd = (productId: string) => {
    const prod = INITIAL_PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      setSelectedProduct(prod);
      setActiveTab('product');
    }
  };

  // Update Cart Quantity
  const handleUpdateCartQty = (productId: string, size: string, change: number) => {
    const updatedCart = cartItems
      .map((item) => {
        if (item.product.id === productId && item.selectedSize === size) {
          return { ...item, quantity: Math.max(1, item.quantity + change) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  // Remove from Cart
  const handleRemoveFromCart = (productId: string, size: string) => {
    const updatedCart = cartItems.filter(
      (item) => !(item.product.id === productId && item.selectedSize === size)
    );
    saveCart(updatedCart);
  };

  // Empty Cart after Checkout Success
  const handleClearCart = () => {
    saveCart([]);
  };

  const handleOrderSuccess = (order: Order) => {
    setTrackedOrderId(order.id);
  };

  // Calculate cart total for checkout integration
  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const handleCategorySelect = (category: 'Ready To Wear') => {
    setActiveTab('home');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#fcfbfa] text-stone-900 flex flex-col font-sans antialiased overflow-x-hidden">
      
      {/* Header component */}
      <Header
        cartItems={cartItems}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckoutOpen={() => setIsCheckoutOpen(true)}
        onTabChange={setActiveTab}
        activeMainTab={activeTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Hero Banner Component */}
              <Hero onShopClick={() => {
                const element = document.getElementById('shop-section');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }} />

              {/* Grid categories - New arrivals, best sellers, hijabs */}
              <Categories onCategorySelect={handleCategorySelect} />

              {/* Dynamic Product Grid */}
              <ProductGrid
                onProductClick={handleProductClick}
                onAddToCart={handleAddToCart}
                searchQuery={searchQuery}
              />

              {/* OUR FOUNDERS Section (Matching the 4th screenshot exactly) */}
              <section className="w-full max-w-7xl mx-auto px-4 py-16 md:py-24 border-t border-stone-200/50">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                  {/* Founders Picture Left */}
                  <div className="w-full md:w-1/2 relative">
                    <div className="aspect-4/3 overflow-hidden rounded-2xl shadow-xl border border-stone-200 bg-stone-100">
                      <img
                        src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800"
                        alt="Aadab Design Studio and Workspace"
                        className="w-full h-full object-cover transform scale-100 hover:scale-102 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Small overlay label */}
                    <div className="absolute -bottom-5 -right-5 bg-stone-900 text-white py-3.5 px-6 rounded-xl shadow-2xl border border-stone-800 hidden sm:block">
                      <span className="font-serif text-sm italic font-light block">"Stitched with Aadab."</span>
                      <span className="text-[9px] font-sans uppercase tracking-widest text-stone-400 mt-0.5 block">Aadab Design Studio</span>
                    </div>
                  </div>

                  {/* Text Right */}
                  <div className="w-full md:w-1/2 text-left space-y-6 max-w-lg md:max-w-xl">
                    <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-stone-400 block">
                      Our Vision and Story
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-stone-900 uppercase font-semibold leading-tight">
                      OUR FOUNDERS
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                      Our vision goes beyond fashion. We want to create a brand that helps women feel confident, elegant, and true to themselves. We believe modest fashion should always be comfortable, high-quality, and stylish. Every single dress in our catalog is carefully designed to celebrate every woman's unique personality with timeless style and modern elegance.
                    </p>

                    <p className="text-xs text-stone-400 italic font-sans">
                      — Aadab Design Team, Founders
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'product' && selectedProduct && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetailView
                product={selectedProduct}
                onBack={() => {
                  setActiveTab('home');
                }}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            </motion.div>
          )}

          {activeTab === 'tracking' && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <OrderTracking initialOrderId={trackedOrderId} />
            </motion.div>
          )}

          {activeTab === 'feedback' && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Customer Feedback & Reviews Section */}
              <div className="text-center max-w-xl mx-auto pt-8 md:pt-12">
                <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-stone-900 uppercase mb-3">
                  Customer Reviews
                </h2>
                <p className="text-stone-500 text-sm font-light">
                  Read authentic feedback from our valued customers across Pakistan, sharing their styling and comfort experiences with Aadab ready-to-wear.
                </p>
              </div>
              <FeedbackSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer onTabChange={setActiveTab} onShopClick={() => handleCategorySelect('Ready To Wear')} />

      {/* Checkout Integration Modal Drawer */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        cartTotal={cartSubtotal}
        onOrderSuccess={handleOrderSuccess}
        clearCart={handleClearCart}
      />

    </div>
  );
}
