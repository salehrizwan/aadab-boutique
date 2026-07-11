import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Truck, CheckCircle2, Copy, Loader2, ArrowRight } from 'lucide-react';
import { CartItem, Order, CustomerInfo } from '../types';
import Logo from './Logo';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  cartTotal: number;
  onOrderSuccess: (order: Order) => void;
  clearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  cartTotal,
  onOrderSuccess,
  clearCart
}: CheckoutModalProps) {
  const [formData, setFormData] = useState<CustomerInfo>({
    name: '',
    email: '',
    address: '',
    city: '',
    phone: '',
    password: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedOrder, setGeneratedOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);

  const shippingCost = cartTotal >= 5000 ? 0 : 250;
  const grandTotal = cartTotal + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Basic formatting helpers for card input
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = value.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(value);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2, 4)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCVCChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCardCVC(value);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form Validation (Email is optional as requested)
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.password) {
      alert('Please fill in all required details (Name, Phone, Password, Address, and City).');
      return;
    }

    if (paymentMethod === 'card') {
      if (cardNumber.length < 19 || !cardExpiry || cardCVC.length < 3) {
        alert('Please complete the Credit/Debit card details.');
        return;
      }
    }

    setIsLoading(true);

    // Simulate Payment Processing & Order Placement
    setTimeout(() => {
      const orderId = `AD-${Math.floor(10000 + Math.random() * 90000)}`;
      const newOrder: Order = {
        id: orderId,
        items: [...cartItems],
        total: grandTotal,
        customerInfo: { ...formData },
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        paymentMethod,
        paymentStatus: paymentMethod === 'card' ? 'Paid' : 'Pending',
        trackingStatus: 'Placed'
      };

      // Save to localStorage
      const existingOrders: Order[] = JSON.parse(localStorage.getItem('aadab_orders') || '[]');
      existingOrders.push(newOrder);
      localStorage.setItem('aadab_orders', JSON.stringify(existingOrders));

      setGeneratedOrder(newOrder);
      setIsLoading(false);
      setIsSuccess(true);
      onOrderSuccess(newOrder);
      clearCart();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative bg-[#fcfbfa] text-stone-900 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 p-2 text-stone-500 hover:text-stone-900 rounded-full bg-stone-100 hover:bg-stone-200 transition-colors"
            >
              <X size={18} />
            </button>

            {!isSuccess ? (
              <>
                {/* Left Side: Order Checkout Form */}
                <form onSubmit={handleSubmit} className="flex-1 p-6 md:p-8 overflow-y-auto max-h-[90vh] md:max-h-[85vh]">
                  <h2 className="font-serif text-2xl tracking-wider mb-6 text-stone-900 border-b border-stone-200 pb-3">
                    SECURE CHECKOUT
                  </h2>

                  {/* Customer Information */}
                  <div className="space-y-4 mb-6">
                    <h3 className="text-xs font-sans font-semibold uppercase tracking-widest text-stone-500 mb-2">
                      1. Delivery Information
                    </h3>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Sana Ahmed"
                        className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 transition-shadow"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Email Address <span className="text-stone-400 font-normal">(Optional)</span></label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="sana@gmail.com"
                          className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 transition-shadow"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. 03001234567"
                          className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 transition-shadow"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Password</label>
                        <input
                          type="password"
                          name="password"
                          required
                          value={formData.password || ''}
                          onChange={handleInputChange}
                          placeholder="Enter a secure password"
                          className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 transition-shadow"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">City</label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="e.g. Lahore"
                          className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 transition-shadow"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Shipping Address</label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="House No, Street, Area Name"
                        className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 transition-shadow"
                      />
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="space-y-4 mb-6">
                    <h3 className="text-xs font-sans font-semibold uppercase tracking-widest text-stone-500 mb-2">
                      2. Payment Method
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* COD */}
                      <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                        paymentMethod === 'cod' 
                          ? 'border-stone-900 bg-stone-50 ring-1 ring-stone-900' 
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                          className="sr-only"
                        />
                        <div className="p-2 rounded-lg bg-amber-50 text-amber-800">
                          <Truck size={18} />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-sm font-medium text-stone-900">Cash on Delivery (COD)</span>
                          <span className="text-xs text-stone-500">Pay cash upon delivery at your doorstep</span>
                        </div>
                      </label>

                      {/* CARD */}
                      <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                        paymentMethod === 'card' 
                          ? 'border-stone-900 bg-stone-50 ring-1 ring-stone-900' 
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                          className="sr-only"
                        />
                        <div className="p-2 rounded-lg bg-indigo-50 text-indigo-800">
                          <CreditCard size={18} />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-sm font-medium text-stone-900">Online Visa Payment</span>
                          <span className="text-xs text-stone-500">Visa / Mastercard / UnionPay Securely</span>
                        </div>
                      </label>
                    </div>

                    {/* Card Fields */}
                    {paymentMethod === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-medium text-stone-700 mb-1">Cardholder Name</label>
                          <input
                            type="text"
                            placeholder="Sana Ahmed"
                            className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-stone-700 mb-1">Card Number</label>
                          <div className="relative">
                            <input
                              type="text"
                              maxLength={19}
                              placeholder="4123 4567 8901 2345"
                              value={cardNumber}
                              onChange={handleCardNumberChange}
                              className="w-full text-sm p-3 pr-10 border border-stone-200 bg-white rounded-md font-mono"
                            />
                            <CreditCard size={18} className="absolute right-3 top-3.5 text-stone-400" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-stone-700 mb-1">Expiry Date (MM/YY)</label>
                            <input
                              type="text"
                              maxLength={5}
                              placeholder="12/28"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-stone-700 mb-1">CVC / CVV</label>
                            <input
                              type="password"
                              maxLength={3}
                              placeholder="***"
                              value={cardCVC}
                              onChange={handleCVCChange}
                              className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md font-mono"
                            />
                          </div>
                        </div>
                        <p className="text-[10px] text-stone-400 italic">
                          🔒 Secure 256-bit SSL encrypted connection. Your details are never saved on our servers.
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Submission and loading */}
                  <div className="pt-4 border-t border-stone-200 flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full sm:w-auto bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white font-sans font-medium uppercase tracking-widest text-xs py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Processing Order...
                        </>
                      ) : (
                        <>
                          Place Order (Rs. {grandTotal.toLocaleString()})
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Right Side: Order Summary */}
                <div className="w-full md:w-80 bg-stone-50 p-6 md:p-8 border-t md:border-t-0 md:border-l border-stone-200 overflow-y-auto max-h-[90vh] md:max-h-[85vh]">
                  <h3 className="font-serif text-lg tracking-wider mb-4 text-stone-900">
                    ORDER SUMMARY
                  </h3>
                  <div className="divide-y divide-stone-200 max-h-56 overflow-y-auto pr-1 mb-4">
                    {cartItems.map((item, index) => (
                      <div key={index} className="py-3 flex gap-3 text-sm">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-16 object-cover rounded bg-stone-200 border border-stone-200 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-medium text-xs text-stone-900 truncate uppercase">
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] text-stone-500">
                            Size: {item.selectedSize} | Qty: {item.quantity}
                          </p>
                          <p className="text-xs text-stone-700 font-medium mt-1">
                            Rs. {(item.product.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 text-xs text-stone-600 border-t border-stone-200 pt-4">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-medium text-stone-900">Rs. {cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping Fee</span>
                      <span className="font-medium text-stone-900">
                        {shippingCost === 0 ? 'FREE' : `Rs. ${shippingCost}`}
                      </span>
                    </div>
                    {shippingCost > 0 && (
                      <p className="text-[10px] text-amber-700 bg-amber-50 p-1.5 rounded">
                        💡 Add items worth <b>Rs. { (5000 - cartTotal).toLocaleString() }</b> more for FREE Shipping!
                      </p>
                    )}
                    <div className="flex justify-between border-t border-stone-200 pt-3 text-sm font-semibold text-stone-900">
                      <span>Grand Total</span>
                      <span>Rs. {grandTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Brand Tagline */}
                  <div className="mt-8 pt-6 border-t border-stone-200 text-center">
                    <div className="flex justify-center scale-75 mb-2">
                      <Logo size="sm" />
                    </div>
                    <p className="text-[11px] text-stone-400 italic">
                      "Thank you for choosing Aadab. We are honored to be a part of your style."
                    </p>
                  </div>
                </div>
              </>
            ) : (
              // Success Screen
              <div className="w-full p-8 md:p-12 flex flex-col items-center justify-center text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 border border-emerald-100"
                >
                  <CheckCircle2 size={36} />
                </motion.div>

                <h2 className="font-serif text-3xl tracking-widest text-stone-900 mb-2">
                  SHUKRIYA, ORDER PLACED!
                </h2>
                <p className="text-stone-600 max-w-md text-sm mb-6">
                  Thank you, <b>{formData.name}</b>. Your elegant ready-to-wear pieces are being processed with meticulous care.
                </p>

                {/* Tracking Code Box */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 max-w-md w-full mb-8">
                  <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-stone-400 block mb-1">
                    Your Unique Order Tracking ID
                  </span>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="font-mono text-xl font-bold text-stone-950 tracking-wider">
                      {generatedOrder?.id}
                    </span>
                    <button
                      onClick={() => copyToClipboard(generatedOrder?.id || '')}
                      className="p-1.5 hover:bg-stone-200 rounded text-stone-500 hover:text-stone-900 transition-colors"
                      title="Copy Tracking ID"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  {copied && (
                    <span className="text-[10px] text-emerald-600 font-medium animate-pulse block">
                      Copied to clipboard!
                    </span>
                  )}
                  <div className="border-t border-stone-200 mt-4 pt-4 text-left text-xs space-y-1.5 text-stone-600">
                    <div className="flex justify-between">
                      <span>Delivery City:</span>
                      <span className="font-medium text-stone-900">{formData.city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Amount:</span>
                      <span className="font-medium text-stone-900">Rs. {grandTotal.toLocaleString()} ({paymentMethod.toUpperCase()})</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Est. Delivery:</span>
                      <span className="font-medium text-stone-900">2-4 Working Days</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={onClose}
                    className="px-8 py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-full font-sans text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      // Trigger order tracking state in parent app
                      const customEvent = new CustomEvent('goToTracking', { detail: generatedOrder?.id });
                      window.dispatchEvent(customEvent);
                    }}
                    className="px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-full font-sans text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer shadow-sm"
                  >
                    Track Your Order
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
