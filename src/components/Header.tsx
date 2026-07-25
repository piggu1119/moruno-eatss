import React from 'react';
import { ShoppingBag, MapPin, Clock, Star, Phone, Navigation, Search, User } from 'lucide-react';
import { CartItem, CustomerOrder, UserProfile } from '../types';
import { SHOP_INFO } from '../data/moruyaData';

interface HeaderProps {
  activeTab: 'menu' | 'tracker' | 'shop' | 'reviews';
  setActiveTab: (tab: 'menu' | 'tracker' | 'shop' | 'reviews') => void;
  cartItems: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  activeOrder: CustomerOrder | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userProfile: UserProfile | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartItems,
  setIsCartOpen,
  activeOrder,
  searchQuery,
  setSearchQuery,
  userProfile,
  onOpenAuth,
  onOpenProfile,
}) => {
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md text-stone-100 border-b border-stone-800 shadow-lg">
      {/* Top Banner Announcement */}
      <div className="bg-amber-600 text-amber-950 text-xs font-semibold py-1 px-4 flex items-center justify-between text-center overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-2 mx-auto">
          <span className="bg-amber-950 text-amber-300 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
            Live Order Online
          </span>
          <span>⚡ Fast Delivery across Moruya, Moruya Heads & Broulee | Free delivery on orders over $50</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Address */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('menu')}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-stone-950 font-black text-2xl shadow-md border border-amber-400/30">
              ME
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-amber-400 font-serif">Moruya Eats</h1>
                <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-950 text-emerald-400 text-xs px-2 py-0.5 rounded-full font-medium border border-emerald-800/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Open
                </span>
              </div>
              <p className="text-xs text-stone-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-amber-500" />
                <span>73 Vulcan St, Moruya NSW 2537</span>
              </p>
            </div>
          </div>

          {/* Search bar in desktop */}
          <div className="hidden lg:flex flex-1 max-w-sm mx-4 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search burgers, seafood, shakes..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'menu') setActiveTab('menu');
              }}
              className="w-full bg-stone-800/80 border border-stone-700/80 rounded-full pl-9 pr-4 py-2 text-sm text-stone-100 placeholder-stone-400 focus:outline-none focus:border-amber-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'menu'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800'
              }`}
            >
              Menu
            </button>

            <button
              onClick={() => setActiveTab('tracker')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all relative flex items-center gap-1.5 ${
                activeTab === 'tracker'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800'
              }`}
            >
              <span>Track Order</span>
              {activeOrder && (
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('shop')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'shop'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800'
              }`}
            >
              Shop Details
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
                activeTab === 'reviews'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800'
              }`}
            >
              <span>Reviews</span>
              <span className="flex items-center text-amber-400 text-xs">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400 ml-0.5" />
                <span className="ml-0.5 text-stone-200">{SHOP_INFO.rating}</span>
              </span>
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${SHOP_INFO.phone}`}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-stone-300 hover:text-amber-400 text-xs font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{SHOP_INFO.phone}</span>
            </a>

            {/* User Profile / Auth Button */}
            {userProfile ? (
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-800 border border-stone-700/80 hover:border-amber-500/50 text-stone-200 transition-all text-xs font-bold"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-extrabold flex items-center justify-center text-xs">
                  {userProfile.displayName ? userProfile.displayName.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="hidden sm:inline max-w-[100px] truncate">
                  {userProfile.displayName || 'Account'}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-800 border border-stone-700 hover:border-amber-500/50 text-stone-200 hover:text-amber-400 text-xs font-bold transition-all"
              >
                <User className="w-4 h-4 text-amber-500" />
                <span>Sign In</span>
              </button>
            )}

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 px-4 py-2.5 rounded-xl font-bold text-sm shadow-md hover:from-amber-400 hover:to-orange-400 transition-all active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-stone-950 text-amber-400 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-amber-400">
                    {totalCartCount}
                  </span>
                )}
              </div>
              <span className="hidden xs:inline">
                {totalCartCount > 0 ? `$${cartSubtotal.toFixed(2)}` : 'Cart'}
              </span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
