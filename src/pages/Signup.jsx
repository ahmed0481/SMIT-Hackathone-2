import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Signup() {
  const { signup, setRoute } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    if (signup(name, email, password)) {
      setRoute('#/public/');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0f0b1e 0%, #1a1145 25%, #0d1b3e 50%, #0a0e27 75%, #0f0b1e 100%)' }}>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 animate-float-slow"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />
        <div className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full opacity-15 animate-float-medium"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)', animationDelay: '2s' }} />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full opacity-10 animate-float-fast"
          style={{ background: 'radial-gradient(circle, #22d3ee, transparent 70%)', animationDelay: '1s' }} />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* Floating Particles */}
        <div className="absolute top-[20%] right-[10%] w-1.5 h-1.5 bg-violet-400/30 rounded-full animate-float-slow" />
        <div className="absolute top-[30%] left-[15%] w-2 h-2 bg-indigo-400/20 rounded-full animate-float-medium" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[25%] right-[20%] w-1 h-1 bg-cyan-400/30 rounded-full animate-float-fast" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[70%] left-[30%] w-1.5 h-1.5 bg-purple-300/20 rounded-full animate-float-slow" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[12%] right-[40%] w-2 h-2 bg-blue-400/15 rounded-full animate-float-medium" style={{ animationDelay: '2s' }} />

        {/* Decorative Rings */}
        <div className="absolute bottom-[8%] right-[8%] w-32 h-32 rounded-full border border-violet-500/10 animate-spin-slow" />
        <div className="absolute top-[12%] left-[5%] w-48 h-48 rounded-full border border-indigo-500/5 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-fade-in-up">
        <div className="rounded-2xl border border-white/10 p-8 animate-pulse-glow"
          style={{ background: 'linear-gradient(135deg, rgba(15,15,35,0.8), rgba(30,20,60,0.6))', backdropFilter: 'blur(20px)' }}>

          {/* Logo */}
          <div className="text-center mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
            <div className="relative inline-block mb-4">
              <img src="/logo.png" alt="MaintainIQ" className="w-16 h-16 rounded-2xl shadow-xl shadow-violet-500/30 object-cover" />
              <div className="absolute -inset-1 rounded-2xl bg-violet-500/20 blur-md -z-10 animate-pulse-glow" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Create your account</h1>
            <p className="text-sm text-slate-400 mt-1.5">Join MaintainIQ to report & track issues</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="space-y-5">
            {/* Name */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.15s', opacity: 0 }}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-500 border border-white/10 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
              </div>
            </div>

            {/* Email */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.25s', opacity: 0 }}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-500 border border-white/10 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.35s', opacity: 0 }}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  required
                  className="w-full pl-11 pr-12 py-3 rounded-xl text-sm text-white placeholder:text-slate-500 border border-white/10 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-400 transition-colors">
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" x2="23" y1="1" y2="23"/></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.45s', opacity: 0 }}>
              <button type="submit"
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/25 hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group animate-gradient"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #6366f1, #8b5cf6)' }}>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Create Account
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </form>

          {/* Terms */}
          <p className="text-[11px] text-slate-500 text-center mt-5 leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s', opacity: 0 }}>
            By signing up, you agree to MaintainIQ's<br />
            <span className="text-slate-400 hover:text-violet-400 cursor-pointer transition-colors">Terms of Service</span> & <span className="text-slate-400 hover:text-violet-400 cursor-pointer transition-colors">Privacy Policy</span>
          </p>

          {/* Divider */}
          <div className="flex items-center gap-3 mt-6 mb-5 animate-fade-in" style={{ animationDelay: '0.55s', opacity: 0 }}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          {/* Login Link */}
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s', opacity: 0 }}>
            <p className="text-sm text-slate-400">
              Already have an account?{' '}
              <a href="#/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors relative group">
                Sign in
                <span className="absolute bottom-0 left-0 w-0 h-px bg-violet-400 group-hover:w-full transition-all duration-300" />
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Branding */}
        <div className="text-center mt-6 animate-fade-in" style={{ animationDelay: '0.7s', opacity: 0 }}>
          <p className="text-[11px] text-slate-600 flex items-center justify-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Protected by MaintainIQ
          </p>
        </div>
      </div>
    </div>
  );
}
