import React, { useState, useEffect } from 'react';
import { X, CreditCard, ShieldCheck, Lock, CheckCircle2, Truck, Store, MapPin, User, Phone, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem, CustomerOrder, OrderType, UserProfile, SavedAddress } from '../types';
import { SHOP_INFO, MOCK_COURIER } from '../data/moruyaData';
import { saveOrderToFirestore } from '../lib/firebase';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  orderType: OrderType;
  subtotal: number;
  deliveryFee: number;
  tip: number;
  discount: number;
  total: number;
  userProfile: UserProfile | null;
  onOrderPlaced: (newOrder: CustomerOrder) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  orderType,
  subtotal,
  deliveryFee,
  tip,
  discount,
  total,
  userProfile,
  onOrderPlaced,
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'google_pay' | 'cash'>('card');
  const [customerName, setCustomerName] = useState(userProfile?.displayName || 'Alex Rivers');
  const [customerPhone, setCustomerPhone] = useState(userProfile?.phone || '0412 345 678');
  
  // Default delivery address initialization
  const defaultSaved = userProfile?.savedAddresses?.find((a) => a.isDefault) || userProfile?.savedAddresses?.[0];
  const initialAddressStr = defaultSaved 
    ? `${defaultSaved.street}, ${defaultSaved.suburb} NSW ${defaultSaved.postcode}`
    : '12 Vulcan St, Moruya NSW 2537';

  const [deliveryAddress, setDeliveryAddress] = useState(initialAddressStr);
  const [selectedSavedAddrId, setSelectedSavedAddrId] = useState<string>(defaultSaved?.id || '');
  
  // Card details
  const [cardNumber, setCardNumber] = useState('4532 8820 9912 3456');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('392');
  const [cardName, setCardName] = useState((userProfile?.displayName || 'ALEX RIVERS').toUpperCase());

  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (userProfile) {
      if (userProfile.displayName) setCustomerName(userProfile.displayName);
      if (userProfile.phone) setCustomerPhone(userProfile.phone);
      if (userProfile.savedAddresses?.length) {
        const def = userProfile.savedAddresses.find(a => a.isDefault) || userProfile.savedAddresses[0];
        setDeliveryAddress(`${def.street}, ${def.suburb} NSW ${def.postcode}`);
        setSelectedSavedAddrId(def.id);
      }
    }
  }, [userProfile]);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const handleQuickAddressPreset = (addr: string) => {
    setDeliveryAddress(addr);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg('Please enter your name and phone number for order updates.');
      return;
    }

    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      setErrorMsg('Please enter a valid Moruya delivery address.');
      return;
    }

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 15) {
        setErrorMsg('Please enter a valid 16-digit card number.');
        return;
      }
      if (!cardExpiry.includes('/')) {
        setErrorMsg('Please enter card expiry in MM/YY format.');
        return;
      }
      if (cardCvc.length < 3) {
        setErrorMsg('Please enter 3-digit CVC security code.');
        return;
      }
    }

    // Start payment simulation animation
    setIsProcessing(true);
    setProcessingStep('Establishing 256-Bit SSL Connection...');

    await new Promise((r) => setTimeout(r, 800));
    setProcessingStep('Authorizing Payment with Bank...');

    await new Promise((r) => setTimeout(r, 900));
    setProcessingStep('Transmitting Order to Moruya Eats Kitchen...');

    await new Promise((r) => setTimeout(r, 700));

    const orderId = `ME-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder: CustomerOrder = {
      orderId,
      userId: userProfile?.uid,
      createdAt: now.toISOString(),
      items: cartItems,
      orderType,
      subtotal,
      deliveryFee,
      tip,
      discount,
      total,
      customerName,
      customerPhone,
      deliveryAddress: orderType === 'delivery' ? deliveryAddress : SHOP_INFO.address,
      paymentMethod,
      paymentLast4: cardNumber.slice(-4) || '8842',
      status: 'received',
      statusHistory: [
        {
          step: 'received',
          time: timeStr,
        },
      ],
      courier: MOCK_COURIER,
      estimatedDeliveryTime: orderType === 'delivery' ? '20-30 mins' : '15 mins',
    };

    if (userProfile?.uid) {
      await saveOrderToFirestore(userProfile.uid, newOrder);
    }

    setIsProcessing(false);
    onOrderPlaced(newOrder);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-stone-900 border border-stone-800 rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl text-stone-100">
        
        {/* Header */}
        <div className="p-5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-white">Secure Payment Checkout</h2>
              <p className="text-xs text-stone-400">Moruya Eats Online Portal • 256-Bit SSL Encrypted</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors"
            disabled={isProcessing}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-stone-300">
          
          {/* Order Brief Summary */}
          <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">{cartItems.length} Items</span>
              <span className="text-stone-600">•</span>
              <span className="capitalize font-semibold text-stone-300 flex items-center gap-1">
                {orderType === 'delivery' ? (
                  <>
                    <Truck className="w-3.5 h-3.5 text-amber-500" /> Delivery
                  </>
                ) : (
                  <>
                    <Store className="w-3.5 h-3.5 text-amber-500" /> Pickup
                  </>
                )}
              </span>
            </div>

            <div className="text-right">
              <span className="text-xs text-stone-400 block">Total Payable</span>
              <span className="text-lg font-black text-amber-400">${total.toFixed(2)} AUD</span>
            </div>
          </div>

          {/* Checkout Form */}
          <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-6">
            
            {/* Contact Details */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase font-extrabold text-stone-400 tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4 text-amber-400" /> 1. Contact & Delivery Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Alex Rivers"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Phone Number (For SMS Tracking)</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                    placeholder="e.g. 0412 345 678"
                  />
                </div>
              </div>

              {orderType === 'delivery' && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-semibold text-stone-300">
                      Street Address in Moruya Region
                    </label>
                    {userProfile && (
                      <span className="text-[10px] text-amber-400 font-medium">
                        Linked to {userProfile.displayName || 'your account'}
                      </span>
                    )}
                  </div>

                  {userProfile?.savedAddresses && userProfile.savedAddresses.length > 0 && (
                    <div className="space-y-1.5 mb-2">
                      <span className="text-[11px] text-stone-400 font-bold block">Select from Saved Addresses:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {userProfile.savedAddresses.map((addr) => {
                          const full = `${addr.street}, ${addr.suburb} NSW ${addr.postcode}`;
                          const isSel = deliveryAddress === full;
                          return (
                            <button
                              key={addr.id}
                              type="button"
                              onClick={() => {
                                setDeliveryAddress(full);
                                setSelectedSavedAddrId(addr.id);
                              }}
                              className={`p-2.5 rounded-xl border text-left transition-all text-xs flex items-center justify-between ${
                                isSel
                                  ? 'bg-amber-500/10 border-amber-500 text-amber-300 font-bold'
                                  : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                              }`}
                            >
                              <div className="truncate pr-2">
                                <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-stone-800 text-amber-400 mr-1.5">
                                  {addr.label}
                                </span>
                                <span>{addr.street}</span>
                              </div>
                              {isSel && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                    placeholder="e.g. 12 Vulcan St, Moruya NSW 2537"
                  />

                  {/* Preset local addresses for quick testing */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] pt-1">
                    <span className="text-stone-500">Quick presets:</span>
                    {[
                      '12 Vulcan St, Moruya NSW',
                      '44 South Head Rd, Moruya Heads',
                      '18 George St, Broulee NSW',
                      '8 Anzac Parade, Moruya',
                    ].map((addr) => (
                      <button
                        key={addr}
                        type="button"
                        onClick={() => handleQuickAddressPreset(addr)}
                        className="bg-stone-800 hover:bg-stone-700 text-stone-300 text-[10px] px-2 py-0.5 rounded border border-stone-700"
                      >
                        {addr.split(',')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs uppercase font-extrabold text-stone-400 tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-amber-400" /> 2. Payment Processing Method
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs">Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('apple_pay')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'apple_pay'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="text-base font-black tracking-tighter"> Pay</span>
                  <span className="text-xs">Apple Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('google_pay')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'google_pay'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="text-base font-black">GPay</span>
                  <span className="text-xs">Google Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    paymentMethod === 'cash'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-400 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="text-base">💵</span>
                  <span className="text-xs">Cash on Delivery</span>
                </button>
              </div>

              {/* Card Details Inputs if Card Selected */}
              {paymentMethod === 'card' && (
                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-3">
                  
                  {/* Virtual Card Graphic Preview */}
                  <div className="bg-gradient-to-r from-stone-800 via-amber-950 to-stone-900 border border-stone-700/80 rounded-xl p-4 shadow-inner space-y-3 text-stone-100">
                    <div className="flex justify-between items-center text-xs text-amber-400/80 font-mono">
                      <span>Moruya Eats Secure Card</span>
                      <span className="font-bold text-white tracking-wider">VISA</span>
                    </div>

                    <div className="font-mono text-lg font-bold tracking-widest text-amber-300">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between text-[11px] font-mono text-stone-300">
                      <div>
                        <span className="text-[9px] uppercase text-stone-500 block">Card Holder</span>
                        <span>{cardName || 'YOUR NAME'}</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-stone-500 block">Expires</span>
                        <span>{cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        placeholder="ALEX RIVERS"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">Card Number</label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs font-mono text-stone-100 focus:outline-none focus:border-amber-500"
                        placeholder="4532 8820 9912 3456"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-300 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs font-mono text-stone-100 focus:outline-none focus:border-amber-500"
                          placeholder="MM/YY"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-300 mb-1">CVC Code</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs font-mono text-stone-100 focus:outline-none focus:border-amber-500"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {paymentMethod === 'apple_pay' && (
                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-center space-y-2">
                  <span className="text-3xl"></span>
                  <p className="text-xs text-stone-300 font-semibold">
                    Double-click side button or use Touch ID on your device to confirm.
                  </p>
                </div>
              )}

              {paymentMethod === 'google_pay' && (
                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-center space-y-2">
                  <span className="text-xl font-bold text-blue-400">G Pay</span>
                  <p className="text-xs text-stone-300 font-semibold">
                    Pay using your Google Account saved cards.
                  </p>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-center space-y-2">
                  <span className="text-xl">💵</span>
                  <p className="text-xs text-stone-300 font-semibold">
                    Please prepare exact cash for the courier or counter staff at 73 Vulcan St.
                  </p>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-950/60 border border-red-800/80 rounded-xl text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

          </form>
        </div>

        {/* Footer CTA */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase text-stone-500 block font-semibold">Total to Pay</span>
            <span className="text-xl font-black text-amber-400">${total.toFixed(2)} AUD</span>
          </div>

          <button
            type="submit"
            form="checkout-form"
            disabled={isProcessing}
            className="flex-1 max-w-xs bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-extrabold py-3.5 px-6 rounded-xl text-sm transition-all shadow-xl active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin"></span>
                <span>{processingStep}</span>
              </div>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm & Pay ${total.toFixed(2)}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
