import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Ticket, Star, Download, Share2, Music } from 'lucide-react';

const DigitalTicket = ({ booking, onClose }) => {
  if (!booking) return null;

  const { showtimeId, seats, totalAmount, _id } = booking;
  const movie = showtimeId?.movie;
  const theater = showtimeId?.theater;
  const qrData = `MOVIE-MATRIX-${_id}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}&color=b91c1c`;

  const handleDownload = () => {
    window.print();
  };

  const openSpotify = () => {
    if (movie?.spotifyPlaylistUrl) {
      window.open(movie.spotifyPlaylistUrl, '_blank');
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto p-4 md:p-8">
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 w-full justify-center md:justify-end no-print">
        {movie?.spotifyPlaylistUrl && (
          <button 
            onClick={openSpotify}
            className="flex items-center gap-2 bg-[#1DB954] text-white px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-[#1DB954]/20 hover:scale-105 transition-all active:scale-95"
          >
            <Music size={16} /> Soundtrack
          </button>
        )}
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] border border-gray-200 shadow-sm hover:border-red-600 transition-all active:scale-95"
        >
          <Download size={16} /> Save Image
        </button>
        <button 
          className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl hover:bg-red-700 transition-all active:scale-95"
        >
          <Share2 size={16} /> Share
        </button>
      </div>

      {/* The Ticket Itself */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full bg-white rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col md:flex-row border border-gray-100 print:shadow-none print:border-none"
      >
        {/* Left Side: Movie & Details */}
        <div className="flex-1 p-8 md:p-12 space-y-8 relative overflow-hidden">
          {/* Background Decorative Element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
          
          <div className="flex items-start justify-between relative z-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-1 bg-red-600 rounded-full"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-600">Imperial Admission</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-gray-950 uppercase italic tracking-tighter leading-[0.9]">
                {movie?.title || "CINEMATIC EVENT"}
              </h2>
            </div>
            <div className="flex flex-col items-end">
               <div className="flex gap-1 text-amber-500 mb-2">
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
               </div>
               <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Premium Tier</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10 pt-4">
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Venue & Theater</p>
                <div className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase">
                  <MapPin size={16} className="text-red-600" />
                  {theater?.name || "BROADWAY CINEMAS"}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Date of Event</p>
                <div className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase">
                  <Calendar size={16} className="text-red-600" />
                  {new Date(showtimeId?.time).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Showtime</p>
                <div className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase">
                  <Clock size={16} className="text-red-600" />
                  {new Date(showtimeId?.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Secured Coordinates</p>
                <div className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase">
                  <Ticket size={16} className="text-red-600" />
                  {seats?.join(', ') || "A1, A2"}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Transaction Identity</p>
              <p className="text-xs font-black text-gray-900 uppercase tracking-widest">MTX-{_id?.slice(-8).toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Imperial Payment</p>
              <p className="text-2xl font-black text-red-600 tracking-tighter italic">₹{totalAmount?.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Perforation Line (Visual) */}
        <div className="hidden md:flex flex-col items-center justify-between py-4 relative">
          <div className="w-8 h-8 bg-gray-50 rounded-full -mt-8 border-b border-gray-100"></div>
          <div className="flex-1 border-l-2 border-dashed border-gray-200 my-4"></div>
          <div className="w-8 h-8 bg-gray-50 rounded-full -mb-8 border-t border-gray-100"></div>
        </div>

        {/* Right Side: QR Code & Validation */}
        <div className="w-full md:w-80 bg-gray-50/50 p-8 md:p-12 flex flex-col items-center justify-center space-y-8 border-t md:border-t-0 md:border-l border-gray-100">
           <div className="text-center">
             <p className="text-[10px] font-black text-gray-950 uppercase tracking-[0.4em] mb-2">Hall Access</p>
             <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Scan at Entry Portal</p>
           </div>
           
           <div className="relative group">
              <div className="absolute -inset-4 bg-red-600/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="w-48 h-48 bg-white p-4 rounded-3xl shadow-xl border border-gray-200 relative z-10">
                <img src={qrUrl} alt="QR Code" className="w-full h-full object-contain" />
              </div>
           </div>

           <div className="space-y-4 w-full">
              <div className="flex items-center justify-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Validated Session</span>
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-2xl text-center">
                 <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Gate Entry Code</p>
                 <p className="text-lg font-black text-gray-950 tracking-[0.5em]">{_id?.slice(-4).toUpperCase()}</p>
              </div>
           </div>
        </div>

        {/* Cinematic Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-red-600"></div>
      </motion.div>

      <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em] text-center max-w-md no-print leading-relaxed">
        Present this digital pass at the Broadway Cinemas concierge for hall admission and gourmet lounge access.
      </p>
    </div>
  );
};

export default DigitalTicket;
