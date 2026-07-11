import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Package, Check, Truck, Home, Sparkles, MapPin, ClipboardList, Info, ChevronRight, Play } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingProps {
  initialOrderId?: string;
}

// Preset orders for demo so users can instantly test tracking
const DEMO_ORDERS: Order[] = [
  {
    id: 'AD-10294',
    items: [],
    total: 7500,
    customerInfo: {
      name: 'Ayesha Khan',
      email: 'ayesha.k@gmail.com',
      address: 'Defense Phase 6, Street 4, House 12',
      city: 'Karachi',
      phone: '03001234567'
    },
    date: 'July 10, 2026',
    paymentMethod: 'cod',
    paymentStatus: 'Pending',
    trackingStatus: 'Shipped'
  },
  {
    id: 'AD-20491',
    items: [],
    total: 15000,
    customerInfo: {
      name: 'Fatima Razzaq',
      email: 'fatima.r@yahoo.com',
      address: 'Gulberg III, Block B, Main Boulevard',
      city: 'Lahore',
      phone: '03217654321'
    },
    date: 'July 08, 2026',
    paymentMethod: 'card',
    paymentStatus: 'Paid',
    trackingStatus: 'Delivered'
  },
  {
    id: 'AD-58302',
    items: [],
    total: 7500,
    customerInfo: {
      name: 'Saba Ahmed',
      email: 'saba.ahmed@outlook.com',
      address: 'Sector F-7/2, Street 18, House 9A',
      city: 'Islamabad',
      phone: '03339876543'
    },
    date: 'July 11, 2026',
    paymentMethod: 'card',
    paymentStatus: 'Paid',
    trackingStatus: 'Placed'
  }
];

