import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MapPin, Clock, Calendar, ChevronRight, Film, Star, Loader2, AlertCircle } from 'lucide-react';

const TheatreSelection = () => {
  const navigate = useNavigate();
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [theatreGroups, setTheatreGroups] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // 1. Fetch Movie Details first to ensure we show the header
        const movieRes = await fetch('/api/admin/movies');
        const allMovies = await movieRes.json();
        const foundMovie = allMovies.find(m => m._id === movieId);
        
        if (foundMovie) {
          setMovie(foundMovie);
        } else {
          throw new Error("Movie not found in database");
        }

        // 2. Fetch Showtimes for this movie
        const showtimeRes = await fetch(`/api/showtimes/movie/${movieId}`);
        const data = await showtimeRes.json();
        
        if (data.length > 0) {
          // Group showtimes by theater
          const groups = data.reduce((acc, st) => {
            const theatreId = st.theater?._id;
            if (!theatreId) return acc;
            
            if (!acc[theatreId]) {
              acc[theatreId] = {
                details: st.theater,
                shows: []
              };
            }
            acc[theatreId].shows.push(st);
            return acc;
          }, {});
          
          setTheatreGroups(groups);
        } else {
          setTheatreGroups({});
        }
      } catch (error) {
        console.error('Error fetching theatre data:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [movieId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-red-600" size={48} />
        <p className="text-xs font-black uppercase tracking-[0.5em] text-gray-400">Loading Venues</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-10 text-center">
        <AlertCircle className="text-red-600 mb-6" size={64} />
        <h2 className="text-2xl font-black text-gray-900 uppercase italic">Error Loading Movie</h2>
        <p className="text-gray-500 mt-2 max-w-xs font-bold">{error || "The selected movie could not be found."}</p>
        <button onClick={() => navigate('/')} className="mt-8 bg-gray-950 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest">Back to Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-red-600/10">
      {/* Header / Movie Hero Mini */}
      <div className="relative h-[35vh] w-full overflow-hidden flex items-end pb-12 bg-white border-b border-gray-200">
        <div className="absolute inset-0 bg-[#fef2f2]/30">
          <div className="absolute top-1/4 left-1/2 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[120px] -translate-x-1/2" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-4 border-b border-gray-100">
            <div className="space-y-4 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <div className="w-10 h-1 bg-red-600 rounded-full"></div>
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-red-600">Currently Playing</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-gray-950 tracking-tighter uppercase leading-none italic">{movie.title}</h1>
              <div className="flex items-center justify-center md:justify-start gap-6 font-bold">
                 <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                   <Film size={14} className="text-red-600" />
                   <span>{movie.genre}</span>
                 </div>
                 <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest border-l border-gray-200 pl-6">
                   <Clock size={14} className="text-red-600" />
                   <span>{movie.durationMins} mins</span>
                 </div>
                 <div className="flex items-center gap-2 text-[10px] text-amber-600 uppercase tracking-widest border-l border-gray-200 pl-6">
                   <Star size={14} fill="currentColor" />
                   <span>9.0 Rating</span>
                 </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 p-5 rounded-3xl flex items-center gap-4 group hover:border-red-600/20 transition-all duration-500 cursor-pointer shadow-sm mx-auto md:mx-0">
               <div className="bg-red-50 p-3 rounded-2xl text-red-600 group-hover:scale-110 transition-transform">
                 <MapPin size={22} />
               </div>
               <div>
                  <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Active Precinct</p>
                  <p className="text-sm font-black text-gray-900">📍 Coimbatore, TN</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Theatre Selection List */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 border-b border-gray-200 pb-8 gap-6">
           <div className="flex items-center gap-6">
              <h2 className="text-3xl font-black tracking-tight uppercase text-gray-950 decoration-red-600 decoration-4 underline-offset-8">Select Venue</h2>
              <div className="h-6 w-px bg-gray-200 hidden md:block"></div>
              <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-400 font-bold">
                <Calendar size={18} className="text-red-600" />
                Live Schedule
              </div>
           </div>
        </div>

        {Object.keys(theatreGroups).length > 0 ? (
          <div className="grid grid-cols-1 gap-8">
            {Object.values(theatreGroups).map((group) => (
              <div 
                key={group.details?._id} 
                className="group bg-white border border-gray-200 rounded-[40px] p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-10 hover:border-red-600/30 hover:shadow-2xl hover:shadow-gray-900/5 transition-all duration-500 shadow-md"
              >
                <div className="flex items-center gap-8">
                  <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center border border-gray-100 group-hover:scale-105 transition-all duration-500">
                     <Film size={32} className="text-gray-300 group-hover:text-red-600 transition-colors" />
                  </div>
                  <div>
                     <h3 className="text-2xl font-black tracking-tight text-gray-950 mb-2 group-hover:text-red-600 transition-colors">{group.details?.name || 'Venue'}</h3>
                     <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-400 font-bold">
                       <span className="flex items-center gap-1.5"><MapPin size={12} className="text-gray-400" /> {group.details?.location}</span>
                       <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                       <span className="text-amber-600">PREMIUM AUDIO | 4K</span>
                     </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  {group.shows.map((show) => (
                    <button
                      key={show._id}
                      onClick={() => navigate(`/book/${show._id}`)}
                      className="px-8 py-4 bg-white border border-gray-200 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 hover:border-amber-600 hover:text-amber-600 hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-1 active:scale-95 shadow-sm"
                    >
                      <div className="flex flex-col items-center">
                        <span>{new Date(show.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span className="text-[8px] mt-1 text-gray-400">₹{show.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[40px] border border-gray-200">
            <Film className="mx-auto text-gray-200 mb-4" size={64} />
            <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest">No Shows Found</h3>
            <p className="text-sm text-gray-300 font-bold mt-2">There are currently no scheduled shows for this film in any theater.</p>
            <button onClick={() => navigate('/admin')} className="mt-8 text-red-600 font-black uppercase text-[10px] tracking-widest border-b-2 border-red-600 pb-1">Go to Admin to add screens</button>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="py-20 text-center border-t border-gray-200 mt-12 bg-white">
         <div className="bg-red-600 w-12 h-1 mx-auto mb-8 rounded-full"></div>
         <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">Imperial Cinema Collective — Cinema of Excellence</p>
      </footer>
    </div>
  );
};

export default TheatreSelection;
