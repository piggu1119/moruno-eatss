import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, syncUserProfile } from './lib/firebase';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTracker } from './components/OrderTracker';
import { ShopDetailsSection } from './components/ShopDetailsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';

import { CartItem, CustomerOrder, MenuItem, OrderType, SelectedCustomization, OrderStep, UserProfile } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'menu' | 'tracker' | 'shop' | 'reviews'>('menu');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('moruya_eats_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeOrder, setActiveOrder] = useState<CustomerOrder | null>(() => {
    const saved = localStorage.getItem('moruya_eats_order');
    return saved ? JSON.parse(saved) : null;
  });

  // User Auth & Modals state
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [tip, setTip] = useState(2);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const profile = await syncUserProfile(firebaseUser);
          setUserProfile(profile);
        } catch (err) {
          console.error('Error syncing user profile:', err);
        }
      } else {
        setUserProfile(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('moruya_eats_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync active order to localStorage
  useEffect(() => {
    if (activeOrder) {
      localStorage.setItem('moruya_eats_order', JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem('moruya_eats_order');
    }
  }, [activeOrder]);

  // Direct quick add
  const handleAddToCartDirect = (item: MenuItem) => {
    const defaultOptions: SelectedCustomization[] = [];
    if (item.customizationGroups) {
      item.customizationGroups.forEach((g) => {
        if (g.required && g.options.length > 0) {
          defaultOptions.push({
            groupId: g.id,
            groupName: g.name,
            optionId: g.options[0].id,
            optionName: g.options[0].name,
            price: g.options[0].price,
          });
        }
      });
    }

    const cartItemId = `${item.id}-${Date.now()}`;
    const optionsPrice = defaultOptions.reduce((s, o) => s + o.price, 0);
    const unitPrice = item.price + optionsPrice;

    const newItem: CartItem = {
      cartItemId,
      menuItem: item,
      quantity: 1,
      selectedOptions: defaultOptions,
      unitPrice,
      totalPrice: unitPrice,
    };

    setCartItems((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  // Customized add
  const handleAddToCartCustomized = (
    item: MenuItem,
    quantity: number,
    options: SelectedCustomization[],
    instructions: string
  ) => {
    const cartItemId = `${item.id}-${Date.now()}`;
    const optionsPrice = options.reduce((s, o) => s + o.price, 0);
    const unitPrice = item.price + optionsPrice;

    const newItem: CartItem = {
      cartItemId,
      menuItem: item,
      quantity,
      selectedOptions: options,
      specialInstructions: instructions,
      unitPrice,
      totalPrice: unitPrice * quantity,
    };

    setCartItems((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.cartItemId === cartItemId
          ? { ...i, quantity: newQty, totalPrice: i.unitPrice * newQty }
          : i
      )
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = (newOrder: CustomerOrder) => {
    setActiveOrder(newOrder);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setActiveTab('tracker'); // Jump straight to live delivery tracking view!
  };

  const handleSimulateNextStep = () => {
    if (!activeOrder) return;
    const stepsOrder: OrderStep[] = ['received', 'preparing', 'out_for_delivery', 'delivered'];
    const currentIdx = stepsOrder.indexOf(activeOrder.status);
    if (currentIdx < stepsOrder.length - 1) {
      const nextStep = stepsOrder[currentIdx + 1];
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setActiveOrder({
        ...activeOrder,
        status: nextStep,
        statusHistory: [...activeOrder.statusHistory, { step: nextStep, time: timeStr }],
      });
    }
  };

  const handleResetOrder = () => {
    setActiveOrder(null);
    setActiveTab('menu');
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const deliveryFee = orderType === 'delivery' ? (subtotal > 50 || subtotal === 0 ? 0 : 5.0) : 0;
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee + tip);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      
      {/* Sticky Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItems={cartItems}
        setIsCartOpen={setIsCartOpen}
        activeOrder={activeOrder}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        userProfile={userProfile}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Tab 1: Menu View */}
        {activeTab === 'menu' && (
          <>
            <HeroSection
              onOrderNowClick={() => {
                const menuEl = document.getElementById('menu-items-section');
                if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
              }}
              onTrackOrderClick={() => setActiveTab('tracker')}
              onViewShopClick={() => setActiveTab('shop')}
            />

            <div id="menu-items-section">
              <MenuSection
                onAddToCartDirect={handleAddToCartDirect}
                onAddToCartCustomized={handleAddToCartCustomized}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </div>
          </>
        )}

        {/* Tab 2: Live Delivery Order Tracker */}
        {activeTab === 'tracker' && (
          <OrderTracker
            order={activeOrder}
            onSimulateNextStep={handleSimulateNextStep}
            onResetOrder={handleResetOrder}
            onBrowseMenuClick={() => setActiveTab('menu')}
          />
        )}

        {/* Tab 3: Shop Details, Hours & Location */}
        {activeTab === 'shop' && <ShopDetailsSection />}

        {/* Tab 4: Customer Reviews & Ratings */}
        {activeTab === 'reviews' && <ReviewsSection />}

      </main>

      {/* Sliding Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        orderType={orderType}
        setOrderType={setOrderType}
        onProceedToCheckout={handleProceedToCheckout}
        tip={tip}
        setTip={setTip}
        promoCode={promoCode}
        setPromoCode={setPromoCode}
        appliedDiscount={appliedDiscount}
        setAppliedDiscount={setAppliedDiscount}
      />

      {/* Payment Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        orderType={orderType}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        tip={tip}
        discount={discountAmount}
        total={total}
        userProfile={userProfile}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(profile) => {
          setUserProfile(profile);
          setIsAuthOpen(false);
        }}
      />

      {/* User Profile & Address/Order Management Modal */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        onReorder={(reorderItems) => {
          reorderItems.forEach((it) => {
            const newCartItemId = `${it.menuItem.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
            setCartItems((prev) => [...prev, { ...it, cartItemId: newCartItemId }]);
          });
          setIsCartOpen(true);
        }}
        onTrackOrderClick={() => {
          setActiveTab('tracker');
        }}
      />

      {/* Touch-Friendly Mobile Bottom Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItems={cartItems}
        setIsCartOpen={setIsCartOpen}
        activeOrder={activeOrder}
        userProfile={userProfile}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
