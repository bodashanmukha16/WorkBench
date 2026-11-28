import React from 'react';
import { PLATFORM_METRICS } from '../data/workbenchDocs';

export default function Hero({ onOpenDemoModal }) {
  return (
    <section id="overview" className="relative pt-12 pb-20 px-6 md:px-12 overflow-hidden">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-indigo-100 via-blue-50 to-purple-100 rounded-full blur-3xl opacity-60 pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto text-center space-y-8">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 shadow-md text-xs font-extrabold text-indigo-700 animate-float-slow">
          <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-600 animate-ping"></span>
          <span>STARTUP PROJECT SHOWCASE FOR COLLEGE CLIENTS & DIRECTORS</span>
          <i className="fas fa-arrow-right text-indigo-500 text-[10px]"></i>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight max-w-5xl mx-auto leading-[1.15]">
          Next-Gen Autonomous <span className="gradient-text">Multi-Tenant Campus ERP</span> & Exam Lockdown Platform
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed">
          A unified 3-tier enterprise ecosystem engineered for engineering colleges, universities, and polytechnics. Complete with physical MongoDB database isolation, subnet IPv4 lab lockdown, period attendance tracking, curriculum subject catalogs, and instant verified A4 student dossier PDF reports.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#tiers"
            className="px-8 py-4 gradient-bg-primary hover:opacity-95 text-white font-extrabold rounded-2xl shadow-xl shadow-indigo-200 text-sm transition flex items-center gap-3 transform hover:-translate-y-0.5"
          >
            <i className="fas fa-layer-group"></i>
            <span>Explore 3-Tier Architecture</span>
          </a>

          <button
            onClick={onOpenDemoModal}
            className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 font-extrabold rounded-2xl border border-slate-200 text-sm shadow-md transition flex items-center gap-3 transform hover:-translate-y-0.5"
          >
            <i className="fas fa-laptop-code text-indigo-600"></i>
            <span>Try Interactive Sandbox</span>
          </button>
        </div>

        {/* Live Metrics Grid */}
        <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {PLATFORM_METRICS.map((metric, idx) => (
            <div key={idx} className="light-glass-card p-5 rounded-2xl border border-slate-200/80 text-center transform transition hover:-translate-y-1">
              <div className="text-2xl sm:text-3xl font-black gradient-text font-mono">
                {metric.value}
              </div>
              <div className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mt-1">
                {metric.label}
              </div>
              <div className="text-[11px] font-medium text-slate-500 mt-1">
                {metric.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Portal Switcher Teaser Banner */}
        <div className="pt-8 max-w-4xl mx-auto">
          <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 text-xl font-bold shrink-0">
                <i className="fas fa-sitemap"></i>
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-900">
                  Built on 3 Dedicated Enterprise Tiers
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Super Admin Master Control • College Admin & HOD Governance • Student Secured Exam Portal
                </p>
              </div>
            </div>

            <a
              href="#sandbox"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-xl text-xs shadow transition shrink-0 flex items-center gap-2"
            >
              <span>Test Portals Now</span>
              <i className="fas fa-chevron-right text-[10px]"></i>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
