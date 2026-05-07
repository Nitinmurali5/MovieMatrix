import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, Calendar, MapPin, Trash2, Clock, ChevronRight, Layout, User, Pizza, Coffee, Wine, Star, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DigitalTicket from '../components/DigitalTicket';

const UserDashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    fetchBookings();
  }, [currentUser, navigate]);

  const fetchBookings = async () => {
    try {
      const res = await fetch(`/api/bookings/user/${currentUser._id}`);
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this reservation? This action will release your seats.')) return;
    
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, { method: 'DELETE' });
      if (res.ok) {
        setBookings(prev => prev.filter(b => b._id !== bookingId));
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Failed to cancel booking. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-red-700 animate-pulse font-black uppercase tracking-[0.5em]">Loading Wallet...</div>
      </div>
    );
  }

  const movieBookings = bookings.filter(b => b.type === 'movie' || !b.type);
  const loungeBookings = bookings.filter(b => b.type === 'lounge');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-1 bg-red-600 rounded-full"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-600">Member Portal</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
                Hello, <span className="text-red-600">{currentUser?.name?.split(' ')[0]}</span>
              </h1>
              <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                <User size={14} className="text-red-600" /> Account: {currentUser?.email}
              </p>
            </div>
            
            <div className="flex gap-4">
               <div className="bg-gray-50 border border-gray-200 p-6 rounded-3xl text-center min-w-[140px]">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Active Tickets</p>
                  <p className="text-3xl font-black text-gray-900">{movieBookings.length}</p>
               </div>
               <div className="bg-amber-600 border border-amber-700 p-6 rounded-3xl text-center min-w-[140px] text-white shadow-xl shadow-amber-600/20">
                  <p className="text-[9px] font-black text-white/60 uppercase tracking-widest mb-1">Lounge Credits</p>
                  <p className="text-3xl font-black">{loungeBookings.length * 100}</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 sm:px-10 -mt-10 pb-24 space-y-16">
        
        {/* Movie Reservations Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500 flex items-center gap-3">
              <Ticket size={18} className="text-red-600" /> Movie Reservations
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <AnimatePresence mode="popLayout">
              {movieBookings.length > 0 ? (
                movieBookings.map((booking) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={booking._id} 
                    className="bg-white border border-gray-200 rounded-[40px] p-8 hover:border-red-600/20 hover:shadow-2xl hover:shadow-gray-900/5 transition-all duration-500 shadow-sm"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                      <div className="flex items-center gap-8">
                        <div className="w-24 h-32 bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 shadow-inner flex-shrink-0">
                           <img 
                             src={booking.showtimeId?.movie?.posterUrl || `https://via.placeholder.com/400x600?text=${booking.showtimeId?.movie?.title}`} 
                             alt=""
                             className="w-full h-full object-cover"
                           />
                        </div>
                        <div>
                           <div className="flex items-center gap-3 mb-2">
                              <span className="text-[9px] font-black bg-red-50 text-red-600 px-3 py-1 rounded-full uppercase tracking-widest border border-red-100">Confirmed</span>
                              <span className="text-[9px] font-black bg-gray-100 text-gray-500 px-3 py-1 rounded-full uppercase tracking-widest border border-gray-200">Order #{booking._id.slice(-6).toUpperCase()}</span>
                           </div>
                           <h3 className="text-2xl font-black tracking-tight text-gray-950 mb-3 uppercase italic">{booking.showtimeId?.movie?.title}</h3>
                           <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                 <MapPin size={14} className="text-red-600" />
                                 {booking.showtimeId?.theater?.name}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                 <Calendar size={14} className="text-red-600" />
                                 {new Date(booking.showtimeId?.time).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                 <Clock size={14} className="text-red-600" />
                                 {new Date(booking.showtimeId?.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                                 <Ticket size={14} />
                                 Seats: {booking.seats.join(', ')}
                              </div>
                           </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-8 border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-8">
                         <div className="text-right hidden sm:block">
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Paid</p>
                            <p className="text-2xl font-black text-gray-900 tracking-tighter">₹{booking.totalAmount}</p>
                         </div>
                         <button 
                           onClick={() => handleCancelBooking(booking._id)}
                           className="bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-600 p-5 rounded-3xl transition-all duration-300 border border-gray-100 hover:border-red-200 group active:scale-95"
                           title="Cancel Ticket"
                         >
                            <Trash2 size={24} className="group-hover:rotate-12 transition-transform" />
                         </button>
                         <button 
                           onClick={() => setSelectedBooking(booking)}
                           className="bg-gray-950 hover:bg-gray-900 text-white px-8 py-5 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-gray-950/10 transition-all flex items-center gap-3 group active:scale-95"
                         >
                            Pass
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                         </button>
                      </div>
                    </div>

                    {/* Nested Snacks Section */}
                    {booking.snacks && booking.snacks.length > 0 && (
                      <div className="mt-8 pt-8 border-t border-gray-50 bg-gray-50/50 -mx-8 -mb-8 px-8 pb-8 rounded-b-[40px]">
                        <p className="text-[9px] font-black text-amber-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                           <Pizza size={14} /> Gourmet Refreshments Attached
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {booking.snacks.map((snack, idx) => (
                            <div key={idx} className="bg-white border border-gray-200 px-4 py-2 rounded-xl flex items-center gap-3">
                               <span className="text-[10px] font-black text-gray-950 uppercase">{snack.name}</span>
                               <span className="text-[9px] font-black bg-amber-50 text-amber-600 px-2 py-0.5 rounded-lg uppercase">×{snack.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-20 bg-white rounded-[40px] border border-gray-200 border-dashed">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">No active movie tickets</h3>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Standalone Lounge Orders Section */}
        {loungeBookings.length > 0 && (
          <section className="space-y-8">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500 flex items-center gap-3">
              <Pizza size={18} className="text-amber-600" /> Standalone Lounge Orders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loungeBookings.map((order) => (
                <div key={order._id} className="bg-white border border-gray-200 rounded-[32px] p-6 shadow-sm hover:shadow-xl transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Lounge Service</p>
                      <h4 className="text-lg font-black uppercase italic tracking-tight">Order #{order._id.slice(-6).toUpperCase()}</h4>
                    </div>
                    <div className="text-right flex flex-col items-end gap-3">
                      <div className="flex flex-col items-end">
                        <p className="text-xl font-black text-gray-900 tracking-tighter">₹{order.totalAmount}</p>
                        <p className="text-[9px] font-black text-green-600 uppercase tracking-widest">Paid</p>
                      </div>
                      <button 
                         onClick={() => handleCancelBooking(order._id)}
                         className="p-3 bg-gray-50 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl border border-gray-100 hover:border-red-100 transition-all active:scale-95"
                         title="Delete Order"
                      >
                         <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {order.snacks.map((snack, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-2xl border border-gray-100">
                        <span className="text-[10px] font-black uppercase text-gray-600">{snack.name}</span>
                        <span className="text-[10px] font-black text-gray-950">×{snack.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-gray-50 pt-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-[9px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                         <Calendar size={12} /> Scheduled: {order.date ? new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                       <Clock size={12} /> Ordered at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* Digital Pass Overlay */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBooking(null)}
              className="absolute inset-0 bg-gray-950/80 backdrop-blur-xl no-print"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl z-10"
            >
               <button 
                  onClick={() => setSelectedBooking(null)}
                  className="absolute -top-16 right-0 p-4 text-white hover:text-red-500 bg-white/10 hover:bg-white backdrop-blur-md rounded-full transition-all z-50 no-print"
                >
                  <X size={24} />
                </button>
                <DigitalTicket booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Branding */}
      <footer className="py-20 text-center bg-white border-t border-gray-100 no-print">
         <div className="bg-red-600 w-12 h-1 mx-auto mb-8 rounded-full"></div>
         <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">Imperial Cinema collective — Your Digital Wallet</p>
      </footer>

      {/* Global Print Styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .no-print { display: none !important; }
          .print-ticket, .print-ticket * { visibility: visible; }
          .print-ticket { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default UserDashboard;
