import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, CheckCircle, Sparkles, Filter, Plus, ArrowRight, User } from 'lucide-react';
import { Review, Product } from '../types';
import { INITIAL_REVIEWS, INITIAL_PRODUCTS } from '../data';

interface FeedbackSectionProps {
  productId?: string; // Optional: filter by a specific product
}

export default function FeedbackSection({ productId }: FeedbackSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number | 'all'>('all');
  
  // Form State
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<string>('general');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  // Load reviews on mount
  useEffect(() => {
    const localReviews = localStorage.getItem('aadab_reviews');
    if (localReviews) {
      setReviews(JSON.parse(localReviews));
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('aadab_reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert('Please fill out your name and write a review comment.');
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      customerName: name,
      rating,
      comment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      verifiedPurchase: Math.random() > 0.3, // Simulate verified purchase
      productId: selectedProduct === 'general' ? undefined : selectedProduct
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('aadab_reviews', JSON.stringify(updatedReviews));

    // Reset Form
    setName('');
    setRating(5);
    setComment('');
    setSelectedProduct('general');
    setFormSubmitted(true);
    
    setTimeout(() => {
      setFormSubmitted(false);
      setShowReviewForm(false);
    }, 2500);
  };

  // Calculations for Aggregate Rating Summary
  const filteredByProduct = productId 
    ? reviews.filter(r => r.productId === productId) 
    : reviews;

  const totalReviews = filteredByProduct.length;
  const averageRating = totalReviews > 0
    ? parseFloat((filteredByProduct.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1))
    : 5.0;

  // Star breakdown percentages
  const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
    const count = filteredByProduct.filter(r => r.rating === stars).length;
    const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return { stars, count, pct };
  });

  // Apply visual filtering
  const displayedReviews = filteredByProduct.filter(r => {
    if (ratingFilter === 'all') return true;
    return r.rating === ratingFilter;
  });

  const getProductName = (prodId?: string) => {
    if (!prodId) return 'General Brand Review';
    const prod = INITIAL_PRODUCTS.find(p => p.id === prodId);
    return prod ? prod.name : 'Aadab Premium Edit';
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 md:py-12">
      {/* Aggregate Overview Box */}
      <div className="bg-white border border-stone-200/80 rounded-2xl shadow-xs p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center mb-10">
        {/* Rating Column */}
        <div className="text-center md:border-r border-stone-200 md:pr-10 md:w-56 shrink-0">
          <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-stone-400 block mb-1">
            Average Rating
          </span>
          <div className="font-serif text-5xl md:text-6xl font-bold text-stone-900 leading-none mb-2">
            {averageRating}
          </div>
          {/* Stars */}
          <div className="flex justify-center gap-1 text-amber-500 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={18}
                className={s <= Math.round(averageRating) ? 'fill-amber-500' : 'text-stone-200'}
              />
            ))}
          </div>
          <span className="text-xs text-stone-500 font-light">
            Based on {totalReviews} reviews
          </span>
        </div>

        {/* Breakdown Column */}
        <div className="flex-1 w-full space-y-2">
          <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-stone-400 block mb-2">
            Rating Distribution
          </span>
          {ratingDistribution.map(({ stars, pct, count }) => (
            <div key={stars} className="flex items-center gap-3 text-xs">
              <button
                onClick={() => setRatingFilter(stars)}
                className="w-12 text-stone-600 hover:text-stone-900 font-medium text-left flex items-center gap-1"
              >
                {stars} Star
              </button>
              <div className="flex-1 h-2.5 bg-stone-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-stone-900 rounded-full"
                />
              </div>
              <span className="w-8 text-stone-400 text-right">{pct}%</span>
            </div>
          ))}
        </div>

        {/* Call to Action Column */}
        <div className="md:pl-6 text-center shrink-0">
          <p className="text-xs text-stone-500 max-w-[200px] mb-4 font-light">
            Loved your Aadab wear? Share your honest experience with our luxury collection.
          </p>
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="w-full sm:w-auto px-6 py-3 bg-stone-950 hover:bg-stone-800 text-white font-sans font-medium uppercase tracking-widest text-[10px] rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Plus size={14} />
            Write Feedback
          </button>
        </div>
      </div>

      {/* Review Submission Form Drawer / Drawer */}
      <AnimatePresence>
        {showReviewForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-10"
          >
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 md:p-8">
              {formSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="font-serif text-xl tracking-wider text-stone-900 mb-1">
                    Feedback Submitted!
                  </h4>
                  <p className="text-stone-500 text-xs">
                    Shukriya. Your review helps other customers make elegant choices.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <h3 className="font-serif text-lg tracking-wider text-stone-900 border-b border-stone-200 pb-2">
                    SUBMIT YOUR REVIEW
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sana Malik"
                        className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Which product did you purchase?</label>
                      <select
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        disabled={!!productId}
                        className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500"
                      >
                        <option value="general">General Brand Feedback</option>
                        {INITIAL_PRODUCTS.map(prod => (
                          <option key={prod.id} value={prod.id}>{prod.name} (Rs. {prod.price})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Select Rating</label>
                    <div className="flex gap-1.5 py-1">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <button
                          key={starIdx}
                          type="button"
                          onClick={() => setRating(starIdx)}
                          onMouseEnter={() => setHoveredStar(starIdx)}
                          onMouseLeave={() => setHoveredStar(null)}
                          className="text-stone-300 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            size={28}
                            className={(hoveredStar !== null ? starIdx <= hoveredStar : starIdx <= rating) ? 'fill-amber-500 text-amber-500' : 'text-stone-300'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Review Details</label>
                    <textarea
                      required
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Write your detailed experience about the fabric quality, stitching, and fit..."
                      className="w-full text-sm p-3 border border-stone-200 bg-white rounded-md focus:outline-hidden focus:ring-1 focus:ring-stone-500 focus:border-stone-500"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-5 py-2.5 border border-stone-200 hover:bg-stone-100 text-stone-700 rounded-full font-sans text-[10px] uppercase tracking-wider font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-full font-sans text-[10px] uppercase tracking-wider font-semibold cursor-pointer shadow-sm flex items-center gap-1.5"
                    >
                      Publish Review
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Review List Filter & Count */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-100 pb-4 mb-6">
        <h3 className="font-serif text-xl tracking-wider text-stone-900 uppercase">
          Review List ({displayedReviews.length})
        </h3>

        {/* Filter controls */}
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-stone-400" />
          <span className="text-xs text-stone-500 font-light mr-1">Filter Stars:</span>
          <div className="flex gap-1">
            <button
              onClick={() => setRatingFilter('all')}
              className={`px-3 py-1 text-xs rounded-full border transition-all cursor-pointer ${
                ratingFilter === 'all'
                  ? 'bg-stone-900 border-stone-900 text-white'
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              All
            </button>
            {[5, 4, 3, 2, 1].map(star => (
              <button
                key={star}
                onClick={() => setRatingFilter(star)}
                className={`px-3 py-1 text-xs rounded-full border transition-all flex items-center gap-1 cursor-pointer ${
                  ratingFilter === star
                    ? 'bg-stone-900 border-stone-900 text-white'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {star}★
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List items */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {displayedReviews.length > 0 ? (
            displayedReviews.map((review) => (
              <motion.div
                key={review.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white border border-stone-200/80 rounded-xl p-5 shadow-xs transition-all hover:border-stone-300"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-600 font-semibold text-sm">
                      {review.customerName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-medium text-sm text-stone-900">{review.customerName}</span>
                        {review.verifiedPurchase && (
                          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[9px] font-sans font-semibold px-2 py-0.5 rounded border border-emerald-100">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-stone-400 font-light block">{review.date}</span>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-0.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={12}
                        className={s <= review.rating ? 'fill-amber-500' : 'text-stone-200'}
                      />
                    ))}
                  </div>
                </div>

                <div className="pl-12">
                  {/* Target Product Tag */}
                  <span className="inline-block text-[9px] font-sans font-semibold tracking-wider text-stone-400 bg-stone-50 px-2 py-1 rounded-sm border border-stone-100 mb-2 uppercase">
                    {getProductName(review.productId)}
                  </span>
                  
                  <p className="text-xs text-stone-600 leading-relaxed font-light">
                    "{review.comment}"
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center p-12 bg-white border border-dashed border-stone-200 rounded-xl">
              <User size={36} className="mx-auto text-stone-300 mb-2" />
              <p className="text-stone-500 text-xs font-light">
                No reviews found matching the selected rating filter. Try selecting another rating!
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
