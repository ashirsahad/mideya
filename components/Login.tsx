
import React, { useState } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      onLogin({ email, displayName: email.split('@')[0] });
      setIsLoading(false);
    }, 1200);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin({ email: 'founder@radconsultancy.ae', displayName: 'Rad Founder' });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 p-6 md:justify-center">
      <div className="max-w-md w-full mx-auto">
        <div className="mb-10 mt-12 md:mt-0 text-center md:text-left">
          <div className="inline-flex p-3 bg-blue-600 rounded-2xl text-white mb-6 md:hidden">
            <LogIn size={32} />
          </div>
          <h2 className="text-4xl font-black text-[#0F172A] tracking-tight">Rad Consultancy</h2>
          <p className="text-slate-500 mt-3 font-medium">Business setup made simple in the UAE.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="founder@company.ae"
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <span className="text-xs font-bold text-blue-600 cursor-pointer hover:underline">Forgot password?</span>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#0F172A] text-white font-bold py-5 rounded-2xl hover:bg-slate-800 transition-all mt-4 flex items-center justify-center shadow-lg active:scale-95"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            ) : "Login to Workspace"}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-bold text-slate-400">
            <span className="px-3 bg-slate-50">Or continue with</span>
          </div>
        </div>

        <button 
          onClick={handleDemoLogin}
          className="w-full bg-white border border-slate-200 text-slate-700 font-bold py-4 rounded-2xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <LogIn size={18} />
          Guest / Demo Access
        </button>

        <p className="text-center text-sm text-slate-500 mt-10">
          New to Rad? <span className="text-blue-600 font-bold cursor-pointer">Start Application</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
