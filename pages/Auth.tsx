
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';

const Auth: React.FC<{ onLogin: (user: any) => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    const user = await storageService.login(email);
    onLogin(user);
    setIsLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md glass p-10 rounded-[2.5rem] shadow-2xl border border-white">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-[1.5rem] flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-xl shadow-orange-200">V</div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-500">Sign in to continue your journey.</p>
        </div>
        
        <form onSubmit={handleAuth} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              placeholder="name@company.com"
            />
          </div>
          <div className="relative">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <input 
              type="password" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              placeholder="••••••••"
              disabled
            />
            <span className="absolute right-4 bottom-4 text-xs text-orange-500 font-medium">Demo Mode</span>
          </div>
          
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl"
          >
            {isLoading ? 'Signing In...' : 'Continue'}
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm text-slate-500">
          New to VitalityFlow? <span className="text-orange-600 font-bold cursor-pointer">Create Account</span>
        </div>
      </div>
    </div>
  );
};

export default Auth;