export default function OrderTracking({ initialOrderId = '' }: OrderTrackingProps) {
  const [searchId, setSearchId] = useState(initialOrderId);
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialOrderId) {
      setSearchId(initialOrderId);
      handleTrack(initialOrderId);
    }
  }, [initialOrderId]);

  // Listen to custom event from checkout success page
  useEffect(() => {
    const handleGoToTracking = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setSearchId(customEvent.detail);
        handleTrack(customEvent.detail);
      }
    };
    window.addEventListener('goToTracking', handleGoToTracking);
    return () => window.removeEventListener('goToTracking', handleGoToTracking);
  }, []);

  const handleTrack = (idToSearch: string) => {
    const cleanId = idToSearch.trim().toUpperCase();
    if (!cleanId) {
      setError('Please enter a valid Order ID.');
      setTrackedOrder(null);
      return;
    }

    // 1. Check local storage
    const localOrders: Order[] = JSON.parse(localStorage.getItem('aadab_orders') || '[]');
    const foundLocal = localOrders.find(o => o.id.toUpperCase() === cleanId);

    if (foundLocal) {
      setTrackedOrder(foundLocal);
      setError(null);
      return;
    }

    // 2. Check demo preset orders
    const foundDemo = DEMO_ORDERS.find(o => o.id.toUpperCase() === cleanId);
    if (foundDemo) {
      setTrackedOrder(foundDemo);
      setError(null);
      return;
    }

    // 3. Not found
    setError(`Order "${cleanId}" not found. Try one of our demo codes below!`);
    setTrackedOrder(null);
  };

  // Simulation function to change order tracking status in real-time
  const advanceTrackingStatus = () => {
    if (!trackedOrder) return;

    const statuses: Order['trackingStatus'][] = ['Placed', 'Processed', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentIndex = statuses.indexOf(trackedOrder.trackingStatus);
    const nextIndex = (currentIndex + 1) % statuses.length;
    const nextStatus = statuses[nextIndex];

    const updatedOrder = { ...trackedOrder, trackingStatus: nextStatus };
    setTrackedOrder(updatedOrder);

    // Save to local storage if it's a local order
    const localOrders: Order[] = JSON.parse(localStorage.getItem('aadab_orders') || '[]');
    const index = localOrders.findIndex(o => o.id === trackedOrder.id);
    if (index !== -1) {
      localOrders[index] = updatedOrder;
      localStorage.setItem('aadab_orders', JSON.stringify(localOrders));
    }
  };

  const getStepStatus = (step: Order['trackingStatus']) => {
    if (!trackedOrder) return 'pending';
    const steps: Order['trackingStatus'][] = ['Placed', 'Processed', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentIdx = steps.indexOf(trackedOrder.trackingStatus);
    const stepIdx = steps.indexOf(step);

    if (stepIdx < currentIdx) return 'completed';
    if (stepIdx === currentIdx) return 'active';
    return 'pending';
  };

  const getStepDetails = (step: Order['trackingStatus']) => {
    switch (step) {
      case 'Placed':
        return {
          title: 'Order Placed',
          desc: 'Our production team is packing your elegant garments in custom floral-scented premium boxes.',
          sub: 'Ready-to-wear inspection completed',
          icon: ClipboardList
        };
      case 'Processed':
        return {
          title: 'Quality Seal & Processed',
          desc: 'Each stitch, lining, and border detail has been verified under studio lighting and sealed.',
          sub: 'Standard quality assurance guidelines met',
          icon: Sparkles
        };
      case 'Shipped':
        return {
          title: 'Dispatched via TCS Express',
          desc: 'Handed over to TCS Courier Service. Airway Bill: TCS-24912954.',
          sub: 'Estimated transit time: 24 to 48 hours',
          icon: Package
        };
      case 'Out for Delivery':
        return {
          title: 'Out for Local Delivery',
          desc: 'Courier rider is currently in your neighborhood bringing your elegant Aadab parcel.',
          sub: 'Please keep your phone active for delivery verification',
          icon: Truck
        };
      case 'Delivered':
        return {
          title: 'Delivered Successfully',
          desc: 'Delivered and signed at your home address. Shukriya for choosing Aadab boutique.',
          sub: 'Thank you for supporting modern modest fashion',
          icon: Home
        };
    }
  };

  const stepsList: Order['trackingStatus'][] = ['Placed', 'Processed', 'Shipped', 'Out for Delivery', 'Delivered'];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 md:py-12">
      {/* Search Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-stone-900 uppercase mb-3">
          Track your Order
</h2>
        <p className="text-stone-500 text-sm font-light">
          Enter your unique 7-digit Order Tracking ID (e.g., AD-10294) to view your shipment timeline and real-time status updates.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-white border border-stone-200/80 rounded-2xl shadow-xs p-6 mb-8 max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-4 text-stone-400" />
            <input
              type="text"
              placeholder="e.g. AD-10294"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack(searchId)}
              className="w-full pl-11 pr-4 py-3.5 border border-stone-200 bg-stone-50 rounded-full text-sm font-mono tracking-wider focus:outline-hidden focus:ring-1 focus:ring-stone-500 focus:bg-white transition-all uppercase"
            />
          </div>
          <button
            onClick={() => handleTrack(searchId)}
            className="px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white font-sans font-medium uppercase tracking-widest text-xs rounded-full transition-colors cursor-pointer shrink-0 shadow-sm"
          >
            Track Details
          </button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-red-50 border border-red-100 text-red-700 text-xs rounded-lg"
          >
            {error}
          </motion.div>
        )}

        {/* Quick Demo Selector */}
        <div className="mt-5 pt-5 border-t border-stone-100">
          <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-stone-400 block mb-2">
            Click a preset demo code to test instantly:
          </span>
          <div className="flex flex-wrap gap-2">
            {DEMO_ORDERS.map(demo => (
              <button
                key={demo.id}
                onClick={() => {
                  setSearchId(demo.id);
                  handleTrack(demo.id);
                }}
                className={`px-3 py-1.5 border rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
                  searchId.toUpperCase() === demo.id.toUpperCase()
                    ? 'border-stone-900 bg-stone-950 text-white font-semibold shadow-xs'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                }`}
              >
                {demo.id}
                <span className={`text-[9px] px-1 py-0.5 rounded-sm font-sans uppercase font-semibold ${
                  demo.trackingStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                  demo.trackingStatus === 'Shipped' ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {demo.trackingStatus}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tracking Visualization */}
      <AnimatePresence mode="wait">
        {trackedOrder ? (
          <motion.div
            key={trackedOrder.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white border border-stone-200/80 rounded-2xl shadow-xs overflow-hidden"
          >
            {/* Header info bar */}
            <div className="bg-stone-50 px-6 py-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-sans tracking-widest text-stone-400">Tracked Shipment</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <h3 className="font-mono text-lg font-bold text-stone-900">{trackedOrder.id}</h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-sans uppercase font-semibold ${
                    trackedOrder.trackingStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                    trackedOrder.trackingStatus === 'Shipped' ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {trackedOrder.trackingStatus}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:text-right">
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-stone-400 block">Deliver To</span>
                  <span className="text-sm font-medium text-stone-900">{trackedOrder.customerInfo.name}</span>
                </div>
                <div className="h-8 w-[1px] bg-stone-200 hidden sm:block"></div>
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-stone-400 block">Location</span>
                  <span className="text-sm font-medium text-stone-900 flex items-center gap-1">
                    <MapPin size={12} className="text-stone-400" />
                    {trackedOrder.customerInfo.city}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Simulation Controller */}
            <div className="bg-amber-50/50 border-b border-stone-100 px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Info size={14} className="text-amber-700 shrink-0" />
                <p className="text-[11px] text-amber-800">
                  <b>Interactive Sandbox Mode:</b> You can simulate real-time logistics and courier transport.
                </p>
              </div>
              <button
                onClick={advanceTrackingStatus}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-sans text-[10px] font-semibold uppercase tracking-wider rounded-md flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
              >
                <Play size={10} className="fill-white" />
                Advance Courier Status
              </button>
            </div>

            {/* Steps Vertical Timeline */}
            <div className="p-6 md:p-8">
              <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 before:sm:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-stone-100">
                {stepsList.map((step) => {
                  const status = getStepStatus(step);
                  const details = getStepDetails(step);
                  if (!details) return null;
                  const StepIcon = details.icon;

                  return (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: status === 'pending' ? 0.4 : 1 }}
                      className="relative"
                    >
                      {/* Step Indicator Dot */}
                      <span className={`absolute -left-[29px] sm:-left-[33px] top-1.5 flex items-center justify-center rounded-full w-5 h-5 sm:w-6 sm:h-6 ring-4 ring-white transition-all duration-300 ${
                        status === 'completed'
                          ? 'bg-emerald-600 text-white'
                          : status === 'active'
                          ? 'bg-stone-900 text-white animate-pulse'
                          : 'bg-stone-100 text-stone-400'
                      }`}>
                        {status === 'completed' ? (
                          <Check size={12} className="stroke-[3]" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        )}
                      </span>

                      {/* Content Card */}
                      <div className={`p-4 sm:p-5 rounded-xl border transition-all duration-300 ${
                        status === 'active'
                          ? 'bg-stone-50/50 border-stone-300 shadow-xs'
                          : 'border-stone-100'
                      }`}>
                        <div className="flex items-start gap-3.5">
                          <div className={`p-2 rounded-lg ${
                            status === 'completed' ? 'bg-emerald-50 text-emerald-700' :
                            status === 'active' ? 'bg-stone-900 text-white' : 'bg-stone-50 text-stone-400'
                          }`}>
                            <StepIcon size={16} />
                          </div>
                          <div>
                            <h4 className={`font-serif text-base sm:text-lg font-medium ${
                              status === 'active' ? 'text-stone-900' : 'text-stone-800'
                            }`}>
                              {details.title}
                            </h4>
                            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                              {details.desc}
                            </p>
                            <span className="text-[10px] text-stone-400 block mt-2 tracking-wide font-sans italic">
                              {details.sub}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Courier Details Footer */}
            <div className="bg-stone-50 px-6 py-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span>Standard delivery tracking provided by Aadab Courier Network</span>
              <span className="font-mono">{trackedOrder.date}</span>
            </div>
          </motion.div>
        ) : (
          <div className="text-center p-12 bg-white border border-dashed border-stone-200 rounded-2xl">
            <Package size={48} className="mx-auto text-stone-300 mb-3" />
            <p className="text-stone-500 text-sm font-light">
              No active tracking search. Enter an Order ID above or select a preset demo tracking code to view the live timeline.
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
