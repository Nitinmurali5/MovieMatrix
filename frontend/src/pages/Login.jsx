import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Film, Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginType, setLoginType] = useState('user'); // 'user' or 'admin'
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    
    try {
      const user = await login(email, password);
      
      if (loginType === 'admin' && user.role !== 'admin') {
        throw new Error('Access Denied: You do not have administrator privileges.');
      }

      if (loginType === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.message.includes('Access Denied')) {
        setError(err.message);
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('Invalid email or password. Please try again.');
      } else {
        setError('Failed to login. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-10 group cursor-pointer">
          <div className="inline-flex items-center justify-center bg-red-600 p-3.5 rounded-2xl text-white shadow-xl shadow-red-600/20 mb-6 group-hover:scale-110 transition-transform duration-500">
            <Film size={32} />
          </div>
          <h1 className="text-4xl font-black text-gray-950 tracking-tight uppercase leading-none mb-2">MovieMatrix</h1>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Sign in to your account</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-[40px] p-10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
          {/* Tabs */}
          <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
            <button 
              onClick={() => setLoginType('user')}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${loginType === 'user' ? 'bg-white text-gray-950 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              User Login
            </button>
            <button 
              onClick={() => setLoginType('admin')}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${loginType === 'admin' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Admin Login
            </button>
          </div>

          <h2 className="text-2xl font-black text-gray-950 tracking-tight mb-8">
            {loginType === 'admin' ? 'Admin Gateway' : 'Welcome Back'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-bold p-4 rounded-xl text-center">
                {error}
              </div>
            )}
            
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
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Password</label>
                {loginType === 'user' && <Link to="/forgot-password" name="forgot-password-link" className="text-xs font-bold text-red-600 hover:text-red-500 transition-colors">Forgot?</Link>}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 text-gray-950 pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/5 transition-all font-bold placeholder:text-gray-300"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full font-bold py-4 rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 ${loginType === 'admin' ? 'bg-gray-900 hover:bg-black text-white shadow-black/20' : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/20'}`}
            >
              <span className="uppercase tracking-widest text-xs">{isSubmitting ? 'Verifying...' : `Log In as ${loginType}`}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {loginType === 'user' && (
            <p className="mt-8 text-center text-xs font-bold text-gray-500">
              Don't have an account?{' '}
              <Link to="/signup" className="text-red-600 hover:text-red-500 transition-colors">Sign Up</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
