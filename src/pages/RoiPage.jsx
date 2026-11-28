import React from 'react';
import { Link } from 'react-router-dom';

export default function RoiPage() {
  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-indigo-600 font-extrabold">College Client ROI & Value Proposal</span>
      </div>

      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-black font-sora px-4 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider shadow-sm">
          COLLEGE CLIENT ROI & VALUE PROPOSITION
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-sora text-slate-900 tracking-tight">
          Why Institutions Partner with WorkBench
        </h1>
        <p className="text-base text-slate-600 leading-relaxed font-normal">
          Discover how digitalizing campus operations delivers paper savings, eliminates proxy attendance, and ensures total NAAC/NIRF audit compliance.
        </p>
      </div>

      {/* Benefits Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="vibrant-card-emerald p-8 space-y-4">
          <div className="text-xs font-extrabold font-sora text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full w-max border border-emerald-200 uppercase">
            100% Digital Exams
          </div>
          <h3 className="text-xl font-extrabold font-sora text-slate-900">Zero Exam Paper Printing Costs</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Save lakhs annually on physical question paper printing, answer booklet purchasing, distribution logistics, and manual evaluation.
          </p>
        </div>

        <div className="vibrant-card-blue p-8 space-y-4">
          <div className="text-xs font-extrabold font-sora text-blue-800 bg-blue-100 px-3.5 py-1.5 rounded-full w-max border border-blue-200 uppercase">
            0% Proxy Rate
          </div>
          <h3 className="text-xl font-extrabold font-sora text-slate-900">Eliminate Proxy Attendance</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Computer lab IPv4 subnet whitelisting guarantees students can only attempt examinations and mark attendance from authorized campus computer labs.
          </p>
        </div>

        <div className="vibrant-card-purple p-8 space-y-4">
          <div className="text-xs font-extrabold font-sora text-purple-800 bg-purple-100 px-3.5 py-1.5 rounded-full w-max border border-purple-200 uppercase">
            Instant Audit Ready
          </div>
          <h3 className="text-xl font-extrabold font-sora text-slate-900">NAAC & NIRF Compliance Reports</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Generate institution-wide academic registers, attendance eligibility reports (&gt;=75%), and grade distribution dossiers in seconds.
          </p>
        </div>
      </div>

      {/* 24-Hour Campus Onboarding Guide */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl space-y-10 border border-slate-800">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="bg-indigo-950 text-indigo-300 font-mono text-xs font-bold px-4 py-1.5 rounded-full border border-indigo-800 uppercase">
            TURNKEY DEPLOYMENT
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-sora text-white">24-Hour Onboarding Roadmap</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-xs">
          <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-12 h-12 rounded-full bg-indigo-600 font-black font-sora text-white mx-auto flex items-center justify-center text-base shadow">1</div>
            <h4 className="font-extrabold font-sora text-white text-base">Provision College Org DB</h4>
            <p className="text-slate-400 font-normal leading-relaxed text-xs">Super Admin provisions tenant database (wb_org_[code]) and seeds branch templates.</p>
          </div>

          <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-12 h-12 rounded-full bg-indigo-600 font-black font-sora text-white mx-auto flex items-center justify-center text-base shadow">2</div>
            <h4 className="font-extrabold font-sora text-white text-base">Register Lab IP & Students</h4>
            <p className="text-slate-400 font-normal leading-relaxed text-xs">College Admin registers lab IPv4 subnets and imports student/faculty rosters.</p>
          </div>

          <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-12 h-12 rounded-full bg-indigo-600 font-black font-sora text-white mx-auto flex items-center justify-center text-base shadow">3</div>
            <h4 className="font-extrabold font-sora text-white text-base">Go Live Campus-Wide</h4>
            <p className="text-slate-400 font-normal leading-relaxed text-xs">Lecturers mark period attendance and students log in for secure lockdown exams.</p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            to="/contact"
            className="btn-vibrant px-8 py-4 text-xs font-extrabold font-sora rounded-2xl shadow-xl inline-flex items-center gap-3"
          >
            <span>Request Customized Client Proposal</span>
            <i className="fas fa-arrow-right text-xs"></i>
          </Link>
        </div>
      </div>

    </div>
  );
}
