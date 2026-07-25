import React, { useState, useEffect } from 'react';
import { Truck, CheckCircle2, Clock, Phone, MapPin, ChefHat, ShoppingBag, Navigation, Play, RefreshCw, AlertCircle } from 'lucide-react';
import { CustomerOrder, OrderStep } from '../types';
import { SHOP_INFO } from '../data/moruyaData';

interface OrderTrackerProps {
  order: CustomerOrder | null;
  onSimulateNextStep: () => void;
  onResetOrder: () => void;
  onBrowseMenuClick: () => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({
  order,
  onSimulateNextStep,
  onResetOrder,
  onBrowseMenuClick,
}) => {
  const [courierProgress, setCourierProgress] = useState(0.25); // 0 to 1 along path
  const [autoSimulate, setAutoSimulate] = useState(true);

  // Auto-progress courier along map path when order is "out_for_delivery"
  useEffect(() => {
    if (!order || order.status !== 'out_for_delivery' || !autoSimulate) return;

    const interval = setInterval(() => {
      setCourierProgress((prev) => {
        if (prev >= 0.95) {
          clearInterval(interval);
          return 1.0;
        }
        return prev + 0.05;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [order, autoSimulate]);

  if (!order) {
    return (
      <div className="py-16 bg-stone-950 text-stone-100 min-h-[60vh] flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 mx-auto shadow-xl">
            <Truck className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-serif text-white">No Active Order Found</h2>
            <p className="text-stone-400 text-sm">
              Place an online order from Moruya Eats to track real-time kitchen preparation and live courier delivery status.
            </p>
          </div>

          <button
            onClick={onBrowseMenuClick}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold px-6 py-3 rounded-xl text-sm shadow-lg transition-all"
          >
            Browse Menu & Order Now
          </button>
        </div>
      </div>
    );
  }

  const steps: { key: OrderStep; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      key: 'received',
      label: 'Order Confirmed',
      desc: `Order #${order.orderId} received at Moruya Eats kitchen.`,
      icon: <CheckCircle2 className="w-5 h-5" />,
    },
    {
      key: 'preparing',
      label: 'Kitchen Preparing',
      desc: 'Our chefs are crafting your fresh burgers & seafood.',
      icon: <ChefHat className="w-5 h-5" />,
    },
    {
      key: 'out_for_delivery',
      label: order.orderType === 'delivery' ? 'Out for Delivery' : 'Ready for Pickup',
      desc: order.orderType === 'delivery' ? 'Courier is navigating through Moruya.' : 'Collect at 73 Vulcan St, Moruya.',
      icon: <Truck className="w-5 h-5" />,
    },
    {
      key: 'delivered',
      label: order.orderType === 'delivery' ? 'Delivered!' : 'Picked Up!',
      desc: 'Enjoy your delicious meal from Moruya Eats!',
      icon: <CheckCircle2 className="w-5 h-5" />,
    },
  ];

  const getStepIndex = (s: OrderStep) => {
    switch (s) {
      case 'received':
        return 0;
      case 'preparing':
        return 1;
      case 'out_for_delivery':
        return 2;
      case 'delivered':
        return 3;
      default:
        return 0;
    }
  };

  const currentStepIdx = getStepIndex(order.status);

  return (
    <section className="py-12 bg-stone-950 text-stone-100 min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Bar */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-stone-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
                Order #{order.orderId}
              </span>
              <span className="text-stone-400 text-xs">• Placed at {order.createdAt}</span>
            </div>
            <h2 className="text-2xl font-bold font-serif text-white mt-1">
              {order.status === 'delivered' ? 'Order Complete!' : 'Live Order Progress'}
            </h2>
          </div>

          {/* Real-time simulation control buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {order.status !== 'delivered' && (
              <button
                onClick={onSimulateNextStep}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-stone-950" />
                <span>Simulate Next Step</span>
              </button>
            )}

            <button
              onClick={onResetOrder}
              className="bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold px-3.5 py-2 rounded-xl border border-stone-700 transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>New Order</span>
            </button>
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="relative">
            {/* Progress line */}
            <div className="absolute top-5 left-6 right-6 h-1 bg-stone-800 z-0 hidden sm:block">
              <div
                className="h-full bg-amber-500 transition-all duration-500"
                style={{ width: `${(currentStepIdx / 3) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative z-10">
              {steps.map((step, idx) => {
                const isCompleted = idx <= currentStepIdx;
                const isCurrent = idx === currentStepIdx;

                return (
                  <div key={step.key} className="flex sm:flex-col items-center gap-4 text-left sm:text-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all shrink-0 ${
                        isCurrent
                          ? 'bg-amber-500 text-stone-950 ring-4 ring-amber-500/30 shadow-lg scale-110'
                          : isCompleted
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                          : 'bg-stone-800 text-stone-500 border border-stone-700'
                      }`}
                    >
                      {step.icon}
                    </div>

                    <div className="space-y-0.5">
                      <h4
                        className={`text-sm font-bold ${
                          isCompleted ? 'text-stone-100' : 'text-stone-500'
                        }`}
                      >
                        {step.label}
                      </h4>
                      <p className="text-xs text-stone-400 leading-tight">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Courier Map Simulation (When out for delivery) */}
        {order.status === 'out_for_delivery' && order.orderType === 'delivery' && (
          <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl space-y-4 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-800 pb-4">
              <div>
                <span className="text-xs text-amber-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 animate-spin" /> Live GPS Delivery Radar
                </span>
                <h3 className="text-lg font-bold text-white">Courier En Route via Vulcan St</h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs bg-emerald-950 text-emerald-400 px-3 py-1 rounded-full font-bold border border-emerald-800/50 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Driver Moving ({Math.round(courierProgress * 100)}%)
                </span>
              </div>
            </div>

            {/* Stylized Canvas Map of Moruya */}
            <div className="relative h-64 bg-stone-950 rounded-xl overflow-hidden border border-stone-800">
              {/* Map background illustration (Moruya River & Streets) */}
              <svg className="w-full h-full opacity-40" viewBox="0 0 600 300">
                {/* River */}
                <path
                  d="M 0,60 Q 200,80 400,40 T 600,70"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="35"
                />
                <text x="30" y="55" fill="#38bdf8" fontSize="12" fontWeight="bold">
                  Moruya River
                </text>

                {/* Main Street: Vulcan St */}
                <line x1="100" y1="280" x2="500" y2="100" stroke="#78716c" strokeWidth="12" />
                <text x="180" y="240" fill="#a8a29e" fontSize="11" transform="rotate(-22 180 240)">
                  Vulcan Street (HWY 1)
                </text>

                {/* Cross street: Campbell St */}
                <line x1="150" y1="120" x2="450" y2="260" stroke="#57534e" strokeWidth="8" />

                {/* Grid blocks */}
                <rect x="220" y="140" width="60" height="40" fill="#292524" rx="4" />
                <rect x="320" y="100" width="70" height="50" fill="#292524" rx="4" />
              </svg>

              {/* Restaurant Pin at 73 Vulcan St */}
              <div className="absolute bottom-12 left-20 -translate-x-1/2 flex flex-col items-center">
                <div className="bg-amber-500 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                  Moruya Eats (73 Vulcan St)
                </div>
                <div className="w-4 h-4 rounded-full bg-amber-500 border-2 border-stone-900 animate-ping" />
              </div>

              {/* Delivery Address Pin */}
              <div className="absolute top-12 right-24 -translate-x-1/2 flex flex-col items-center">
                <div className="bg-emerald-500 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                  {order.deliveryAddress.split(',')[0]}
                </div>
                <MapPin className="w-6 h-6 text-emerald-400 fill-emerald-500" />
              </div>

              {/* Moving Courier Marker */}
              <div
                className="absolute transition-all duration-700 ease-out flex flex-col items-center z-20"
                style={{
                  left: `${20 + courierProgress * 60}%`,
                  bottom: `${15 + courierProgress * 55}%`,
                }}
              >
                <div className="bg-stone-900 border border-amber-400 text-amber-400 p-2 rounded-full shadow-2xl animate-bounce">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-stone-900/90 text-stone-200 px-1.5 py-0.5 rounded font-bold mt-1">
                  Dave Courier
                </span>
              </div>
            </div>

            {/* Courier Info Box */}
            {order.courier && (
              <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={order.courier.photo}
                    alt={order.courier.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-500"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-stone-100">{order.courier.name}</h4>
                    <p className="text-xs text-stone-400">{order.courier.vehicle}</p>
                    <p className="text-[11px] text-amber-400 font-semibold">
                      ★ {order.courier.rating} Courier Rating
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${order.courier.phone}`}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Driver</span>
                </a>
              </div>
            )}

          </div>
        )}

        {/* Order Details Breakdown */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-lg font-bold font-serif text-white border-b border-stone-800 pb-3">
            Order Details Breakdown
          </h3>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div
                key={item.cartItemId}
                className="flex items-center justify-between text-xs py-2 border-b border-stone-800/60"
              >
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-amber-400 bg-stone-800 px-2 py-0.5 rounded">
                    {item.quantity}x
                  </span>
                  <div>
                    <span className="font-semibold text-stone-200">{item.menuItem.name}</span>
                    {item.selectedOptions.length > 0 && (
                      <span className="block text-[10px] text-stone-400">
                        {item.selectedOptions.map((o) => o.optionName).join(', ')}
                      </span>
                    )}
                  </div>
                </div>
                <span className="font-mono text-stone-300">${item.totalPrice.toFixed(2)} AUD</span>
              </div>
            ))}
          </div>

          <div className="pt-2 text-xs space-y-1 text-stone-400">
            <div className="flex justify-between">
              <span>Delivery Address</span>
              <span className="text-stone-200 font-medium">{order.deliveryAddress}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Method</span>
              <span className="text-stone-200 font-medium uppercase">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-amber-400 pt-2 border-t border-stone-800">
              <span>Total Paid</span>
              <span>${order.total.toFixed(2)} AUD</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
