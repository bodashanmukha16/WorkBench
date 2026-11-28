import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-indigo-600 font-extrabold">About WorkBench Campus ERP</span>
      </div>

      {/* About Us Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-16 shadow-2xl">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1400&auto=format&fit=crop&q=80')` }}
        ></div>

        <div className="relative z-10 space-y-6 max-w-4xl">
          <span className="bg-indigo-500/30 text-indigo-300 border border-indigo-400/40 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md">
            ABOUT WORKBENCH ENTERPRISE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-sora tracking-tight leading-tight">
            Next-Generation Enterprise Campus Operating System
          </h1>
          <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-3xl">
            WorkBench is an enterprise-grade multi-tenant campus management ecosystem engineered to modernize higher education institutions, autonomous engineering colleges, and university campuses.
          </p>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="vibrant-card-blue p-8 sm:p-10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center text-xl font-bold">
            <i className="fas fa-bullseye"></i>
          </div>
          <h3 className="text-2xl font-extrabold font-sora text-slate-900">Our Core Mission</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            To eliminate physical exam paper printing costs, eliminate proxy attendance, and provide institutions with a unified 3-Tier operating system bridging Tier 1 Students, Tier 2 College Admins/HODs, and Tier 3 Super Admins.
          </p>
        </div>

        <div className="vibrant-card-purple p-8 sm:p-10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center text-xl font-bold">
            <i className="fas fa-eye"></i>
          </div>
          <h3 className="text-2xl font-extrabold font-sora text-slate-900">Our Strategic Vision</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            To power thousands of colleges with physical MongoDB multi-tenancy, computer lab IPv4 subnet lockdown proctoring, in-browser code compilers, and automated NAAC/NIRF audit compliance reporting.
          </p>
        </div>
      </div>

      {/* Core Engineering Pillars */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-black font-sora px-4 py-1.5 rounded-full border border-indigo-200 uppercase tracking-wider">
            WHY WORKBENCH STANDS OUT
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">
            Engineered for Modern Higher Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="vibrant-card p-6 space-y-3 text-center">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center font-bold text-lg">
              <i className="fas fa-database"></i>
            </div>
            <h4 className="font-extrabold font-sora text-slate-900 text-base">Physical Multi-Tenancy</h4>
            <p className="text-xs text-slate-500 leading-relaxed">Dedicated database (`wb_org_[code]`) for each college ensuring 100% data isolation.</p>
          </div>

          <div className="vibrant-card p-6 space-y-3 text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center font-bold text-lg">
              <i className="fas fa-network-wired"></i>
            </div>
            <h4 className="font-extrabold font-sora text-slate-900 text-base">IPv4 Lab Security</h4>
            <p className="text-xs text-slate-500 leading-relaxed">Computer lab subnet whitelisting prevents off-campus exam proxy logins.</p>
          </div>

          <div className="vibrant-card p-6 space-y-3 text-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center font-bold text-lg">
              <i className="fas fa-user-graduate"></i>
            </div>
            <h4 className="font-extrabold font-sora text-slate-900 text-base">Student Ecosystem</h4>
            <p className="text-xs text-slate-500 leading-relaxed">In-browser code compilers, R23/R20/R19 materials, and EduTech video LMS.</p>
          </div>

          <div className="vibrant-card p-6 space-y-3 text-center">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 mx-auto flex items-center justify-center font-bold text-lg">
              <i className="fas fa-file-pdf"></i>
            </div>
            <h4 className="font-extrabold font-sora text-slate-900 text-base">Master Dossiers</h4>
            <p className="text-xs text-slate-500 leading-relaxed">1-Click verified A4 PDF report card templates for academic eligibility audits.</p>
          </div>
        </div>
      </section>

      {/* Startup Team & Call to Action */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white p-10 sm:p-14 rounded-3xl border border-indigo-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <span className="bg-emerald-500/20 text-emerald-300 text-xs font-extrabold font-sora px-3.5 py-1 rounded-full uppercase border border-emerald-500/30">
            STARTUP INNOVATION
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-sora text-white">
            Ready to Transform Your Campus Operations?
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Schedule a customized live presentation and sandbox walkthrough for your college Principal, HODs, and Examination Committee.
          </p>
        </div>

        <Link
          to="/contact"
          className="btn-vibrant px-8 py-4 rounded-2xl text-xs font-extrabold font-sora shadow-xl shrink-0 flex items-center gap-2"
        >
          <span>Schedule Campus Presentation</span>
          <i className="fas fa-arrow-right text-xs"></i>
        </Link>
      </div>

    </div>
  );
}
