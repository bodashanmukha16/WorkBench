import React, { useState } from 'react';
import { TIERS_DATA } from '../data/workbenchDocs';

export default function TierArchitecture() {
  const [activeTierKey, setActiveTierKey] = useState('superadmin');

  const activeTier = TIERS_DATA[activeTierKey];

  return (
    <section id="tiers" className="py-20 px-6 md:px-12 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-black px-3.5 py-1.5 rounded-full border border-indigo-200 uppercase tracking-widest">
            3-TIER ENTERPRISE ARCHITECTURE CONCEPT
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Role-Scoped Governance & Isolated Control
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            WorkBench partitions college management into 3 decoupled tiers, providing exact administrative scoping, security lockdown, and seamless academic workflow.
          </p>
        </div>

        {/* Tier Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 bg-slate-100 p-2 rounded-2xl border border-slate-200 max-w-3xl mx-auto">
          {Object.keys(TIERS_DATA).map((key) => {
            const t = TIERS_DATA[key];
            const isActive = activeTierKey === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTierKey(key)}
                className={`flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2.5 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-md border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${key === 'superadmin' ? 'bg-indigo-600' : key === 'orgadmin' ? 'bg-blue-600' : 'bg-emerald-600'}`}></span>
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 font-mono uppercase leading-none">{t.tier}</div>
                  <div className="text-xs font-black mt-0.5">{t.title.split(' ')[0]} {t.title.split(' ')[1]}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier Content Showcase Grid */}
        <div className={`light-glass-card rounded-3xl p-6 sm:p-10 border ${activeTier.borderColor} transition-all duration-300`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${activeTier.badgeColor} uppercase tracking-widest`}>
                  {activeTier.badge} • {activeTier.tier}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-2">
                  {activeTier.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-indigo-600">
                  {activeTier.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                {activeTier.description}
              </p>

              {/* Feature List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {activeTier.features.map((feat, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
                    <div className="flex items-center gap-2">
                      <i className="fas fa-check-circle text-indigo-600 text-xs"></i>
                      <h5 className="text-xs font-extrabold text-slate-900">{feat.name}</h5>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium leading-normal pl-5">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Interactive Mockup / Data Sandbox Column */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-slate-900 text-slate-100 rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-800 space-y-4">
                
                {/* Mockup Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-[11px] font-mono text-slate-400 pl-2">
                      {activeTierKey === 'superadmin' ? 'superadmin.workbench.edu' : activeTierKey === 'orgadmin' ? 'admin.workbench.edu/svck' : 'student.workbench.edu/exam'}
                    </span>
                  </div>
                  <span className="bg-indigo-950 text-indigo-300 border border-indigo-800/60 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold">
                    LIVE PREVIEW
                  </span>
                </div>

                {/* Tier Specific Data Preview Box */}
                {activeTierKey === 'superadmin' && (
                  <div className="space-y-3">
                    <div className="text-xs font-extrabold text-slate-300 flex items-center justify-between">
                      <span>Registered Organization Databases</span>
                      <span className="text-indigo-400 font-mono text-[11px]">3 Tenant Databases</span>
                    </div>

                    <div className="space-y-2">
                      {activeTier.demoPreview.activeColleges.map((col, idx) => (
                        <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-white flex items-center gap-2">
                              <span>{col.name}</span>
                              <span className="bg-purple-950 text-purple-300 font-mono text-[10px] px-1.5 py-0.2 rounded border border-purple-800/50">{col.code}</span>
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono mt-0.5">DB: {col.db} • {col.students} Students</div>
                          </div>
                          <span className="bg-emerald-950 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded border border-emerald-800/50">
                            {col.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTierKey === 'orgadmin' && (
                  <div className="space-y-3">
                    <div className="text-xs font-extrabold text-slate-300 flex items-center justify-between">
                      <span>Student Master Dossier Report</span>
                      <span className="text-emerald-400 font-mono text-[11px]">SVCK Org DB</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <div>
                          <div className="font-black text-white">{activeTier.demoPreview.sampleStudent.fullname}</div>
                          <div className="text-[10px] font-mono text-purple-400 font-bold">REG ROLL NO: {activeTier.demoPreview.sampleStudent.rollNumber}</div>
                        </div>
                        <div className="text-right">
                          <span className="bg-emerald-950 text-emerald-300 font-bold text-[10px] px-2 py-0.5 rounded border border-emerald-800/60">
                            {activeTier.demoPreview.sampleStudent.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                        <div className="bg-slate-900 p-2 rounded-xl text-center">
                          <div className="text-slate-400 text-[9px] uppercase font-sans font-bold">Overall Attendance</div>
                          <div className="text-emerald-400 font-extrabold text-sm">{activeTier.demoPreview.sampleStudent.overallAttendance}</div>
                        </div>
                        <div className="bg-slate-900 p-2 rounded-xl text-center">
                          <div className="text-slate-400 text-[9px] uppercase font-sans font-bold">Academic Avg</div>
                          <div className="text-purple-300 font-extrabold text-sm">{activeTier.demoPreview.sampleStudent.avgMarks}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTierKey === 'student' && (
                  <div className="space-y-3">
                    <div className="text-xs font-extrabold text-slate-300 flex items-center justify-between">
                      <span>Proctored Exam Guard & IP Verification</span>
                      <span className="text-blue-400 font-mono text-[11px]">Lab Network Guard</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
                      <div className="bg-emerald-950/60 border border-emerald-800/60 p-2.5 rounded-xl text-emerald-300 font-bold text-[11px] flex items-center gap-2">
                        <i className="fas fa-check-circle"></i>
                        <span>{activeTier.demoPreview.examCard.ipStatus}</span>
                      </div>

                      <div>
                        <div className="font-extrabold text-white">{activeTier.demoPreview.examCard.title}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Code: {activeTier.demoPreview.examCard.code} • Duration: {activeTier.demoPreview.examCard.duration} • Marks: {activeTier.demoPreview.examCard.totalMarks}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
