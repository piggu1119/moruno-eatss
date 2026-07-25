import React, { useState } from 'react';
import { Star, ThumbsUp, CheckCircle2, MessageSquarePlus, User, Send, Filter, Sparkles } from 'lucide-react';
import { ShopReview } from '../types';
import { INITIAL_REVIEWS, SHOP_INFO } from '../data/moruyaData';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<ShopReview[]>(INITIAL_REVIEWS);
  const [filterRating, setFilterRating] = useState<number | null>(null);
  
  // Write Review State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newOrderedItem, setNewOrderedItem] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const handleLikeReview = (reviewId: string) => {
    setReviewsList((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, likeCount: r.likeCount + 1 } : r))
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const newRev: ShopReview = {
      id: `rev-${Date.now()}`,
      author: newAuthor.trim(),
      rating: newRating,
      date: 'Just now',
      comment: newComment.trim(),
      orderedItems: newOrderedItem ? [newOrderedItem.trim()] : ['Gourmet Meal'],
      verifiedOrder: true,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`,
      likeCount: 1,
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewAuthor('');
    setNewComment('');
    setNewOrderedItem('');
    setIsFormOpen(false);
    setSubmittedMessage('Thank you! Your verified review has been posted.');
    setTimeout(() => setSubmittedMessage(''), 4000);
  };

  const filteredReviews = filterRating
    ? reviewsList.filter((r) => Math.floor(r.rating) === filterRating)
    : reviewsList;

  return (
    <section className="py-12 bg-stone-950 text-stone-100 min-h-[60vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <span className="text-amber-500 font-semibold text-xs uppercase tracking-widest flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-500" /> Community Reviews & Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
              Customer Ratings & Reviews
            </h2>
            <p className="text-stone-400 text-sm mt-1">
              Read verified reviews from Moruya locals and visitors.
            </p>
          </div>

          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow transition-colors active:scale-95"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {submittedMessage && (
          <div className="bg-emerald-950/80 border border-emerald-800 text-emerald-300 p-4 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{submittedMessage}</span>
          </div>
        )}

        {/* Rating Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Big Rating Summary */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center text-center space-y-3">
            <div className="text-5xl font-black font-serif text-amber-400">
              {SHOP_INFO.rating.toFixed(1)}
            </div>

            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            <p className="text-xs text-stone-400">
              Based on <strong className="text-stone-200">{reviewsList.length + 244} verified orders</strong>
            </p>
          </div>

          {/* Detailed Breakdown */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-stone-200 border-b border-stone-800 pb-2">
              Performance Scores
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
              <div>
                <div className="flex justify-between text-stone-300 font-semibold mb-1">
                  <span>Food Taste & Freshness</span>
                  <span className="text-amber-400">4.9 / 5.0</span>
                </div>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[98%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-stone-300 font-semibold mb-1">
                  <span>Delivery Speed</span>
                  <span className="text-amber-400">4.8 / 5.0</span>
                </div>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[96%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-stone-300 font-semibold mb-1">
                  <span>Packaging & Heat Retention</span>
                  <span className="text-amber-400">4.9 / 5.0</span>
                </div>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[98%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-stone-300 font-semibold mb-1">
                  <span>Customer Service</span>
                  <span className="text-amber-400">5.0 / 5.0</span>
                </div>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[100%]" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Write Review Form */}
        {isFormOpen && (
          <form
            onSubmit={handleAddReview}
            className="bg-stone-900 border border-amber-500/50 rounded-2xl p-6 shadow-2xl space-y-4 animate-fade-in"
          >
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquarePlus className="w-5 h-5 text-amber-400" /> Share Your Moruya Eats Experience
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g. Liam Walker (Moruya)"
                  className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Item Ordered (Optional)</label>
                <input
                  type="text"
                  value={newOrderedItem}
                  onChange={(e) => setNewOrderedItem(e.target.value)}
                  placeholder="e.g. Moruya River Catch Fish & Chips"
                  className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">Star Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="p-1 text-amber-400 hover:scale-125 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-stone-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">Your Review Comment</label>
              <textarea
                required
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Tell us what you loved about the food, delivery, or service..."
                className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="text-stone-400 hover:text-stone-200 text-xs px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Verified Review</span>
              </button>
            </div>
          </form>
        )}

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-stone-400 font-medium">Filter Star Rating:</span>
          <button
            onClick={() => setFilterRating(null)}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              filterRating === null
                ? 'bg-amber-500 text-stone-950 font-bold border-amber-500'
                : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-700'
            }`}
          >
            All Ratings
          </button>
          {[5, 4].map((rating) => (
            <button
              key={rating}
              onClick={() => setFilterRating(filterRating === rating ? null : rating)}
              className={`text-xs px-3 py-1 rounded-full border flex items-center gap-1 transition-colors ${
                filterRating === rating
                  ? 'bg-amber-500 text-stone-950 font-bold border-amber-500'
                  : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-700'
              }`}
            >
              <span>{rating} Stars</span>
              <Star className="w-3 h-3 fill-current" />
            </button>
          ))}
        </div>

        {/* Reviews Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-lg space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border border-stone-700"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-stone-100 flex items-center gap-1.5">
                        <span>{rev.author}</span>
                        {rev.verifiedOrder && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded font-semibold border border-emerald-800/40">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified Order
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-stone-500">{rev.date}</p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= Math.round(rev.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-stone-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>

                {rev.orderedItems && rev.orderedItems.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {rev.orderedItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-stone-950 text-stone-400 px-2 py-0.5 rounded border border-stone-800"
                      >
                        Ordered: {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Like / Helpful button */}
              <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-500">
                <span>Helpful review?</span>
                <button
                  onClick={() => handleLikeReview(rev.id)}
                  className="flex items-center gap-1.5 hover:text-amber-400 transition-colors bg-stone-950 px-2.5 py-1 rounded-lg border border-stone-800"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{rev.likeCount}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
