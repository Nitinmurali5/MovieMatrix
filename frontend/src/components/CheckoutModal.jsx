import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, CreditCard, Ticket, Clock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DigitalTicket from './DigitalTicket';

const CheckoutModal = ({ isOpen, onClose, selectedSeats = [], pricePerSeat = 850, showtimeId, showtimeData }) => {
  const { currentUser } = useAuth();
  const [status, setStatus] = useState('idle'); // idle, processing, success
  const [lastBooking, setLastBooking] = useState(null);
  const systemPremium = 0;
  const subtotal = selectedSeats.length * pricePerSeat;
  const total = subtotal + (selectedSeats.length > 0 ? systemPremium : 0);

  const RAZORPAY_KEY_ID = "rzp_test_SdHqHmrHMxeq3d";

  // Reset status when modal closes
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setStatus('idle');
        setLastBooking(null);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!currentUser) {
      alert('Please log in to book tickets.');
      return;
    }

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert('Razorpay SDK failed to load. Are you online?');
      return;
    }

    setStatus('processing');
    try {
      // 1. Create Razorpay Order on Backend
      const orderResponse = await fetch('/api/bookings/razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total })
      });

      if (!orderResponse.ok) throw new Error('Failed to create order');
      const order = await orderResponse.json();

      // 2. Open Razorpay Checkout
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Movie Matrix",
        description: `Booking for ${showtimeData?.movie?.title || 'Movie'}`,
        order_id: order.id,
        handler: async (response) => {
          try {
            // 3. Verify Payment and Create Booking on Success
            const bookingResponse = await fetch('/api/bookings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                userId: currentUser._id,
                showtimeId: showtimeId,
                seats: selectedSeats.map(s => s.id),
                totalAmount: total,
                paymentId: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature
              })
            });

            if (!bookingResponse.ok) throw new Error('Booking confirmation failed');
            
            const bookingData = await bookingResponse.json();
            setLastBooking({
              ...bookingData,
              showtimeId: showtimeData || bookingData.showtimeId
            });
            setStatus('success');
          } catch (err) {
            console.error('Post-Payment Error:', err);
            setStatus('idle');
            alert(`Booking Error: ${err.message}`);
          }
        },
        prefill: {
          name: currentUser.name,
          email: currentUser.email,
        },
        theme: {
          color: "#b91c1c"
        },
        modal: {
          ondismiss: () => setStatus('idle')
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error('Payment Initialization Error:', err);
      setStatus('idle');
      alert(`Payment Failed: ${err.message}`);
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', damping: 25, stiffness: 300 }
    },
    exit: { opacity: 0, y: 20, scale: 0.95 }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
          className="absolute inset-0 bg-gray-950/60 backdrop-blur-xl"
        />

        {/* Modal */}
        <motion.div
          key={status}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`relative w-full ${status === 'success' ? 'max-w-4xl' : 'max-w-md'} bg-transparent overflow-hidden`}
        >
          {status !== 'success' && (
            <div className="bg-white border border-gray-100 rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] overflow-hidden">
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-600 hover:bg-gray-50 rounded-2xl transition-all z-10"
              >
                <X size={20} />
              </button>

              <div className="p-10">
                {status === 'idle' && (
                  <>
                    <div className="flex items-center gap-5 mb-12">
                      <div className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100">
                        <Ticket size={32} />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black tracking-tight text-gray-950 uppercase italic leading-none">Checkout</h2>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mt-2">Imperial Selection</p>
                      </div>
                    </div>

                    <div className="space-y-6 mb-12">
                      <div className="bg-gray-50 rounded-[32px] p-8 border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Your Selection</span>
                           <span className="text-[9px] font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100 uppercase tracking-widest">
                             {selectedSeats.length} SEATS
                           </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selectedSeats.map(seat => (
                            <span key={seat.id} className="text-[10px] font-black bg-white border border-gray-100 text-gray-900 px-4 py-2 rounded-xl shadow-sm">
                              {seat.id}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 px-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                             <div className="w-2 h-0.5 rounded-full bg-red-600"></div>
                             Imperial Admission
                          </span>
                          <span className="font-black text-gray-950 text-sm tracking-tight">₹{subtotal.toFixed(2)}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                             <div className="w-2 h-0.5 rounded-full bg-gray-300"></div>
                             System Premium
                          </span>
                          <span className="font-black text-amber-600 text-sm tracking-tight">₹{systemPremium.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="h-px bg-gray-100 my-4" />

                      <div className="flex justify-between items-center px-2 py-1">
                        <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em]">Total Amount</span>
                        <span className="text-4xl font-black tracking-tighter text-gray-950 italic">₹{total.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={handlePayment}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-4 transition-all duration-300 active:scale-95 shadow-xl shadow-red-600/10 group"
                    >
                      <CreditCard size={20} />
                      <span className="uppercase tracking-[0.3em] text-[10px]">Confirm & Pay</span>
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </>
                )}

                {status === 'processing' && (
                  <div className="py-20 flex flex-col items-center justify-center space-y-8">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-gray-100 border-t-red-600 rounded-full animate-spin"></div>
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="absolute inset-0 flex items-center justify-center text-red-600"
                      >
                        <Clock size={24} />
                      </motion.div>
                    </div>
                    <div className="text-center space-y-3">
                      <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight italic">Processing Payment</h3>
                      <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Securing your tickets...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="flex flex-col items-center">
               <motion.div 
                 initial={{ scale: 0.9, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 className="w-full relative"
               >
                 <button 
                    onClick={onClose}
                    className="absolute -top-16 right-0 p-4 text-white hover:text-red-500 bg-white/10 hover:bg-white backdrop-blur-md rounded-full transition-all z-50 no-print"
                  >
                    <X size={24} />
                  </button>
                  
                  <div className="mb-10 text-center space-y-4 no-print">
                    <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/20 px-6 py-2 rounded-full text-green-500 mb-2">
                       <Check size={16} strokeWidth={3} />
                       <span className="text-[10px] font-black uppercase tracking-widest">Reservation Confirmed</span>
                    </div>
                    <h3 className="text-5xl font-black text-white uppercase italic tracking-tighter">Your Imperial Pass</h3>
                  </div>

                  <DigitalTicket booking={lastBooking} onClose={onClose} />
               </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CheckoutModal;
