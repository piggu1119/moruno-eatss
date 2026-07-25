import React from 'react';
import { UtensilsCrossed, Truck, ShoppingBag, MapPin, Star, User } from 'lucide-react';
import { CartItem, CustomerOrder, UserProfile } from '../types';

interface MobileBottomNavProps {
  activeTab: 'menu' | 'tracker' | 'shop' | 'reviews';
  setActiveTab: (tab: 'menu' | 'tracker' | 'shop' | 'reviews') => void;
  cartItems: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  activeOrder: CustomerOrder | null;
  userProfile: UserProfile | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  cartItems,
  setIsCartOpen,
  activeOrder,
  userProfile,
  onOpenAuth,
  onOpenProfile,
}) => {
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-stone-900/95 backdrop-blur-lg border-t border-stone-800 text-stone-300 px-2 py-2 shadow-2xl">
      <div className="grid grid-cols-5 gap-1 text-center">
        
        {/* Menu Tab */}
        <button
          onClick={() => setActiveTab('menu')}
          className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-colors ${
            activeTab === 'menu' ? 'text-amber-400 font-bold bg-stone-800/80' : 'text-stone-400'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Menu</span>
        </button>

        {/* Order Tracker Tab */}
        <button
          onClick={() => setActiveTab('tracker')}
          className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl relative transition-colors ${
            activeTab === 'tracker' ? 'text-amber-400 font-bold bg-stone-800/80' : 'text-stone-400'
          }`}
        >
          <Truck className="w-5 h-5 mb-0.5" />
          {activeOrder && (
            <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-orange-400 animate-ping"></span>
          )}
          <span className="text-[10px]">Track</span>
        </button>

        {/* Cart Tab */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-amber-400 bg-amber-500/10 border border-amber-500/30 relative active:scale-95 transition-all"
        >
          <ShoppingBag className="w-5 h-5 mb-0.5 text-amber-400" />
          {totalCartCount > 0 && (
            <span className="absolute top-1 right-2 bg-amber-500 text-stone-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {totalCartCount}
            </span>
          )}
          <span className="text-[10px] font-bold">Cart</span>
        </button>

        {/* Shop Info Tab */}
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-colors ${
            activeTab === 'shop' ? 'text-amber-400 font-bold bg-stone-800/80' : 'text-stone-400'
          }`}
        >
          <MapPin className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Shop</span>
        </button>

        {/* Account Tab */}
        <button
          onClick={userProfile ? onOpenProfile : onOpenAuth}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-stone-400 hover:text-amber-400 transition-colors"
        >
          <User className="w-5 h-5 mb-0.5 text-amber-500" />
          <span className="text-[10px]">{userProfile ? 'Account' : 'Sign In'}</span>
        </button>

      </div>
    </div>
  );
};

