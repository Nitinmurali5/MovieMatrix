import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Film, User, Mail, Lock, ArrowRight } from 'lucide-react';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    
    try {
      await signup(name, email, password);
      navigate('/');
    } catch (err) {
      console.error('Signup error:', err);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email address is already registered.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak. Please use a stronger password.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address format.');
      } else {
        setError('Failed to sign up. Please try again later.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-10 group cursor-pointer">
          <div className="inline-flex items-center justify-center bg-red-600 p-3.5 rounded-2xl text-white shadow-xl shadow-red-600/20 mb-6 group-hover:scale-110 transition-transform duration-500">
            <Film size={32} />
          </div>
          <h1 className="text-4xl font-black text-gray-950 tracking-tight uppercase leading-none mb-2">MovieMatrix</h1>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Create a new account</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-[40px] p-10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl font-black text-gray-950 tracking-tight mb-8">Sign Up</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-bold p-4 rounded-xl text-center">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={18} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-950 pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all font-bold placeholder:text-gray-300"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-950 pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all font-bold placeholder:text-gray-300"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-950 pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all font-bold placeholder:text-gray-300"
                  placeholder="Create a password"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-red-600/20 transition-all duration-300 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 mt-4"
            >
              <span className="uppercase tracking-widest text-xs">{isSubmitting ? 'Signing up...' : 'Sign Up'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-bold text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-red-600 hover:text-red-500 transition-colors">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
