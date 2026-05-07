import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SeatMap3D from '../components/SeatMap3D';
import CheckoutModal from '../components/CheckoutModal';
import { useAuth } from '../context/AuthContext';
import { Ticket, ShoppingCart, Film, ArrowRight } from 'lucide-react';

const SeatSelection = () => {
  const [seats, setSeats] = useState([]);
  const [showtime, setShowtime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showtimeId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleVerifyReservation = () => {
    if (currentUser) {
      setIsModalOpen(true);
    } else {
      navigate('/login');
    }
  };
  
  useEffect(() => {
    const fetchShowtime = async () => {
      try {
        const res = await fetch(`/api/showtimes/${showtimeId}`);
        const data = await res.json();
        if (data) {
          setShowtime(data);
          setSeats(data.seats);
        } else {
          throw new Error("No data returned");
        }
      } catch (err) {
        console.error('Failed to fetch showtime, using mock data fallback', err);
        const INITIAL_SEATS = [
          ...Array.from({ length: 60 }).map((_, i) => ({
            id: `${String.fromCharCode(65 + Math.floor(i / 10))}${i % 10 + 1}`,
            x: i % 10,
            y: Math.floor(i / 10),
            status: 'available'
          }))
        ];
        setShowtime({ price: 850, hall: 'Broadway Cinemas: Hall 04' });
        setSeats(INITIAL_SEATS);
      } finally {
        setLoading(false);
      }
    };
    fetchShowtime();
  }, []);
  
  const selectedSeats = seats.filter(s => s.status === 'selected');
  const pricePerSeat = showtime ? showtime.price : 850;
  const systemPremium = 0;
  const totalPrice = selectedSeats.length * pricePerSeat;

  const toggleSeat = (id) => {
    setSeats(prev => prev.map(seat => {
      if (seat.id === id) {
        if (seat.status === 'available') return { ...seat, status: 'selected' };
        if (seat.status === 'selected') return { ...seat, status: 'available' };
      }
      return seat;
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-red-700 animate-pulse text-xl font-bold">Loading Imperial Setup...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-700/30 selection:text-red-700">
      <main className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          
          {/* Left: 3D Seat Map Section */}
          <div className="lg:col-span-3 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-4 border-b border-gray-200">
              <div>
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-1 bg-red-700 rounded-full"></div>
                   <span className="text-[11px] font-extrabold uppercase tracking-[0.4em] text-red-700">Imperial Premiere</span>
                </div>
                <h1 className="text-6xl font-extrabold text-gray-900 tracking-tight leading-[0.9] uppercase italic">
                  {showtime?.movie?.title || 'Movie Data Pending'}
                </h1>
                <div className="flex items-center gap-4 mt-6">
                   <p className="text-gray-500 font-bold text-[10px] tracking-widest uppercase">Visual Mastery in 70MM IMAX</p>
                   <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                   <p className="text-gray-500 font-bold text-[10px] uppercase underline underline-offset-4 decoration-amber-500/30 tracking-widest">
                     {showtime?.theater?.name || 'Broadway Cinemas'} : {showtime?.theater?.screens?.find(s => s._id === showtime.screenId)?.name || 'Screen'}
                   </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Experience</span>
                   <span className="text-sm font-extrabold text-gray-900 tracking-tight uppercase">DOLBY ATMOS 3D</span>
                </div>
                <div className="h-10 w-px bg-gray-200"></div>
                <div className="bg-red-700 text-white px-6 py-4 rounded-xl shadow-[0_0_15px_rgba(185,28,28,0.2)] flex items-center gap-3">
                  <Ticket size={20} />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]">Imperial VIP</span>
                </div>
              </div>
            </div>

            <div className="relative group bg-gray-50 rounded-xl p-8 border border-gray-200 shadow-sm overflow-hidden transition-all duration-500 hover:ring-2 hover:ring-amber-500/50">
               <div className="absolute -inset-4 bg-gradient-to-r from-red-700/5 to-amber-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
               <SeatMap3D seats={seats} onSeatToggle={toggleSeat} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 hover:border-red-700/50 transition-all duration-500">
                    <h3 className="text-[10px] font-extrabold text-red-700 uppercase tracking-widest mb-4">Tactile Navigation</h3>
                    <p className="text-xs font-normal text-gray-600 leading-relaxed uppercase tracking-wider">Engage with our immersive 3D spatial interface. Click to secure your coordinate.</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 hover:border-red-700/50 transition-all duration-500">
                    <h3 className="text-[10px] font-extrabold text-red-700 uppercase tracking-widest mb-4">Elite Residency</h3>
                    <p className="text-xs font-normal text-gray-600 leading-relaxed uppercase tracking-wider">Red denotes personal selection. Gray indicates available reservations.</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 hover:border-red-700/50 transition-all duration-500">
                    <h3 className="text-[10px] font-extrabold text-red-700 uppercase tracking-widest mb-4">Refined Service</h3>
                    <p className="text-xs font-normal text-gray-600 leading-relaxed uppercase tracking-wider">VIP Tier bookings include gourmet lounge access and in-theater concierge.</p>
                </div>
            </div>
          </div>

          {/* Right: Reservation Summary */}
          <div className="space-y-10">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-10 sticky top-36 shadow-[0_0_40px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight uppercase">Summary</h2>
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-200 text-amber-500">
                   <Ticket size={24} />
                </div>
              </div>
              
              {selectedSeats.length === 0 ? (
                <div className="py-24 text-center space-y-8">
                  <div className="w-24 h-24 bg-white text-gray-300 rounded-full flex items-center justify-center mx-auto border-8 border-gray-50 shadow-inner">
                    <Film size={44} />
                  </div>
                  <div className="space-y-3">
                    <p className="text-gray-500 font-extrabold uppercase text-[10px] tracking-[0.3em]">Selection Required</p>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest px-6 leading-relaxed">Map your journey to continue.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-10">
                  <div className="space-y-6">
                    <span className="text-[10px] font-extrabold text-gray-500 uppercase tracking-[0.3em]">Coordinates</span>
                    <div className="flex flex-wrap gap-3">
                      {selectedSeats.map(seat => (
                        <div key={seat.id} className="bg-white text-gray-900 border border-gray-200 px-5 py-2.5 rounded-lg text-[10px] font-bold group hover:border-amber-500 transition-colors uppercase tracking-widest">
                          {seat.id}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-5 pt-10 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest decoration-gray-300 underline decoration-2 underline-offset-4">Imperial Seats</span>
                      <span className="font-extrabold text-gray-900 text-sm tracking-tight">₹{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">System Premium</span>
                      <span className="font-extrabold text-amber-500 text-sm tracking-tight">₹{systemPremium.toFixed(2)}</span>
                    </div>
                    <div className="h-px bg-gray-200 my-6" />
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-extrabold text-red-700 uppercase pb-2 tracking-[0.2em]">Total Due</span>
                      <span className="text-3xl font-extrabold text-gray-900 tracking-tight italic leading-none">₹{(totalPrice + systemPremium).toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleVerifyReservation}
                    className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-900/50 flex items-center justify-center gap-4 group active:scale-95 active:translate-y-0 mt-4"
                  >
                    <span className="uppercase tracking-[0.3em] text-[10px]">Verify Reservation</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <CheckoutModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedSeats={selectedSeats}
        pricePerSeat={pricePerSeat}
        showtimeId={showtime?._id}
        showtimeData={showtime}
      />

      {/* Mobile Sticky Booking Bar */}
      {selectedSeats.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 animate-in slide-in-from-bottom duration-300">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Total Due</p>
              <p className="text-xl font-black text-gray-900 italic">₹{totalPrice.toFixed(2)}</p>
            </div>
            <button 
              onClick={handleVerifyReservation}
              className="flex-1 bg-red-700 text-white font-bold py-4 rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-red-700/20"
            >
              Verify ({selectedSeats.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatSelection;
