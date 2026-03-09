import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, Store } from 'lucide-react';

export default function ProfessionalLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F9F9FB] font-['Plus_Jakarta_Sans',sans-serif] animate-fade-in relative z-50">
      {/* Left Split - Branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-[#4c0519] to-[#9f1239] p-12 relative overflow-hidden">
        {/* Decorative Blurred Circles */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-[10%] right-[-20%] w-[600px] h-[600px] bg-rose-400/10 rounded-full blur-[100px]"></div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <Store className="w-6 h-6 text-[#9f1239]" />
          </div>
          <span className="text-white text-2xl font-bold tracking-tight">EnterpriseOS</span>
        </div>

        <div className="relative z-10 max-w-lg">
          <h1 className="text-5xl font-bold tracking-tight text-white leading-[1.1] mb-6">
            Intelligent Operations at Scale.
          </h1>
          <p className="text-rose-100 text-lg leading-relaxed font-medium opacity-90">
            Streamline your multi-store management, track real-time KPIs, and optimize your supply chain with our sophisticated enterprise dashboard system.
          </p>
        </div>

        <div className="relative z-10 text-white/60 text-sm font-medium font-mono uppercase tracking-widest">
          Version 4.2.0 • Build 8942
        </div>
      </div>

      {/* Right Split - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative">
        <div className="w-full max-w-md bg-white rounded-[32px] p-10 sm:p-12 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03),0_2px_8px_-2px_rgba(0,0,0,0.02)] border border-slate-50">
          <div className="mb-10 text-center">
            <h2 className="text-[28px] font-bold tracking-tight text-slate-900 mb-2">Welcome back</h2>
            <p className="text-slate-500 font-medium text-sm">Please enter your credentials to access your account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">Work Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    required
                    className="block w-full pl-11 pr-4 py-4 bg-[#f8fafc] border border-transparent rounded-[16px] text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-rose-50 focus:border-rose-200 transition-all"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    className="block w-full pl-11 pr-4 py-4 bg-[#f8fafc] border border-transparent rounded-[16px] text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-rose-50 focus:border-rose-200 transition-all"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#9f1239] focus:ring-[#9f1239] border-slate-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm font-medium text-slate-600">
                  Remember me
                </label>
              </div>

              <div className="text-sm font-medium">
                <a href="#" className="text-[#9f1239] hover:text-[#4c0519] transition-colors">
                  Forgot password?
                </a>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-[16px] shadow-[0_4px_14px_0_rgba(136,19,55,0.2)] text-sm font-bold text-white bg-gradient-to-r from-[#4c0519] to-[#9f1239] hover:from-[#3b0414] hover:to-[#880f31] focus:outline-none focus:ring-4 focus:ring-rose-100 active:scale-98 transition-all"
            >
              Sign In to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            Don't have an account? <a href="#" className="text-[#9f1239] hover:text-[#4c0519]">Contact IT Support</a>
          </div>
        </div>
      </div>
    </div>
  );
}
