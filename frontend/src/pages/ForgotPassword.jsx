import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, Lock } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log('Sending OTP request for:', email);
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        alert('OTP sent to your email!');
        navigate('/reset-password', { state: { email } });
      } else {
        alert(data.message || 'Failed to send OTP. Please check your email.');
      }
    } catch (err) {
      console.error('Forgot Password Fetch Error:', err);
      alert('Network error. Please make sure the server is running and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-white border border-gray-100 p-10 rounded-[40px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock size={32} />
          </div>
          <h1 className="text-3xl font-black text-gray-950 uppercase italic tracking-tighter leading-none">Password Recovery</h1>
          <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-3">Enter your credentials to receive a secure code</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Registered Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-red-600 transition-colors" size={18} />
              <input
                type="email"
                required
                className="w-full bg-gray-50 border border-gray-100 text-gray-900 pl-12 pr-4 py-4 rounded-2xl focus:border-red-600 focus:ring-4 focus:ring-red-600/5 outline-none transition-all font-bold text-sm placeholder:text-gray-300"
                placeholder="murali@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-red-600/10 uppercase tracking-[0.2em] text-[10px] disabled:opacity-50"
          >
            {loading ? 'Transmitting Code...' : 'Request OTP'}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-10 text-center">
          <Link to="/login" className="text-[10px] font-black text-gray-400 hover:text-red-600 uppercase tracking-widest transition-colors">
            Return to Secure Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
