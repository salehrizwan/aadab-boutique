import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Star, ShoppingBag, CreditCard, Shield, Info, Plus, Minus, CheckCircle, User, MessageSquare } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  onBuyNow: (product: Product, size: string, quantity: number) => void;
}

const AVAILABLE_SIZES = ['Small', 'Medium', 'Large', 'XL'];

export default function ProductDetailView({
  product,
  onBack,
  onAddToCart,
  onBuyNow
}: ProductDetailViewProps) {
  const [selectedSize, setSelectedSize] = useState<string>('Medium');
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: ''
  });
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [cartFeedback, setCartFeedback] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [product.id]);

  // Load reviews from localStorage
  useEffect(() => {
    const allReviewsStr = localStorage.getItem('aadab_reviews');
    if (allReviewsStr) {
      try {
        const allReviews: Review[] = JSON.parse(allReviewsStr);
        // Filter reviews for this product
        const productReviews = allReviews.filter(r => r.productId === product.id);
        setReviews(productReviews);
      } catch (e) {
        console.error('Error parsing reviews', e);
      }
    } else {
      // Fallback or empty
      setReviews([]);
    }
  }, [product.id]);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, quantity);
    setCartFeedback(true);
    setTimeout(() => setCartFeedback(false), 3000);
  };

  const handleBuyNow = () => {
    onBuyNow(product, selectedSize, quantity);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) {
      alert('Please fill out your name and write a comment.');
      return;
    }

    const brandNewReview: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      customerName: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      verifiedPurchase: true
    };

    // Get all reviews
    let allReviews: Review[] = [];
    const allReviewsStr = localStorage.getItem('aadab_reviews');
    if (allReviewsStr) {
      try {
        allReviews = JSON.parse(allReviewsStr);
      } catch (e) {
        console.error('Failed to parse existing reviews');
      }
    }

    const updatedAllReviews = [brandNewReview, ...allReviews];
    localStorage.setItem('aadab_reviews', JSON.stringify(updatedAllReviews));

    // Update state
    setReviews([brandNewReview, ...reviews]);
    setNewReview({ name: '', rating: 5, comment: '' });
    setReviewSuccess(true);
    setShowAddReview(false);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  return (
    <div className="w-full bg-[#fcfbfa]">
      {/* Breadcrumb banner */}
      <div className="bg-stone-50 border-b border-stone-200/50 py-4">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-widest text-stone-500 hover:text-stone-900 transition-colors cursor-pointer group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Shop
          </button>
          <div className="text-[10px] font-sans font-medium text-stone-400 uppercase tracking-wider">
            Shop / {product.category} / {product.name}
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Picture */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-3/4 rounded-2xl overflow-hidden shadow-md border border-stone-200 bg-stone-50 relative group">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <span className="absolute left-6 top-6 bg-stone-900 text-white font-sans text-[10px] font-bold tracking-widest px-4 py-2 uppercase rounded-full shadow-md">
                {product.subCategory}
              </span>
            </div>
          </div>

          {/* Right Column: Information & Actions */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-amber-800">
                Aadab Boutique Premier
              </span>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-stone-900 leading-none">
                {product.name}
              </h1>
              
              {/* Price & Rating */}
              <div className="flex items-center gap-6 pt-2 pb-4 border-b border-stone-200">
                <span className="text-2xl font-serif font-semibold text-stone-950">
                  Rs. {product.price.toLocaleString()}
                </span>
                <div className="h-5 w-[1px] bg-stone-200"></div>
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={14}
                        className={s <= Math.round(product.rating) ? 'fill-amber-500' : 'text-stone-200'}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-stone-500 font-sans mt-0.5">
                    ({reviews.length > 0 ? reviews.length : product.reviewsCount} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Description Card */}
            <div className="space-y-3">
              <h3 className="text-xs font-sans font-bold uppercase tracking-widest text-stone-400">
                Design & Silhouette
              </h3>
              <p className="text-sm font-light text-stone-600 leading-relaxed">
                {product.description}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/50">
                  <span className="text-[9px] uppercase font-semibold tracking-wider text-stone-400 block">
                    Fabric Structure
                  </span>
                  <span className="font-semibold text-stone-800 text-xs font-sans mt-0.5 block">{product.fabric}</span>
                </div>
                <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/50">
                  <span className="text-[9px] uppercase font-semibold tracking-wider text-stone-400 block">
                    Finishing Details
                  </span>
                  <span className="font-semibold text-stone-800 text-xs font-sans mt-0.5 block">Premium Embroidery & Lacing</span>
                </div>
              </div>
            </div>

            {/* Purchase Controls */}
            <div className="border-t border-b border-stone-200 py-6 space-y-6">
              
              {/* Sizes Options */}
              <div>
                <div className="flex items-center justify-between mb-3 text-xs">
                  <span className="font-bold uppercase tracking-wider text-stone-800">Select Item Size:</span>
                  <span className="text-[10px] text-stone-400 font-mono">In Stock</span>
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {AVAILABLE_SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 border text-xs font-sans font-bold rounded-xl transition-all flex items-center justify-center cursor-pointer ${
                        selectedSize === size
                          ? 'border-stone-950 bg-stone-900 text-white shadow-sm ring-1 ring-stone-950'
                          : 'border-stone-200 bg-white hover:border-stone-400 text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <div className="w-1/3">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-stone-400 block mb-2">
                    Quantity
                  </span>
                  <div className="flex items-center border border-stone-200 rounded-xl h-12 bg-white">
                    <button
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="flex-1 h-full flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-8 text-center text-xs font-bold font-sans">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="flex-1 h-full flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                {/* Subtotal preview */}
                <div className="flex-1 text-right">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-stone-400 block mb-2">
                    Total Price
                  </span>
                  <span className="text-lg font-serif font-bold text-stone-900">
                    Rs. {(product.price * quantity).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* ACTION BUTTONS: Add to Cart and Buy Now */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                {/* Add to Bag */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-14 bg-stone-100 hover:bg-stone-200/80 text-stone-900 border border-stone-300 font-sans font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <ShoppingBag size={15} />
                  Add to Bag
                </button>

                {/* Buy Now */}
                <button
                  onClick={handleBuyNow}
                  className="flex-1 h-14 bg-stone-900 hover:bg-stone-800 text-white font-sans font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer transform hover:-translate-y-0.5"
                >
                  <CreditCard size={15} />
                  Buy Now
                </button>
              </div>

              {/* Toast/Feedback */}
              <AnimatePresence>
                {cartFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-emerald-950 border border-emerald-800 text-emerald-300 p-3.5 rounded-xl text-xs flex items-center gap-2.5"
                  >
                    <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                    <span>Added {quantity}x {product.name} ({selectedSize}) to your Shopping Bag successfully!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quality & Return assurances */}
            <div className="flex items-center gap-3 text-xs text-stone-500 font-light bg-stone-50/70 p-4 rounded-xl border border-stone-200/50">
              <Shield size={16} className="text-stone-400" />
              <span>Standard 7-Day Exchange Policy. Dry clean preferred to guarantee pristine threadwork longevity.</span>
            </div>

          </div>
        </div>

        {/* CUSTOMER REVIEWS SECTION with Add Review Feature */}
        <section className="mt-20 border-t border-stone-200 pt-16">
          <div className="max-w-3xl mx-auto space-y-10">
            
            {/* Header reviews */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-6">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold uppercase tracking-wide text-stone-900">
                  Customer Reviews
                </h2>
                <p className="text-xs text-stone-400 font-light mt-1">
                  Authentic opinions and feedback from verified purchasers of {product.name}.
                </p>
              </div>
              
              {/* Write Review Button */}
              <button
                onClick={() => setShowAddReview(!showAddReview)}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-sans text-[10px] uppercase tracking-widest font-bold rounded-lg transition-colors cursor-pointer self-start"
              >
                {showAddReview ? 'Cancel Review' : 'Write a Review'}
              </button>
            </div>

            {/* Write a Review Form */}
            <AnimatePresence>
              {showAddReview && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <form onSubmit={handleReviewSubmit} className="bg-stone-50 border border-stone-200 p-6 md:p-8 rounded-2xl space-y-4">
                    <h3 className="font-serif text-base font-semibold text-stone-900">
                      Share Your Styling Experience
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sana Ahmed"
                          value={newReview.name}
                          onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                          className="w-full text-xs p-3 border border-stone-200 bg-white rounded-lg focus:outline-hidden focus:ring-1 focus:ring-stone-500"
                        />
                      </div>
                      
                      {/* Star Rating Select */}
                      <div>
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Star Rating</label>
                        <div className="flex items-center gap-1.5 h-10 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReview({ ...newReview, rating: star })}
                              className="text-amber-500 focus:outline-hidden hover:scale-110 transition-transform"
                            >
                              <Star
                                size={22}
                                className={star <= newReview.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-200'}
                              />
                            </button>
                          ))}
                          <span className="text-xs font-bold text-stone-600 ml-2 font-mono">{newReview.rating} of 5</span>
                        </div>
                      </div>
                    </div>

                    {/* Review Comment */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Your Review</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Write details about the lawn quality, embroidery density, fitting and drapes comfort..."
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        className="w-full text-xs p-3 border border-stone-200 bg-white rounded-lg focus:outline-hidden focus:ring-1 focus:ring-stone-500 font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white font-sans text-[10px] uppercase tracking-widest font-bold rounded-full transition-all cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success feedback toast */}
            <AnimatePresence>
              {reviewSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs flex items-center gap-2.5 font-sans"
                >
                  <CheckCircle size={16} className="text-emerald-600 shrink-0" />
                  <span>Shukriya! Your styling review has been published below successfully. Thank you for your support.</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reviews list */}
            <div className="space-y-4 divide-y divide-stone-100">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.id} className="pt-4 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-stone-100 rounded-full flex items-center justify-center text-[10px] font-bold text-stone-500 uppercase">
                          {review.customerName.charAt(0)}
                        </div>
                        <div>
                          <span className="font-serif font-semibold text-xs text-stone-800 block">
                            {review.customerName}
                          </span>
                          <span className="text-[9px] text-stone-400 font-sans">{review.date}</span>
                        </div>
                      </div>
                      
                      {/* Rating */}
                      <div className="flex text-amber-500 gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={11}
                            className={s <= review.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-200'}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-xs text-stone-600 font-light leading-relaxed pl-9">
                      "{review.comment}"
                    </p>
                    
                    {review.verifiedPurchase && (
                      <div className="pl-9 flex items-center gap-1 text-[9px] text-emerald-600 font-semibold uppercase tracking-wider">
                        <CheckCircle size={10} /> Verified Purchase
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-stone-50 rounded-2xl border border-dashed border-stone-200 text-stone-400 text-xs font-light">
                  <MessageSquare size={24} className="mx-auto text-stone-300 mb-2" />
                  No reviews submitted for {product.name} yet. Be the first to share your styling feedback!
                </div>
              )}
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
