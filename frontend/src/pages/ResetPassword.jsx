import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Key, Lock } from 'lucide-react';

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: location.state?.email || '',
    otp: '',
    newPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        alert('Password reset successfully! Please login with your new password.');
        navigate('/login');
      } else {
        alert(data.message || 'Verification failed. Please try again.');
      }
    } catch (err) {
      alert('Network error. Could not reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-white border border-gray-100 p-10 rounded-[40px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-3xl font-black text-gray-950 uppercase italic tracking-tighter leading-none">Security Access</h1>
          <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-3">Verify the 6-digit code to reset access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Account Identity</label>
            <input
              type="email"
              required
              className="w-full bg-gray-50 border border-gray-100 text-gray-950 px-4 py-4 rounded-2xl outline-none focus:border-red-600 transition-all font-bold text-sm"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Authentication OTP</label>
            <div className="relative group">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-red-600 transition-colors" size={18} />
              <input
                type="text"
                maxLength="6"
                required
                className="w-full bg-gray-50 border border-gray-100 text-gray-950 pl-12 pr-4 py-4 rounded-2xl focus:border-red-600 focus:ring-4 focus:ring-red-600/5 outline-none transition-all font-black text-lg tracking-[0.5em] placeholder:text-gray-200"
                placeholder="000000"
                value={formData.otp}
                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">New Security Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-red-600 transition-colors" size={18} />
              <input
                type="password"
                required
                className="w-full bg-gray-50 border border-gray-100 text-gray-950 pl-12 pr-4 py-4 rounded-2xl focus:border-red-600 focus:ring-4 focus:ring-red-600/5 outline-none transition-all font-bold text-sm placeholder:text-gray-300"
                placeholder="••••••••"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-red-600/10 uppercase tracking-[0.2em] text-[10px] disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Establish Password'}
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
