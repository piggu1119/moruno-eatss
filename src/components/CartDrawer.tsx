import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, Store, Tag, ChevronRight, ShieldCheck } from 'lucide-react';
import { CartItem, OrderType } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  onProceedToCheckout: () => void;
  tip: number;
  setTip: (tip: number) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  appliedDiscount: number;
  setAppliedDiscount: (discount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  orderType,
  setOrderType,
  onProceedToCheckout,
  tip,
  setTip,
  promoCode,
  setPromoCode,
  appliedDiscount,
  setAppliedDiscount,
}) => {
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const deliveryFee = orderType === 'delivery' ? (subtotal > 50 || subtotal === 0 ? 0 : 5.0) : 0;
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee + tip);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'MORUYA10' || cleanCode === 'EATS10') {
      setAppliedDiscount(10);
      setPromoSuccess('10% discount applied!');
    } else if (cleanCode === 'LOCAL20') {
      setAppliedDiscount(20);
      setPromoSuccess('20% local lover discount applied!');
    } else {
      setPromoError('Invalid promo code. Try "MORUYA10"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/75 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-stone-900 border-l border-stone-800 text-stone-100 flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900/90 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold font-serif text-white">Your Order</h2>
              <span className="text-xs bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            </div>

            <button
              onClick={onClose}
              className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery / Pickup Toggle */}
          <div className="p-4 bg-stone-950 border-b border-stone-800">
            <div className="grid grid-cols-2 gap-2 p-1 bg-stone-900 border border-stone-800 rounded-xl">
              <button
                onClick={() => setOrderType('delivery')}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${
                  orderType === 'delivery'
                    ? 'bg-amber-500 text-stone-950 shadow'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>Delivery (Moruya)</span>
              </button>

              <button
                onClick={() => setOrderType('pickup')}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${
                  orderType === 'pickup'
                    ? 'bg-amber-500 text-stone-950 shadow'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Pickup (73 Vulcan St)</span>
              </button>
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-stone-800 flex items-center justify-center text-stone-500 mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-stone-300">Your shopping cart is empty</h3>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Browse our gourmet burgers, Moruya River seafood, loaded fries, and thick milkshakes to get started.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="bg-stone-950/70 border border-stone-800 rounded-xl p-3 flex gap-3 relative group"
                  >
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-16 h-16 rounded-lg object-cover bg-stone-800 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 space-y-1 pr-6">
                      <h4 className="text-sm font-bold text-stone-100">{item.menuItem.name}</h4>
                      
                      {/* Options */}
                      {item.selectedOptions.length > 0 && (
                        <div className="text-[11px] text-stone-400 space-y-0.5">
                          {item.selectedOptions.map((opt, i) => (
                            <span key={i} className="block text-amber-400/90">
                              + {opt.optionName} {opt.price > 0 ? `($${opt.price.toFixed(2)})` : ''}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Instructions */}
                      {item.specialInstructions && (
                        <p className="text-[11px] text-stone-400 italic">
                          "{item.specialInstructions}"
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-bold text-stone-200">
                          ${item.totalPrice.toFixed(2)} AUD
                        </span>

                        {/* Quantity controls */}
                        <div className="flex items-center bg-stone-800 border border-stone-700 rounded-md">
                          <button
                            onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center text-stone-300 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-stone-100">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center text-stone-300 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => onRemoveItem(item.cartItemId)}
                      className="absolute top-3 right-3 text-stone-500 hover:text-red-400 p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Promo Code Form */}
            {cartItems.length > 0 && (
              <div className="pt-2">
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="text"
                        placeholder="Promo Code (e.g. MORUYA10)"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-stone-100 uppercase placeholder-stone-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold px-3 py-1.5 rounded-lg border border-stone-700 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-[11px] text-red-400">{promoError}</p>}
                  {promoSuccess && <p className="text-[11px] text-emerald-400 font-semibold">{promoSuccess}</p>}
                </form>
              </div>
            )}

            {/* Driver Tip Selection */}
            {cartItems.length > 0 && orderType === 'delivery' && (
              <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 space-y-2">
                <label className="text-xs font-semibold text-stone-300 block">
                  Support Local Moruya Delivery Driver
                </label>
                <div className="flex gap-2">
                  {[0, 2, 3, 5].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setTip(amt)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        tip === amt
                          ? 'bg-amber-500 text-stone-950 border-amber-500'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {amt === 0 ? 'None' : `$${amt}`}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Totals & Checkout CTA */}
          {cartItems.length > 0 && (
            <div className="p-4 bg-stone-950 border-t border-stone-800 space-y-3">
              <div className="space-y-1.5 text-xs text-stone-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-stone-200 font-semibold">${subtotal.toFixed(2)} AUD</span>
                </div>

                {orderType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>
                      {subtotal > 50 ? (
                        <strong className="text-emerald-400 uppercase text-[10px]">FREE (Over $50)</strong>
                      ) : (
                        `$${deliveryFee.toFixed(2)} AUD`
                      )}
                    </span>
                  </div>
                )}

                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Discount ({appliedDiscount}%)</span>
                    <span>-${discountAmount.toFixed(2)} AUD</span>
                  </div>
                )}

                {tip > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Driver Tip</span>
                    <span>+${tip.toFixed(2)} AUD</span>
                  </div>
                )}

                <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-stone-800">
                  <span>Total Amount</span>
                  <span className="text-amber-400">${total.toFixed(2)} AUD</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-extrabold py-3.5 px-4 rounded-xl text-sm transition-all shadow-lg active:scale-98 flex items-center justify-between"
              >
                <span>Proceed to Payment</span>
                <div className="flex items-center gap-1">
                  <span>${total.toFixed(2)} AUD</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-stone-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>256-Bit Encrypted Payment • Moruya Eats Local Guarantee</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
