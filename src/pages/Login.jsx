import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login, setRoute } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      setRoute('#/dashboard');
    }
  };

  const autofill = (role) => {
    if (role === 'admin') {
      setEmail('admin@maintainiq.com');
      setPassword('Admin@123');
    } else {
      setEmail('tech@maintainiq.com');
      setPassword('Tech@123');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0f0b1e 0%, #1a1145 25%, #0d1b3e 50%, #0a0e27 75%, #0f0b1e 100%)' }}>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 animate-float-slow"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)' }} />
        <div className="absolute -bottom-48 -right-48 w-[500px] h-[500px] rounded-full opacity-15 animate-float-medium"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', animationDelay: '2s' }} />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 animate-float-fast"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)', animationDelay: '1s' }} />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* Floating Particles */}
        <div className="absolute top-[15%] left-[10%] w-1.5 h-1.5 bg-indigo-400/30 rounded-full animate-float-slow" />
        <div className="absolute top-[25%] right-[15%] w-2 h-2 bg-violet-400/20 rounded-full animate-float-medium" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[30%] left-[20%] w-1 h-1 bg-cyan-400/30 rounded-full animate-float-fast" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[60%] right-[25%] w-1.5 h-1.5 bg-indigo-300/20 rounded-full animate-float-slow" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[80%] left-[40%] w-2 h-2 bg-purple-400/15 rounded-full animate-float-medium" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[10%] left-[60%] w-1 h-1 bg-blue-400/25 rounded-full animate-float-fast" style={{ animationDelay: '1.5s' }} />

        {/* Decorative Rings */}
        <div className="absolute top-[8%] right-[8%] w-32 h-32 rounded-full border border-indigo-500/10 animate-spin-slow" />
        <div className="absolute bottom-[12%] left-[5%] w-48 h-48 rounded-full border border-violet-500/5 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-fade-in-up">
        {/* Card */}
        <div className="rounded-2xl border border-white/10 p-8 animate-pulse-glow"
          style={{ background: 'linear-gradient(135deg, rgba(15,15,35,0.8), rgba(30,20,60,0.6))', backdropFilter: 'blur(20px)' }}>

          {/* Logo */}
          <div className="text-center mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
            <div className="relative inline-block mb-4">
              <img src="/logo.png" alt="MaintainIQ" className="w-16 h-16 rounded-2xl shadow-xl shadow-indigo-500/30 object-cover" />
              {/* Subtle glow ring */}
              <div className="absolute -inset-1 rounded-2xl bg-indigo-500/20 blur-md -z-10 animate-pulse-glow" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back</h1>
            <p className="text-sm text-slate-400 mt-1.5">Sign in to your MaintainIQ account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@maintainiq.com"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-500 border border-white/10 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-12 py-3 rounded-xl text-sm text-white placeholder:text-slate-500 border border-white/10 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-indigo-400 transition-colors">
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" x2="23" y1="1" y2="23"/></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
              <button type="submit"
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group animate-gradient"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #6366f1)' }}>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Sign In
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-7 animate-fade-in" style={{ animationDelay: '0.5s', opacity: 0 }}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Quick Demo</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          {/* Demo Buttons */}
          <div className="flex gap-3 animate-fade-in-up" style={{ animationDelay: '0.55s', opacity: 0 }}>
            <button onClick={() => autofill('admin')}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-indigo-300 border border-indigo-500/20 hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-300 flex items-center justify-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Admin
            </button>
            <button onClick={() => autofill('tech')}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-cyan-300 border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              Technician
            </button>
          </div>

          {/* Signup Link */}
          <div className="text-center mt-7 animate-fade-in" style={{ animationDelay: '0.6s', opacity: 0 }}>
            <p className="text-sm text-slate-400">
              Don't have an account?{' '}
              <a href="#/signup" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors relative group">
                Create one
                <span className="absolute bottom-0 left-0 w-0 h-px bg-indigo-400 group-hover:w-full transition-all duration-300" />
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Branding */}
        <div className="text-center mt-6 animate-fade-in" style={{ animationDelay: '0.7s', opacity: 0 }}>
          <p className="text-[11px] text-slate-600 flex items-center justify-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Secured by MaintainIQ
          </p>
        </div>
      </div>
    </div>
  );
}
