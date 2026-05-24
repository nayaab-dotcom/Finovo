'use client';

import React, { useState } from 'react';
import { 
  CreditCard, 
  Sparkles, 
  Bell, 
  ShieldCheck, 
  ArrowRight, 
  Plus, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Info,
  Layers,
  ChevronRight,
  PieChart,
  User,
  Mail,
  Lock,
  Google,
  Activity
} from 'lucide-react';

export default function LandingPage() {
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('signup');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Mock dashboard state
  const [activeCycle, setActiveCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [subs, setSubs] = useState([
    { id: 1, name: 'Netflix Premium', price: 649, category: 'Entertainment', cycle: 'Monthly', nextDate: 'June 01, 2026', color: '#E50914' },
    { id: 2, name: 'Google One 2TB', price: 650, category: 'Cloud Storage', cycle: 'Monthly', nextDate: 'June 04, 2026', color: '#4285F4' },
    { id: 3, name: 'Spotify Duo', price: 179, category: 'Music', cycle: 'Monthly', nextDate: 'June 08, 2026', color: '#1DB954' },
    { id: 4, name: 'Amazon Prime', price: 1499, category: 'E-commerce', cycle: 'Yearly', nextDate: 'December 12, 2026', color: '#FF9900' },
  ]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    // Call local api running on port 4000
    try {
      const endpoint = authTab === 'signup' ? '/api/v1/auth/signup' : '/api/v1/auth/login';
      const body = authTab === 'signup' 
        ? { email, password, name } 
        : { email, password };

      const res = await fetch(`http://localhost:4000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setSuccessMessage(authTab === 'signup' ? 'Account created successfully! Check your email.' : 'Logged in successfully!');
      if (authTab === 'signup') {
        setAuthTab('login');
      } else {
        // Mock successful login state by changing URL or keeping state
        setTimeout(() => {
          setAuthModalOpen(false);
        }, 1500);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error connecting to NestJS API backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = () => {
    window.location.href = 'http://localhost:4000/api/v1/auth/google';
  };

  // Calculate stats
  const monthlyTotal = subs
    .filter(s => s.cycle === 'Monthly')
    .reduce((acc, curr) => acc + curr.price, 0) + 
    Math.round(subs.filter(s => s.cycle === 'Yearly').reduce((acc, curr) => acc + curr.price, 0) / 12);

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc] overflow-hidden font-['Plus_Jakarta_Sans',sans-serif] relative">
      
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.15)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Navigation Header */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-800/40 relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <CreditCard className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-400 bg-clip-text text-transparent">SubTrack</span>
            <span className="text-[10px] block font-semibold text-brand-500 uppercase tracking-widest leading-none">Fintech MVP</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400 font-medium">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#dashboard-preview" className="hover:text-white transition-colors">Dashboard Preview</a>
          <a href="#about" className="hover:text-white transition-colors">Why SubTrack</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => { setAuthTab('login'); setAuthModalOpen(true); }}
            className="text-sm font-semibold hover:text-white transition-colors px-4 py-2 rounded-lg text-slate-300"
          >
            Sign In
          </button>
          <button 
            onClick={() => { setAuthTab('signup'); setAuthModalOpen(true); }}
            className="text-sm font-semibold bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-brand-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left column info */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800/80 text-xs font-semibold text-brand-400 shadow-inner">
            <Sparkles className="w-3.5 h-3.5" />
            <span>V1.0.0 Live on NestJS Backend API</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white">
            Never get surprised by a <span className="bg-gradient-to-r from-brand-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">renewal charge</span> again.
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
            SubTrack aggregates all your subscriptions, visualizes your recurring spending, and fires smart reminder alerts before your bank account is billed. Take control of your money.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => { setAuthTab('signup'); setAuthModalOpen(true); }}
              className="flex items-center gap-2 font-bold bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white px-7 py-4 rounded-xl shadow-xl shadow-brand-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Start Tracking Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#dashboard-preview" 
              className="flex items-center gap-2 font-semibold bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white px-7 py-4 rounded-xl transition-all"
            >
              Watch Demo
            </a>
          </div>

          {/* Quick specs */}
          <div className="pt-8 grid grid-cols-3 gap-6 border-t border-slate-900 max-w-lg">
            <div>
              <div className="text-2xl font-extrabold text-white">100%</div>
              <div className="text-xs text-slate-500 font-semibold mt-1">Automatic Alerts</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">₹0</div>
              <div className="text-xs text-slate-500 font-semibold mt-1">Hidden Charges</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">Secure</div>
              <div className="text-xs text-slate-500 font-semibold mt-1">Google OAuth</div>
            </div>
          </div>
        </div>

        {/* Right column dashboard card preview */}
        <div id="dashboard-preview" className="lg:col-span-5 relative">
          
          {/* Decorative glow element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand-500/20 rounded-full blur-[80px] pointer-events-none" />

          {/* Glassmorphic Mock Dashboard Container */}
          <div className="relative bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl hover:shadow-brand-500/5 transition-all">
            
            {/* Header info */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-900">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800">
                  <Activity className="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Subscription Central</h3>
                  <p className="text-[10px] text-slate-500 font-medium">Dashboard Overview</p>
                </div>
              </div>

              {/* Cycle Toggle */}
              <div className="flex bg-slate-900 rounded-lg p-0.5 border border-slate-800/50">
                <button 
                  onClick={() => setActiveCycle('monthly')}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${activeCycle === 'monthly' ? 'bg-brand-500 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Monthly
                </button>
                <button 
                  onClick={() => setActiveCycle('yearly')}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${activeCycle === 'yearly' ? 'bg-brand-500 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Yearly
                </button>
              </div>
            </div>

            {/* Total spend stats */}
            <div className="py-6 grid grid-cols-2 gap-4">
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-4">
                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Average Monthly Spend</div>
                <div className="text-2xl font-extrabold text-white mt-1">₹{monthlyTotal}</div>
              </div>
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-4">
                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Active Subs</div>
                <div className="text-2xl font-extrabold text-brand-400 mt-1">{subs.length}</div>
              </div>
            </div>

            {/* Subscriptions list inside mock dashboard */}
            <div className="space-y-3">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Upcoming Bills</div>
              
              {subs.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between bg-slate-900/50 border border-slate-900/80 rounded-xl p-3.5 hover:border-slate-800 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs" style={{ backgroundColor: sub.color }}>
                      {sub.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-white">{sub.name}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{sub.category} • {sub.cycle}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-xs text-white">₹{sub.price}</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Due {sub.nextDate}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive feature simulator */}
            <div className="mt-5 p-3 rounded-xl bg-gradient-to-r from-brand-900/10 to-indigo-950/20 border border-brand-500/20 flex items-start gap-3">
              <Bell className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[11px] text-brand-300">Renewal Alert Triggered</div>
                <div className="text-[9px] text-slate-400 mt-0.5">Your Netflix Premium renewal is due in 3 days. Average billing matches regular usage.</div>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* Feature section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-900 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold sm:text-4xl text-white">Designed for high-impact money management</h2>
          <p className="text-slate-400">Everything you need to regain authority over recurring bank account transactions and trial periods.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-8 hover:border-slate-800/80 transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-brand-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Spending Intelligence</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Instantly view monthly projections, categorizations, and overall growth stats on dynamic modern charts.</p>
          </div>

          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-8 hover:border-slate-800/80 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
              <Bell className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Smart Reminders</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Customize alerts 3, 5, or 7 days before recurring billing events via custom channels (Email, In-App notification).</p>
          </div>

          <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-8 hover:border-slate-800/80 transition-all">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Google & Passwordless Auth</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Create a completely secure account using Google OAuth callbacks or local encrypted login credentials.</p>
          </div>

        </div>
      </section>

      {/* Footer copyright */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-900/60 relative z-10 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>© 2026 SubTrack Fintech Platform. All rights reserved. Built using NestJS & Next.js Monorepo.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
        </div>
      </footer>

      {/* Glassmorphic Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            
            <button 
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="text-center pb-6">
              <h3 className="text-xl font-extrabold text-white">
                {authTab === 'signup' ? 'Create Your Account' : 'Welcome Back'}
              </h3>
              <p className="text-xs text-slate-400 mt-1.5">
                {authTab === 'signup' ? 'Start tracking your recurring payments' : 'Sign in to manage subscriptions'}
              </p>
            </div>

            {/* Alerts */}
            {errorMessage && (
              <div className="mb-4 p-3 rounded-lg bg-red-950/20 border border-red-800/40 text-red-400 text-xs font-semibold leading-relaxed">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-950/20 border border-emerald-800/40 text-emerald-400 text-xs font-semibold leading-relaxed">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              
              {authTab === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Abhir" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    required
                    placeholder="you@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
              >
                {loading ? 'Please wait...' : authTab === 'signup' ? 'Create Free Account' : 'Sign In'}
              </button>

            </form>

            {/* Separator */}
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-slate-800/80" />
              <span className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Or Continue With</span>
              <div className="flex-1 h-px bg-slate-800/80" />
            </div>

            {/* Social Oauth Button */}
            <button 
              onClick={handleGoogleAuth}
              className="w-full py-3.5 border border-slate-800 hover:border-slate-700 bg-slate-950/60 hover:bg-slate-950/80 rounded-xl text-xs font-bold text-slate-300 hover:text-white flex items-center justify-center gap-2.5 transition-all"
            >
              {/* Manual elegant Google SVG */}
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" strokeLinecap="round" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Google Authentication
            </button>

            {/* Toggle Tab */}
            <p className="text-center text-xs text-slate-500 mt-6">
              {authTab === 'signup' ? 'Already have an account?' : "Don't have an account yet?"}{' '}
              <button 
                onClick={() => setAuthTab(authTab === 'signup' ? 'login' : 'signup')}
                className="text-brand-400 hover:text-brand-300 font-bold hover:underline transition-all"
              >
                {authTab === 'signup' ? 'Sign In' : 'Sign Up'}
              </button>
            </p>

          </div>
        </div>
      )}

    </div>
  );
}
