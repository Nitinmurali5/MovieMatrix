import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Play, Film, ChevronRight } from 'lucide-react';

const HomePage = () => {
  const [nowShowing, setNowShowing] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNowShowing = async () => {
      try {
        const res = await fetch('/api/showtimes');
        const showtimes = await res.json();
        
        // Extract unique movies from showtimes
        const uniqueMovies = [];
        const movieIds = new Set();
        
        showtimes.forEach(st => {
          if (st.movie && !movieIds.has(st.movie._id)) {
            movieIds.add(st.movie._id);
            uniqueMovies.push(st.movie);
          }
        });
        
        setNowShowing(uniqueMovies);
      } catch (error) {
        console.error('Error fetching showtimes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNowShowing();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-red-600">
               <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
               Now Showing
            </div>
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-gray-950 uppercase">
                Experience the <br />
                <span className="text-red-600">Grandeur</span>
              </h1>
              <p className="text-lg text-gray-500 font-bold max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Step into the visual mastery of world-class cinema. Reserve your imperial coordinate in Coimbatore's most exclusive theaters.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
               <Link to="/movies" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/20 active:scale-95 flex items-center gap-3">
                 <Play size={18} fill="currentColor" />
                 View All Shows
               </Link>
               <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 flex items-center gap-3">
                 Explore Membership
                 <ChevronRight size={18} />
               </button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
             <div className="absolute -inset-10 bg-amber-500/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>
             <div className="bg-gray-100 aspect-video rounded-[40px] shadow-2xl border-8 border-white overflow-hidden relative group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop" 
                  alt="Featured Movie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/10 transition-colors"></div>
             </div>
          </div>
        </div>
      </section>

      {/* Movie Grid Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
           <div className="space-y-2">
             <h2 className="text-4xl font-black tracking-tight text-gray-950 uppercase italic">Imperial Grid</h2>
             <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em]">Ongoing Presentations • Live Now</p>
           </div>
           <div className="flex items-center gap-4 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm">
              <Link to="/movies" className="px-6 py-2.5 bg-gray-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest">See All</Link>
              <button className="px-6 py-2.5 bg-transparent text-gray-400 hover:text-gray-900 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors font-bold">Coming Soon</button>
           </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-gray-200 rounded-[32px] animate-pulse"></div>
            ))}
          </div>
        ) : nowShowing.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-8 gap-y-12">
            {nowShowing.map((movie) => (
              <Link 
                key={movie._id} 
                to={`/movie/${movie._id}`}
                className="group flex flex-col h-full bg-white rounded-[32px] p-3 border border-gray-100 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative aspect-[2/3] rounded-[28px] overflow-hidden mb-5 bg-gray-100">
                  <img 
                    src={movie.posterUrl || `https://via.placeholder.com/400x600?text=${movie.title}`} 
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-xl flex items-center gap-1 shadow-sm border border-gray-200">
                    <Star size={12} className="text-amber-600" fill="currentColor" />
                    <span className="text-[10px] font-black text-gray-950">9.0</span>
                  </div>
                </div>
                
                <div className="px-2 flex-grow space-y-1.5">
                  <h3 className="text-sm font-black text-gray-950 uppercase tracking-tight line-clamp-1 group-hover:text-red-600 transition-colors">{movie.title}</h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">{movie.genre}</p>
                  
                  <div className="flex items-center gap-4 py-2 border-y border-gray-50">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
                      <Clock size={12} />
                      {movie.durationMins} mins
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-600/80">
                       <Film size={12} />
                       IMAX
                    </div>
                  </div>
                </div>

                <div className="p-2 pt-4 mt-auto">
                  <button className="w-full bg-red-600 group-hover:bg-red-700 text-white py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95">
                    Book Tickets
                  </button>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[40px] border border-gray-200">
            <Film className="mx-auto text-gray-200 mb-4" size={64} />
            <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest">No Shows Right Now</h3>
            <p className="text-sm text-gray-300 font-bold mt-2">The Admin hasn't scheduled any movies yet.</p>
            <Link to="/movies" className="inline-block mt-6 text-red-600 font-black uppercase text-[10px] tracking-widest border-b-2 border-red-600 pb-1">Browse All Movies</Link>
          </div>
        )}
      </section>

      {/* Stats/Badge Section */}
      <footer className="bg-white border-y border-gray-200 py-16">
         <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
               { label: 'Exhibitions', value: '14+' },
               { label: 'Members', value: '45k' },
               { label: 'Premium Screens', value: '24' },
               { label: 'Coordinates', value: 'CBE' },
            ].map((stat, i) => (
               <div key={i} className="text-center space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em]">{stat.label}</p>
                  <p className="text-4xl font-black text-gray-950 tracking-tighter italic">{stat.value}</p>
               </div>
            ))}
         </div>
      </footer>
    </div>
  );
};

export default HomePage;
