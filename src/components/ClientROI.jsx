import React from 'react';
import { CLIENT_BENEFITS } from '../data/workbenchDocs';

export default function ClientROI({ onOpenDemoModal }) {
  return (
    <section id="roi" className="py-20 px-6 md:px-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-black px-3.5 py-1.5 rounded-full border border-indigo-200 uppercase tracking-widest">
            COLLEGE CLIENT ROI & VALUE PROPOSITION
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Why Leading Institutions Choose WorkBench
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Transform administrative efficiency, eliminate proxy attendance, and save lakhs annually in physical paper and logistics overhead.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENT_BENEFITS.map((b, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-3">
              <div className="text-xs font-black text-indigo-600 uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full w-max border border-indigo-100">
                {b.stat}
              </div>
              <h4 className="text-base font-extrabold text-slate-900 leading-snug">{b.title}</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* 3-Step Onboarding Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="bg-indigo-900/80 text-indigo-300 text-[10px] font-mono font-bold px-3 py-1 rounded-full border border-indigo-700/60 uppercase">
              TURNKEY 24-HOUR CAMPUS DEPLOYMENT
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Get Your Institution Live in 3 Simple Steps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-black mx-auto flex items-center justify-center text-sm shadow">
                1
              </div>
              <h5 className="font-extrabold text-sm text-white">Provision College Org DB</h5>
              <p className="text-xs text-slate-400 font-medium">Super Admin provisions physical tenant database (wb_org_[code]) and seeds department templates.</p>
            </div>

            <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-black mx-auto flex items-center justify-center text-sm shadow">
                2
              </div>
              <h5 className="font-extrabold text-sm text-white">Seed Lab IP & Student Roster</h5>
              <p className="text-xs text-slate-400 font-medium">College Admin registers lab IPv4 subnets and imports student/faculty database tables.</p>
            </div>

            <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800 space-y-2">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-black mx-auto flex items-center justify-center text-sm shadow">
                3
              </div>
              <h5 className="font-extrabold text-sm text-white">Go Live Across Campus</h5>
              <p className="text-xs text-slate-400 font-medium">Lecturers mark period attendance and students log in for secure lockdown examinations.</p>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onOpenDemoModal}
              className="px-8 py-3.5 gradient-bg-primary hover:opacity-95 text-white font-extrabold rounded-2xl shadow-xl text-xs transition inline-flex items-center gap-2"
            >
              <i className="fas fa-rocket"></i>
              <span>Request College Client Proposal & Demo</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
