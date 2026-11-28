import React from 'react';

export default function Navbar({ onOpenDemoModal }) {
  return (
    <header className="sticky top-0 z-50 light-glass-nav py-4 px-6 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-bg-primary rounded-xl flex items-center justify-center text-white text-lg font-black shadow-lg shadow-indigo-200">
            <i className="fas fa-cubes"></i>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-slate-900">
                Work<span className="gradient-text">Bench</span>
              </span>
              <span className="bg-indigo-100 text-indigo-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-indigo-200 uppercase tracking-wider">
                Enterprise ERP
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-semibold tracking-wide hidden sm:block">
              Multi-Tenant Campus Operating System
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-extrabold text-slate-600">
          <a href="#overview" className="hover:text-indigo-600 transition">Platform Overview</a>
          <a href="#tiers" className="hover:text-indigo-600 transition">3-Tier Architecture</a>
          <a href="#features" className="hover:text-indigo-600 transition">Core Modules</a>
          <a href="#sandbox" className="hover:text-indigo-600 transition">Live Sandbox</a>
          <a href="#roi" className="hover:text-indigo-600 transition">College Client ROI</a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDemoModal}
            className="px-5 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold rounded-xl border border-indigo-200 text-xs transition hidden sm:inline-flex items-center gap-2 shadow-sm"
          >
            <i className="fas fa-[#"></i>
            <span>Client Showcase</span>
          </button>

          <button
            onClick={onOpenDemoModal}
            className="px-5 py-2.5 gradient-bg-primary hover:opacity-95 text-white font-extrabold rounded-xl shadow-lg shadow-indigo-200 text-xs transition flex items-center gap-2"
          >
            <i className="fas fa-calendar-check"></i>
            <span>Book Campus Demo</span>
          </button>
        </div>

      </div>
    </header>
  );
}
