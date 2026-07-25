import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Star, ShieldCheck, Truck, UtensilsCrossed, ChevronRight } from 'lucide-react';
import { SHOP_INFO } from '../data/moruyaData';
import heroImg from '../assets/images/moruya_eats_hero_1784972500142.jpg';

interface HeroSectionProps {
  onOrderNowClick: () => void;
  onTrackOrderClick: () => void;
  onViewShopClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOrderNowClick,
  onTrackOrderClick,
  onViewShopClick,
}) => {
  return (
    <div className="relative bg-stone-900 text-stone-100 overflow-hidden border-b border-stone-800">
      {/* Background Hero Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Moruya Eats Gourmet Food Spread"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transform filter brightness-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-stone-950/40" />
      </div>

      {/* Hero Content Container with Smooth Motion Fade-in */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28"
      >
        <div className="max-w-3xl space-y-6">
          
          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md"
          >
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>73 Vulcan St, Moruya NSW 2537</span>
            <span className="text-amber-500/50">•</span>
            <span className="text-stone-300">Eurobodalla Shire</span>
          </motion.div>

          {/* Hero Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-stone-100 leading-tight"
          >
            Fresh Local Flavours <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
              In The Heart of Moruya
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-stone-300 max-w-2xl font-normal leading-relaxed"
          >
            Order delicious 100% Aussie grass-fed burgers, local Moruya River beer-battered seafood, gourmet loaded fries, thick shakes & barista coffee. Delivered hot to your door or ready for fast pickup at 73 Vulcan St.
          </motion.p>

          {/* CTA Button Group */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              onClick={onOrderNowClick}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-extrabold text-base shadow-xl hover:shadow-amber-500/20 transition-all flex items-center gap-2 group active:scale-95"
            >
              <UtensilsCrossed className="w-5 h-5 text-stone-950" />
              <span>Browse Menu & Order</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onTrackOrderClick}
              className="px-5 py-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-sm transition-all flex items-center gap-2 hover:border-amber-500/50"
            >
              <Truck className="w-4 h-4 text-amber-400" />
              <span>Track Delivery</span>
            </button>

            <button
              onClick={onViewShopClick}
              className="px-5 py-3.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 border border-stone-800 text-stone-300 font-medium text-sm transition-all flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-stone-400" />
              <span>Shop Info & Hours</span>
            </button>
          </motion.div>

          {/* Social Proof / Stats Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-stone-800/80"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-100">{SHOP_INFO.rating} / 5.0 Rating</p>
                <p className="text-xs text-stone-400">248 Local Reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Truck className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-100">15 - 25 Mins</p>
                <p className="text-xs text-stone-400">Average Delivery Time</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                <MapPin className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-100">73 Vulcan St</p>
                <p className="text-xs text-stone-400">Moruya Town Center</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-100">Secure Payment</p>
                <p className="text-xs text-stone-400">Card, Apple & Google Pay</p>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};
