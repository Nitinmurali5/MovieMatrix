import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Film, LogOut, User, ShoppingCart } from 'lucide-react';

// Pages
import HomePage from './pages/HomePage';
import TheatreSelection from './pages/TheatreSelection';
import SeatSelection from './pages/SeatSelection';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/admin/AdminDashboard';
import AllMovies from './pages/AllMovies';
import ExclusiveLounge from './pages/ExclusiveLounge';
import UserDashboard from './pages/UserDashboard';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

const Navbar = () => {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3.5 group cursor-pointer">
          <div className="bg-red-600 p-2.5 rounded-2xl text-white shadow-xl shadow-red-600/20 group-hover:scale-105 transition-all duration-500">
            <Film size={24} />
          </div>
          <div className="flex flex-col">
             <span className="text-2xl font-black tracking-tighter text-gray-950 uppercase leading-none">MovieMatrix</span>
             <span className="text-[9px] font-black uppercase tracking-[0.3em] text-red-600 mt-1">Cinema Hub</span>
          </div>
        </Link>
        
        <div className="flex items-center gap-8">
          <div className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">
            <Link to="/movies" className="hover:text-red-600 transition-colors">Schedule</Link>
            {currentUser?.role === 'admin' && (
              <Link to="/admin" className="text-red-600 hover:text-red-700 transition-colors font-bold">Admin Dashboard</Link>
            )}
            <Link to="/movies" className="hover:text-red-600 transition-colors">All Movies</Link>
            <Link to="/lounge" className="hover:text-red-600 transition-colors">Exclusive Lounge</Link>
          </div>

          <div className="h-6 w-px bg-gray-200 hidden md:block"></div>

          {currentUser ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{currentUser.role === 'admin' ? 'Administrator' : 'Member'}</span>
                <span className="text-xs font-black text-gray-900">{currentUser.name || 'Resident'}</span>
              </div>
              <Link to="/dashboard" className="bg-gray-50 p-2 rounded-xl text-gray-400 border border-gray-200 hover:text-red-600 transition-colors">
                <User size={18} />
              </Link>
              <button 
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-600 hover:text-red-600 transition-colors">Sign In</Link>
              <Link to="/signup" className="bg-red-600 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-red-600/20 hover:bg-red-700 transition-all font-bold">Join Club</Link>
            </div>
          )}

          <div className="h-6 w-px bg-gray-200 hidden md:block"></div>

          <button className="relative p-3 text-gray-400 hover:text-red-600 transition-all duration-300 group">
            <ShoppingCart size={24} className="group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-red-600/10 selection:text-red-700">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:movieId" element={<TheatreSelection />} />
            <Route path="/book/:showtimeId" element={<SeatSelection />} />
            <Route path="/movies" element={<AllMovies />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/lounge" element={<ExclusiveLounge />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
