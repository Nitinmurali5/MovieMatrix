import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Film, MapPin, Clock, DollarSign, Layout, LogOut, ChevronRight } from 'lucide-react';

const AdminDashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('movies');
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [showtimes, setShowtimes] = useState([]);

  // Form states
  const [movieForm, setMovieForm] = useState({ title: '', durationMins: '', genre: '', posterUrl: '', spotifyPlaylistUrl: '' });
  const [theaterForm, setTheaterForm] = useState({ name: '', location: '', screens: [{ name: 'Screen 1', capacity: 60 }] });
  const [showtimeForm, setShowtimeForm] = useState({ movie: '', theater: '', screenId: '', time: '', price: '' });

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
    }
    fetchData();
  }, [currentUser, navigate]);

  const fetchData = async () => {
    try {
      const movieRes = await fetch('/api/admin/movies');
      const theaterRes = await fetch('/api/admin/theaters');
      const showtimeRes = await fetch('/api/showtimes');
      
      setMovies(await movieRes.json());
      setTheaters(await theaterRes.json());
      setShowtimes(await showtimeRes.json());
    } catch (error) {
      console.error('Error fetching admin data:', error);
    }
  };

  const handleAddMovie = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/movies', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify(movieForm)
      });
      if (res.ok) {
        setMovieForm({ title: '', durationMins: '', genre: '', posterUrl: '', spotifyPlaylistUrl: '' });
        fetchData();
      }
    } catch (error) {
      console.error('Error adding movie:', error);
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    try {
      await fetch(`/api/admin/movies/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${currentUser.token}` }
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting movie:', error);
    }
  };

  const handleAddTheater = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/theaters', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify(theaterForm)
      });
      if (res.ok) {
        setTheaterForm({ name: '', location: '', screens: [{ name: 'Screen 1', capacity: 60 }] });
        fetchData();
      }
    } catch (error) {
      console.error('Error adding theater:', error);
    }
  };

  const handleDeleteTheater = async (id) => {
    if (!window.confirm('Delete this theater?')) return;
    try {
      await fetch(`/api/admin/theaters/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${currentUser.token}` }
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting theater:', error);
    }
  };

  const handleAddShowtime = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/showtimes', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify(showtimeForm)
      });
      if (res.ok) {
        setShowtimeForm({ movie: '', theater: '', screenId: '', time: '', price: '' });
        fetchData();
      }
    } catch (error) {
      console.error('Error adding showtime:', error);
    }
  };

  const handleDeleteShowtime = async (id) => {
    if (!window.confirm('Delete this showtime?')) return;
    try {
      await fetch(`/api/admin/showtimes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${currentUser.token}` }
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting showtime:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Layout className="text-red-600" /> MovieMatrix Admin
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('movies')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'movies' ? 'bg-red-50 text-red-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Film size={18} /> Manage Movies
          </button>
          <button 
            onClick={() => setActiveTab('theaters')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'theaters' ? 'bg-red-50 text-red-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <MapPin size={18} /> Manage Theaters
          </button>
          <button 
            onClick={() => setActiveTab('showtimes')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'showtimes' ? 'bg-red-50 text-red-700' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Clock size={18} /> Manage Showtimes
          </button>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-gray-900 capitalize">{activeTab} Management</h2>
          <div className="flex items-center gap-4 text-sm text-gray-600 font-medium">
            Admin: {currentUser?.name}
          </div>
        </header>

        <main className="p-8">
          {activeTab === 'movies' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-md font-bold text-gray-900 mb-4 flex items-center gap-2"><Plus size={18}/> Add New Film</h3>
                <form onSubmit={handleAddMovie} className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" placeholder="Movie Title" required 
                    className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                    value={movieForm.title} onChange={(e) => setMovieForm({...movieForm, title: e.target.value})}
                  />
                  <input 
                    type="number" placeholder="Duration (mins)" required 
                    className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                    value={movieForm.durationMins} onChange={(e) => setMovieForm({...movieForm, durationMins: e.target.value})}
                  />
                  <input 
                    type="text" placeholder="Genre" 
                    className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                    value={movieForm.genre} onChange={(e) => setMovieForm({...movieForm, genre: e.target.value})}
                  />
                  <input 
                    type="text" placeholder="Poster URL" 
                    className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                    value={movieForm.posterUrl} onChange={(e) => setMovieForm({...movieForm, posterUrl: e.target.value})}
                  />
                  <input 
                    type="text" placeholder="Spotify Playlist URL" 
                    className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                    value={movieForm.spotifyPlaylistUrl} onChange={(e) => setMovieForm({...movieForm, spotifyPlaylistUrl: e.target.value})}
                  />
                  <button type="submit" className="col-span-2 bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-all active:scale-95">Add Movie</button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {movies.map(movie => (
                  <div key={movie._id} className="bg-white p-4 rounded-lg border border-gray-200 flex justify-between items-center shadow-sm hover:border-red-200 transition-colors">
                    <div className="flex items-center gap-4">
                      {movie.posterUrl && <img src={movie.posterUrl} className="w-12 h-12 rounded object-cover border border-gray-100" alt="" />}
                      <div>
                        <h4 className="font-bold text-gray-900">{movie.title}</h4>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-gray-500">{movie.genre} • {movie.durationMins} mins</p>
                          {movie.spotifyPlaylistUrl && (
                            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Soundtrack Attached</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteMovie(movie._id)} className="text-gray-400 hover:text-red-600 transition-colors p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'theaters' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-md font-bold text-gray-900 mb-4 flex items-center gap-2"><Plus size={18}/> Add New Theater</h3>
                <form onSubmit={handleAddTheater} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="text" placeholder="Theater Name" required 
                      className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                      value={theaterForm.name} onChange={(e) => setTheaterForm({...theaterForm, name: e.target.value})}
                    />
                    <input 
                      type="text" placeholder="Location" required 
                      className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none"
                      value={theaterForm.location} onChange={(e) => setTheaterForm({...theaterForm, location: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-500 uppercase">Manage Screens</label>
                    {theaterForm.screens.map((screen, idx) => (
                      <div key={idx} className="flex gap-4">
                        <input 
                          type="text" placeholder="Screen Name (e.g. Hall 01)" required
                          className="flex-1 p-3 border border-gray-200 rounded-lg text-sm"
                          value={screen.name}
                          onChange={(e) => {
                            const newScreens = [...theaterForm.screens];
                            newScreens[idx].name = e.target.value;
                            setTheaterForm({...theaterForm, screens: newScreens});
                          }}
                        />
                        <input 
                          type="number" placeholder="Capacity" required
                          className="w-32 p-3 border border-gray-200 rounded-lg text-sm"
                          value={screen.capacity}
                          onChange={(e) => {
                            const newScreens = [...theaterForm.screens];
                            newScreens[idx].capacity = e.target.value;
                            setTheaterForm({...theaterForm, screens: newScreens});
                          }}
                        />
                      </div>
                    ))}
                    <button 
                      type="button" 
                      onClick={() => setTheaterForm({...theaterForm, screens: [...theaterForm.screens, { name: '', capacity: 60 }]})}
                      className="text-xs font-bold text-red-600 flex items-center gap-1 hover:underline"
                    >
                      <Plus size={14} /> Add Another Screen
                    </button>
                  </div>
                  
                  <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-all active:scale-95">Add Theater</button>
                </form>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {theaters.map(theater => (
                  <div key={theater._id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-gray-900">{theater.name}</h4>
                      <p className="text-sm text-gray-500">{theater.location}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {theater.screens.map(screen => (
                          <span key={screen._id} className="text-[10px] bg-gray-100 px-2.5 py-1 rounded-md text-gray-600 font-bold uppercase border border-gray-200">
                            {screen.name} ({screen.capacity} seats)
                          </span>
                        ))}
                      </div>
                    </div>
                    <button onClick={() => handleDeleteTheater(theater._id)} className="text-gray-400 hover:text-red-600 transition-colors p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'showtimes' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-md font-bold text-gray-900 mb-4 flex items-center gap-2"><Plus size={18}/> Schedule Showtime</h3>
                <form onSubmit={handleAddShowtime} className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Select Film</label>
                    <select 
                      className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none bg-white" required
                      value={showtimeForm.movie} onChange={(e) => setShowtimeForm({...showtimeForm, movie: e.target.value})}
                    >
                      <option value="">-- Choose Movie --</option>
                      {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Select Theater & Screen</label>
                    <div className="grid grid-cols-2 gap-2">
                      <select 
                        className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none bg-white" required
                        value={showtimeForm.theater} onChange={(e) => {
                          const theater = theaters.find(t => t._id === e.target.value);
                          setShowtimeForm({...showtimeForm, theater: e.target.value, screenId: theater?.screens[0]?._id || ''})
                        }}
                      >
                        <option value="">-- Theater --</option>
                        {theaters.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                      </select>
                      <select 
                        className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none bg-white" required
                        value={showtimeForm.screenId} onChange={(e) => setShowtimeForm({...showtimeForm, screenId: e.target.value})}
                      >
                        <option value="">-- Screen --</option>
                        {theaters.find(t => t._id === showtimeForm.theater)?.screens.map(s => (
                          <option key={s._id} value={s._id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Date & Time</label>
                    <input 
                      type="datetime-local" className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none" required
                      value={showtimeForm.time} onChange={(e) => setShowtimeForm({...showtimeForm, time: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Ticket Price (INR)</label>
                    <input 
                      type="number" placeholder="₹" className="p-3 border border-gray-200 rounded-lg focus:border-red-600 outline-none" required
                      value={showtimeForm.price} onChange={(e) => setShowtimeForm({...showtimeForm, price: e.target.value})}
                    />
                  </div>
                  <button type="submit" className="col-span-2 bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-all active:scale-95">Schedule Screen</button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {showtimes.map(st => (
                  <div key={st._id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex justify-between items-center hover:border-red-200 transition-colors">
                    <div className="flex items-center gap-6">
                       <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
                          <Clock size={24} />
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-900">{st.movie?.title}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                             <span className="font-medium">{st.theater?.name}</span>
                             <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                             <span>{st.theater?.screens?.find(s => s._id === st.screenId)?.name || 'Main Hall'}</span>
                             <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                             <span className="text-red-600 font-bold">{new Date(st.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex items-center gap-8">
                       <div className="text-right">
                          <div className="text-[10px] font-bold text-gray-400 uppercase">Rate</div>
                          <div className="text-lg font-black text-gray-900">₹{st.price}</div>
                       </div>
                       <button onClick={() => handleDeleteShowtime(st._id)} className="text-gray-400 hover:text-red-600 transition-colors p-2">
                         <Trash2 size={18} />
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
