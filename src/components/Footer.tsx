import React, { useState } from 'react';
import { ArrowRight, Instagram, Facebook, Mail, ShieldAlert } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onTabChange: (tab: 'home' | 'tracking' | 'feedback') => void;
  onShopClick: () => void;
}

export default function Footer({ onTabChange, onShopClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-[#1c1917] text-stone-100 border-t border-stone-800" id="footer-section">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-14 border-b border-stone-800">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-6 text-left">
            {/* White variant logo */}
            <Logo light size="md" align="left" />
            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
              Established with a vision to redefine ready-to-wear eastern modest fashion, Aadab combines traditional hand-craft and luxury fabrics into modern, everyday silhouettes.
            </p>
            <div className="flex items-center gap-3.5 text-stone-400">
              <a href="#instagram" className="hover:text-white transition-colors" title="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#facebook" className="hover:text-white transition-colors" title="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#email" className="hover:text-white transition-colors" title="Email Us">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Menu Links Col */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-stone-300 mb-5">
              Menu
            </h4>
            <ul className="space-y-3.5 text-xs text-stone-400 font-light">
              <li>
                <button onClick={() => { onTabChange('home'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={onShopClick} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Shop Collection
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('feedback')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Reviews & Feedback
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('tracking')} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Track Your Order
                </button>
              </li>
            </ul>
          </div>

          {/* Categories Col */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-stone-300 mb-5">
              Categories
            </h4>
            <ul className="space-y-3.5 text-xs text-stone-400 font-light">
              <li>
                <button onClick={onShopClick} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Ready To Wear
                </button>
              </li>
              <li>
                <button onClick={onShopClick} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Premium Silk Hijabs
                </button>
              </li>
              <li>
                <button onClick={onShopClick} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Summer Lawn Edits
                </button>
              </li>
              <li>
                <button onClick={onShopClick} className="hover:text-white hover:underline transition-all cursor-pointer">
                  Luxury Embroidered
                </button>
              </li>
            </ul>
          </div>

          {/* Policies Col */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-stone-300 mb-5">
              Policies
            </h4>
            <ul className="space-y-3.5 text-xs text-stone-400 font-light">
              <li><a href="#refund" className="hover:text-white hover:underline transition-all">Refund Policy</a></li>
              <li><a href="#shipping" className="hover:text-white hover:underline transition-all">Shipping Policy</a></li>
              <li><a href="#terms" className="hover:text-white hover:underline transition-all">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-white hover:underline transition-all">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter subscription Col */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-stone-300 mb-5">
              Newsletter
            </h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed mb-4">
              Sign up to receive updates on special promotions, new ready-to-wear drops, and more.
            </p>
            {subscribed ? (
              <div className="bg-emerald-950/40 border border-emerald-800 text-emerald-400 p-3 rounded-lg text-xs leading-normal">
                ✓ Shukriya. You are subscribed to our styling letters!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex border-b border-stone-600 pb-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-xs w-full text-stone-100 placeholder-stone-500 focus:outline-hidden font-sans"
                />
                <button type="submit" className="text-stone-400 hover:text-white transition-colors cursor-pointer" title="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Lower footer with checkout badges */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-stone-500">
          
          {/* Payment gateway icons */}
          <div className="flex flex-wrap items-center gap-3 select-none">
            {/* Visa */}
            <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-md font-sans text-[10px] font-bold text-stone-300">VISA</span>
            {/* Mastercard */}
            <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-md font-sans text-[10px] font-bold text-stone-300">MASTERCARD</span>
            {/* UnionPay */}
            <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-md font-sans text-[10px] font-bold text-stone-300">UNIONPAY</span>
            {/* Cash on Delivery */}
            <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-md font-sans text-[10px] font-bold text-stone-300">COD Available</span>
          </div>

          <div className="text-center md:text-right space-y-1">
            <p>Copyright © {new Date().getFullYear()} Aadab Boutique. All rights reserved.</p>
            <p className="text-[10px] text-stone-600 font-sans">
              Designed by Aadab | Realized with 🤍 for Modest Fashion
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
