import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Film, ChevronLeft, Search } from 'lucide-react';

const AllMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch('/api/admin/movies');
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-red-600 transition-colors uppercase tracking-widest mb-4">
              <ChevronLeft size={16} />
              Back to Home
            </Link>
            <h1 className="text-5xl font-black tracking-tight text-gray-950 uppercase italic">Cinematic Library</h1>
            <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em]">The Complete Collection • Admin Verified</p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search movies..."
              className="w-full bg-white border border-gray-200 pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all font-bold text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-gray-200 rounded-[32px] animate-pulse"></div>
            ))}
          </div>
        ) : filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-8 gap-y-12">
            {filteredMovies.map((movie) => (
              <Link 
                key={movie._id} 
                to={`/movie/${movie._id}`}
                className="group flex flex-col h-full bg-white rounded-[32px] p-3 border border-gray-100 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative aspect-[2/3] rounded-[28px] overflow-hidden mb-5 bg-gray-100 shadow-inner">
                  <img 
                    src={movie.posterUrl || `https://via.placeholder.com/400x600?text=${movie.title}`} 
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-xl flex items-center gap-1 shadow-sm border border-gray-200">
                    <Star size={12} className="text-amber-600" fill="currentColor" />
                    <span className="text-[10px] font-black text-gray-950">New</span>
                  </div>
                </div>
                
                <div className="px-2 flex-grow space-y-1.5">
                  <h3 className="text-sm font-black text-gray-950 uppercase tracking-tight line-clamp-1 group-hover:text-red-600 transition-colors">{movie.title}</h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">{movie.genre || 'Action'}</p>
                  
                  <div className="flex items-center gap-4 py-2 border-y border-gray-50">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
                      <Clock size={12} />
                      {movie.durationMins} mins
                    </div>
                  </div>
                </div>

                <div className="p-2 pt-4 mt-auto">
                  <button className="w-full bg-red-600 group-hover:bg-red-700 text-white py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95">
                    View Shows
                  </button>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[40px] border border-gray-200">
            <Film className="mx-auto text-gray-200 mb-4" size={64} />
            <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest">No movies found</h3>
            <p className="text-sm text-gray-300 font-bold mt-2">Try adjusting your search or check back later</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllMovies;
