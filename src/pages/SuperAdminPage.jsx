import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SuperAdminPage() {
  const [orgs, setOrgs] = useState([
    { orgId: 'svck', name: 'SV College of Engineering', code: 'SVCK', db: 'wb_org_svck', status: 'Active', students: 2450, staff: 180, ipLock: true },
    { orgId: 'aits', name: 'Annamacharya Inst of Tech & Sci', code: 'AITS', db: 'wb_org_aits', status: 'Active', students: 3100, staff: 220, ipLock: true },
    { orgId: 'jntuk', name: 'JNTU Kakinada Affiliated Campus', code: 'JNTUK', db: 'wb_org_jntuk', status: 'Active', students: 4800, staff: 350, ipLock: false }
  ]);

  const toggleIpLock = (orgId) => {
    setOrgs(orgs.map(o => o.orgId === orgId ? { ...o, ipLock: !o.ipLock } : o));
  };

  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-purple-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-purple-600 font-extrabold">Tier 3: Super Admin Portal</span>
      </div>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white p-8 sm:p-14 shadow-2xl">
        <div className="absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&auto=format&fit=crop&q=80')` }}></div>

        <div className="relative z-10 space-y-6 max-w-3xl">
          <span className="bg-purple-500/30 text-purple-300 border border-purple-400/40 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md">
            TIER 3 ARCHITECTURE — SUPER ADMIN MASTER CONTROL
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-sora tracking-tight leading-tight">
            Centralized Multi-Tenant Database Orchestration
          </h1>
          <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed">
            The top-level governance console enabling platform owners to onboard new institutions, manage physical MongoDB tenant databases (`wb_org_[orgId]`), monitor storage quotas, and enforce global lab IP lockdown policies.
          </p>
        </div>
      </div>

      {/* Core Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="vibrant-card-purple p-8 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center text-xl font-bold">
            <i className="fas fa-database"></i>
          </div>
          <h3 className="text-xl font-extrabold font-sora text-slate-900">Physical MongoDB Tenant Isolation</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            When a new college registers, WorkBench provisions a dedicated physical MongoDB database (`wb_org_[orgId]`). This eliminates cross-tenant data leak risks and preserves strict institutional privacy.
          </p>
        </div>

        <div className="vibrant-card-purple p-8 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center text-xl font-bold">
            <i className="fas fa-shield-alt"></i>
          </div>
          <h3 className="text-xl font-extrabold font-sora text-slate-900">Global & Org Lab IP Restriction Toggles</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Super Admins can globally enforce or relax computer lab IP whitelisting per institution. Allows emergency bypass during remote testing or strict lockdown during university final examinations.
          </p>
        </div>
      </div>

      {/* Live Interactive Control Panel */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <h3 className="text-2xl font-extrabold font-sora text-white flex items-center gap-3">
              <i className="fas fa-sliders-h text-purple-400"></i>
              <span>Super Admin Control Simulation</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">Toggle institution IP lockdown switches live to test multi-tenant governance</p>
          </div>
          <span className="bg-purple-950 text-purple-300 font-mono text-xs font-bold px-4 py-1.5 rounded-full border border-purple-800 shrink-0">
            SYSTEM VERSION 2.4
          </span>
        </div>

        <div className="space-y-4">
          {orgs.map((org) => (
            <div key={org.orgId} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 font-extrabold text-base text-white">
                  <span>{org.name}</span>
                  <span className="bg-purple-950 text-purple-300 font-mono text-xs px-2.5 py-0.5 rounded border border-purple-800">{org.code}</span>
                </div>
                <div className="text-xs font-mono text-slate-400 mt-2">
                  Database: <span className="text-purple-400">{org.db}</span> • Students: {org.students} • Staff: {org.staff}
                </div>
              </div>

              <button
                onClick={() => toggleIpLock(org.orgId)}
                className={`px-5 py-3 rounded-xl text-xs font-extrabold transition flex items-center gap-2 border shrink-0 ${
                  org.ipLock
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-800 hover:bg-emerald-900/60'
                    : 'bg-rose-950 text-rose-300 border-rose-800 hover:bg-rose-900/60'
                }`}
              >
                <i className={`fas ${org.ipLock ? 'fa-lock text-emerald-400' : 'fa-lock-open text-rose-400'}`}></i>
                <span>{org.ipLock ? 'IP Lockdown ENABLED' : 'IP Lockdown DISABLED'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
