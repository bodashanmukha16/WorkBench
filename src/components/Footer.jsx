import React from 'react';

export default function Footer({ onOpenDemoModal }) {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 px-6 md:px-12 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Branding */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 gradient-bg-primary rounded-xl flex items-center justify-center text-white text-base font-black shadow-md">
              <i className="fas fa-cubes"></i>
            </div>
            <div>
              <div className="text-base font-black text-slate-900 tracking-tight">
                Work<span className="gradient-text">Bench</span>
              </div>
              <div className="text-[10px] text-slate-400 font-semibold">
                Autonomous Multi-Tenant Campus ERP Ecosystem
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-extrabold text-slate-600">
            <a href="#overview" className="hover:text-indigo-600 transition">Overview</a>
            <a href="#tiers" className="hover:text-indigo-600 transition">3-Tier Architecture</a>
            <a href="#features" className="hover:text-indigo-600 transition">Modules</a>
            <a href="#sandbox" className="hover:text-indigo-600 transition">Sandbox</a>
            <a href="#roi" className="hover:text-indigo-600 transition">Client Value</a>
          </div>

          {/* Demo Button */}
          <button
            onClick={onOpenDemoModal}
            className="px-4 py-2 bg-indigo-50 text-indigo-700 font-extrabold rounded-xl border border-indigo-200 hover:bg-indigo-100 transition"
          >
            Client Demo Booking
          </button>
        </div>

        <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-medium">
          <div>
            © {new Date().getFullYear()} WorkBench Enterprise Campus Operating System. All rights reserved. Startup Client Presentation.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with React + Vite + Tailwind CSS</span>
            <span>•</span>
            <span>MongoDB Multi-Tenancy (wb_org_[id])</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
