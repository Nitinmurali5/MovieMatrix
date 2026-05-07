import React, { useState } from 'react';
import { Coffee, Pizza, Wine, Star, Crown, ShieldCheck, ChevronRight, Clock, MapPin, Trash2, ShoppingBag, Check, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const MENU_ITEMS = [
  { id: 1, name: 'Truffle Glazed Popcorn', category: 'Snacks', price: 450, icon: <Star className="text-amber-600" />, desc: 'Hand-tossed in white truffle oil and sea salt.' },
  { id: 2, name: 'Artisan Wagyu Sliders', category: 'Main', price: 1200, icon: <Pizza className="text-amber-600" />, desc: 'Three mini sliders with caramelized onions and brioche.' },
  { id: 3, name: 'Vintage Reserve Soda', category: 'Drinks', price: 350, icon: <Wine className="text-amber-600" />, desc: 'Small-batch crafted vanilla and cherry blend.' },
  { id: 4, name: 'Gold Leaf Macarons', category: 'Dessert', price: 850, icon: <Crown className="text-amber-600" />, desc: 'Box of 6 French macarons with 24K edible gold.' },
  { id: 5, name: 'Blue Mountain Coffee', category: 'Drinks', price: 550, icon: <Coffee className="text-amber-600" />, desc: 'Freshly pressed Jamaican premium roast.' },
  { id: 6, name: 'Lobster Crostini', category: 'Snacks', price: 950, icon: <Star className="text-amber-600" />, desc: 'Poached lobster tail on toasted sourdough with dill.' }
];

const ExclusiveLounge = () => {
  const { currentUser } = useAuth();
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [isOrdered, setIsOrdered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderDate, setOrderDate] = useState(new Date().toISOString().split('T')[0]);
  
  const categories = ['All', 'Snacks', 'Main', 'Drinks', 'Dessert'];
  const filteredMenu = activeCategory === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(item => item.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (!currentUser) {
      alert('Please login to place an order.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/bookings/lounge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser._id,
          snacks: cart.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
          totalAmount,
          date: orderDate
        })
      });

      if (res.ok) {
        setIsOrdered(true);
        setTimeout(() => {
          setIsOrdered(false);
          setCart([]);
        }, 3000);
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to place order.');
      }
    } catch (err) {
      console.error('Lounge Order Error:', err);
      alert('Network error. Could not place order.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-amber-600/10 selection:text-amber-700">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden border-b border-gray-100 bg-gray-50">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 scale-105 animate-pulse transition-all duration-[5000ms]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center space-y-4 md:space-y-6 px-6"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-amber-50 border border-amber-100 rounded-full mb-4">
             <Crown className="text-amber-600" size={18} />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600">Member Exclusive</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.9] text-gray-950">
            The <span className="text-amber-600">Imperial</span> <br /> Lounge
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto text-[10px] md:text-xs font-black uppercase tracking-[0.3em] leading-relaxed">
            Experience culinary mastery and private luxury designed for the elite.
          </p>
        </motion.div>
      </section>

      <main className="max-w-7xl mx-auto px-6 sm:px-10 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Left: Gourmet Menu */}
          <div className="lg:col-span-2 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-8">
              <div className="space-y-1">
                <h2 className="text-3xl font-black uppercase tracking-tight italic text-gray-950">Gourmet Selection</h2>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Artisan Crafted • In-Seat Service</p>
              </div>
              <div className="flex overflow-x-auto no-scrollbar gap-2 p-1.5 bg-gray-50 rounded-2xl border border-gray-200">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-gray-400 hover:text-gray-900'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredMenu.map(item => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={item.id}
                    className="group bg-white border border-gray-100 rounded-[40px] p-8 hover:border-amber-600/30 hover:shadow-2xl hover:shadow-gray-900/5 transition-all duration-500 flex flex-col justify-between shadow-sm"
                  >
                    <div className="space-y-6">
                      <div className="flex justify-between items-start">
                        <div className="p-4 bg-amber-50 rounded-2xl text-amber-600 group-hover:scale-110 transition-transform duration-500">
                          {item.icon}
                        </div>
                        <span className="text-2xl font-black text-gray-950 tracking-tighter italic">₹{item.price}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-black uppercase tracking-tight text-gray-900 group-hover:text-amber-600 transition-colors">{item.name}</h3>
                        <p className="text-[11px] text-gray-400 font-bold leading-relaxed mt-3 uppercase tracking-wider line-clamp-2">{item.desc}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => addToCart(item)}
                      className="mt-10 w-full py-5 bg-gray-50 hover:bg-amber-600 hover:text-white border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 text-gray-900 flex items-center justify-center gap-3 group/btn"
                    >
                      Add to Selection
                      <ShoppingBag size={14} className="group-hover/btn:rotate-12 transition-transform" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Order Summary / Membership */}
          <div className="space-y-10">
            <div className="bg-white border border-gray-100 rounded-[40px] p-8 md:p-10 sticky top-36 shadow-2xl space-y-10 shadow-gray-900/5 overflow-hidden">
              
              {isOrdered ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border border-green-100 shadow-inner">
                    <Check size={40} />
                  </div>
                  <h3 className="text-2xl font-black uppercase italic tracking-tight">Order Placed</h3>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Enjoy your gourmet treats</p>
                </motion.div>
              ) : cart.length > 0 ? (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black uppercase tracking-tight italic">Your Order</h3>
                    <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full uppercase tracking-widest">{cart.length} Items</span>
                  </div>

                  {/* Date Picker */}
                  <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl space-y-3">
                    <label className="text-[9px] font-black text-amber-700 uppercase tracking-widest flex items-center gap-2">
                       <Calendar size={12} /> Select Pickup/Service Date
                    </label>
                    <input 
                      type="date" 
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-white border border-amber-200 p-3 rounded-xl text-xs font-bold text-gray-900 focus:border-amber-600 outline-none"
                      value={orderDate}
                      onChange={(e) => setOrderDate(e.target.value)}
                    />
                  </div>

                  <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
                    <AnimatePresence mode="popLayout">
                      {cart.map(item => (
                        <motion.div 
                          layout
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -20, opacity: 0 }}
                          key={item.id} 
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-amber-200 transition-all"
                        >
                          <div>
                            <p className="text-[11px] font-black text-gray-950 uppercase tracking-tight">{item.name}</p>
                            <p className="text-[9px] font-black text-amber-600 mt-1 uppercase tracking-widest">₹{item.price} × {item.quantity}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <div className="pt-6 border-t border-gray-100 space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</span>
                      <span className="text-3xl font-black text-gray-950 tracking-tighter italic">₹{totalAmount}</span>
                    </div>
                    <button 
                      onClick={handleCheckout}
                      disabled={isSubmitting}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] transition-all shadow-xl shadow-amber-600/20 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Processing...' : 'Complete Order'}
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mx-auto border border-amber-100 shadow-inner">
                      <ShieldCheck className="text-amber-600" size={36} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black uppercase tracking-tight italic text-gray-950">Tier Status</h3>
                      <p className="text-[10px] font-black text-amber-600 uppercase tracking-[0.4em] mt-1">Imperial Platinum</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Priority Booking', icon: <Clock size={16} /> },
                      { label: 'Lounge Access', icon: <MapPin size={16} /> },
                      { label: 'Complimentary Valet', icon: <ShieldCheck size={16} /> }
                    ].map((perk, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-amber-600/30 hover:bg-white transition-all cursor-pointer group">
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-500 group-hover:text-gray-950 transition-colors">{perk.label}</span>
                        <div className="text-amber-600">{perk.icon}</div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gray-950 hover:bg-gray-900 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] transition-all shadow-xl shadow-gray-950/20 active:scale-95">
                    Manage Membership
                  </button>
                </>
              )}
            </div>
          </div>

        </div>
      </main>

      {/* Mobile Sticky Order Bar */}
      {cart.length > 0 && !isOrdered && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6 z-50 animate-in slide-in-from-bottom duration-300">
           <div className="flex items-center justify-between gap-6">
              <div>
                 <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Gourmet Total</p>
                 <p className="text-2xl font-black text-gray-950 italic tracking-tighter">₹{totalAmount}</p>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="flex-1 bg-amber-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-amber-600/20 active:scale-95 disabled:opacity-50"
              >
                 {isSubmitting ? '...' : `Order (${cart.length})`}
              </button>
           </div>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="py-24 text-center border-t border-gray-100 bg-white">
         <div className="w-12 h-1 bg-amber-600 mx-auto mb-8 rounded-full"></div>
         <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.6em]">The Imperial Collective • Est. 2024</p>
      </footer>
    </div>
  );
};

export default ExclusiveLounge;
