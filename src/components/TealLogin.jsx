import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, X } from 'lucide-react';

export default function TealLogin({ onLogin, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen w-full flex bg-[#f4f8f7] font-['Plus_Jakarta_Sans',sans-serif] animate-fade-in relative">
      <div className="w-full min-h-screen flex bg-white relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 bg-white/80 hover:bg-white rounded-full text-gray-500 hover:text-gray-800 transition-colors shadow-sm"
          aria-label="Close login"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="hidden lg:flex flex-col justify-between w-[40%] bg-[#007c7d] relative overflow-hidden py-12 px-16">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }}
          ></div>

          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-[float_12s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-[float_15s_ease-in-out_infinite_reverse]"></div>

          <div
            className="absolute bottom-0 left-0 w-full h-[60%] bg-white/10 blur-[2px] pointer-events-none transition-transform duration-1000 ease-out"
            style={{ clipPath: 'polygon(0% 100%, 20% 60%, 45% 90%, 65% 55%, 100% 100%)' }}
          ></div>
          <div
            className="absolute bottom-0 left-0 w-full h-[50%] bg-white/5 blur-sm pointer-events-none mix-blend-overlay"
            style={{ clipPath: 'polygon(0% 100%, 15% 70%, 35% 85%, 55% 50%, 80% 80%, 100% 100%)' }}
          ></div>

          <div className="relative z-10 flex items-center gap-4">
            <div className="w-8 h-[2px] bg-white opacity-80"></div>
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em] opacity-90">
              Secure Access Portal
            </span>
          </div>

          <div className="relative z-10 mt-12 mb-auto max-w-sm">
            <h1 className="font-['Zodiak',serif] text-5xl xl:text-6xl text-white font-bold leading-[1.1] tracking-tight mb-6 drop-shadow-sm">
              Elevating <br />
              <span className="italic font-normal opacity-90 text-[1.05em]">healthcare</span> <br />
              intelligence.
            </h1>
            <p className="text-white/80 text-lg leading-relaxed font-medium mt-6">
              Log in to securely access patient analytics, real-time predictions, and personalized insights.
            </p>
          </div>

          <div className="relative z-10">
            <p className="text-white/60 text-sm font-medium">
              &copy; 2026 BP Analyser Systems. All rights reserved.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-[60%] flex flex-col items-center justify-center p-8 sm:p-12 relative overflow-hidden bg-white">
          <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-[#007c7d]/5 rounded-full blur-[80px] pointer-events-none animate-[float_18s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-[20%] right-[5%] w-[350px] h-[350px] bg-[#007c7d]/10 rounded-full blur-[100px] pointer-events-none animate-[float_14s_ease-in-out_infinite_reverse]"></div>

          <div className="w-full max-w-[440px] relative z-10 space-y-10">
            <div className="text-center relative">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="absolute inset-[-50%] bg-gradient-to-tr from-[#007c7d]/15 to-transparent blur-2xl rounded-full animate-[spin_12s_linear_infinite] z-0"></div>
                <div className="relative z-10 w-16 h-16 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-center justify-center border border-gray-100 animate-[pulse_4s_ease-in-out_infinite]">
                  <ShieldCheck className="w-8 h-8 text-[#007c7d]" strokeWidth={2.5} />
                </div>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#1a1a1a] font-['Zodiak',serif]">
                Welcome back
              </h2>
              <p className="text-gray-500 font-medium text-[15px] mt-2">
                Please enter your details to sign in.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-5">
                <div className="group">
                  <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1 transition-colors group-focus-within:text-[#007c7d]">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#007c7d] transition-colors" />
                    </div>
                    <input
                      type="email"
                      required
                      className="block w-full pl-11 pr-4 py-3.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-xl text-[15px] font-medium text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:border-[#007c7d] focus:bg-white transition-all duration-300 ease-in-out focus:shadow-[0_0_20px_rgba(0,124,125,0.15)] hover:border-gray-300"
                      placeholder="name@hospital.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-semibold text-gray-600 ml-1 transition-colors group-focus-within:text-[#007c7d]">
                      Password
                    </label>
                    <a href="#" className="text-sm font-semibold text-[#007c7d] hover:text-[#005a5b] transition-colors">
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#007c7d] transition-colors" />
                    </div>
                    <input
                      type="password"
                      required
                      className="block w-full pl-11 pr-4 py-3.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-xl text-[15px] font-medium text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:border-[#007c7d] focus:bg-white transition-all duration-300 ease-in-out focus:shadow-[0_0_20px_rgba(0,124,125,0.15)] hover:border-gray-300"
                      placeholder="********"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center pt-2">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#007c7d] focus:ring-[#007c7d] border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2.5 block text-sm font-medium text-gray-600 cursor-pointer select-none">
                  Keep me signed in
                </label>
              </div>

              <button
                type="submit"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-[#007c7d]/20 text-[15px] font-bold text-white bg-[#007c7d] hover:bg-[#006e6e] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#007c7d]/30 active:scale-95 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                Sign In System
                <ArrowRight
                  className={`ml-2 h-5 w-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                />
              </button>
            </form>

            <div className="pt-8 text-center border-t border-gray-100">
              <p className="text-sm font-medium text-gray-500">
                Need help? <a href="#" className="text-[#007c7d] hover:underline font-semibold">Contact Administrator</a>
              </p>
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes float {
            0% { transform: translate(0px, 0px); }
            50% { transform: translate(20px, -20px); }
            100% { transform: translate(0px, 0px); }
          }
        `}} />
      </div>
    </div>
  );
}
