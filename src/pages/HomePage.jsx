import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="space-y-24 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Hero Banner with Dynamic Gradient Backdrop */}
      <section className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-16 lg:p-20">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400&auto=format&fit=crop&q=80')` }}
        ></div>

        <div className="relative z-10 max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-xs font-extrabold font-sora text-indigo-300 backdrop-blur-md">
            <i className="fas fa-sparkles text-amber-400"></i>
            <span>ENTERPRISE MULTI-TENANT CAMPUS OPERATING SYSTEM</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sora tracking-tight leading-tight">
            Autonomous <span className="gradient-text-primary">Multi-Tenant Campus ERP</span> & Proctored Exam Security
          </h1>

          <p className="text-base sm:text-xl text-slate-200 font-normal leading-relaxed max-w-3xl">
            A complete 3-Tier platform bridging Tier 1 Students, Tier 2 College Admins/HODs, and Tier 3 Super Admins. Engineered with physical MongoDB database isolation, computer lab IPv4 whitelisting, online compilers, and instant verified A4 student dossiers.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/student-tier"
              className="btn-vibrant px-8 py-4 rounded-2xl font-extrabold font-sora text-sm transition flex items-center gap-3"
            >
              <i className="fas fa-graduation-cap text-indigo-200"></i>
              <span>Explore Tier 1: Student Ecosystem</span>
            </Link>

            <Link
              to="/sandbox"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-extrabold font-sora text-sm rounded-2xl border border-white/20 transition flex items-center gap-2 backdrop-blur-md"
            >
              <i className="fas fa-laptop-code text-indigo-300"></i>
              <span>Launch Interactive Sandbox</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Vibrant Metric Cards Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="vibrant-card-emerald p-8 text-center space-y-2">
          <div className="text-4xl font-extrabold font-sora gradient-text-emerald">7 Services</div>
          <div className="text-sm font-extrabold font-sora text-slate-900">Tier 1: Students</div>
          <div className="text-xs text-slate-500 leading-normal font-medium">Exams, Compilers, Materials & LMS</div>
        </div>

        <div className="vibrant-card-blue p-8 text-center space-y-2">
          <div className="text-4xl font-extrabold font-sora text-blue-600">7 Pillars</div>
          <div className="text-sm font-extrabold font-sora text-slate-900">Tier 2: College Admins</div>
          <div className="text-xs text-slate-500 leading-normal font-medium">HOD Scoping, Student & Exam CRUD</div>
        </div>

        <div className="vibrant-card-purple p-8 text-center space-y-2">
          <div className="text-4xl font-extrabold font-sora text-purple-600">100%</div>
          <div className="text-sm font-extrabold font-sora text-slate-900">Tier 3: Super Admins</div>
          <div className="text-xs text-slate-500 leading-normal font-medium">Physical MongoDB Isolation (wb_org_[id])</div>
        </div>

        <div className="vibrant-card p-8 text-center space-y-2">
          <div className="text-4xl font-extrabold font-sora gradient-text-primary">0%</div>
          <div className="text-sm font-extrabold font-sora text-slate-900">Exam Proxy Rate</div>
          <div className="text-xs text-slate-500 leading-normal font-medium">Subnet IPv4 Whitelisted Lab Guard</div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section className="vibrant-card p-8 sm:p-14 rounded-3xl border-2 border-indigo-200 shadow-2xl space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="bg-indigo-100 text-indigo-800 text-xs font-black font-sora px-4 py-1.5 rounded-full border border-indigo-200 uppercase tracking-wider">
              ABOUT WORKBENCH ERP
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">
              Modernizing Campus Operations Across Autonomous Institutions
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              WorkBench was engineered from the ground up to solve the core challenges faced by modern Indian universities and autonomous colleges: paper question sheet overhead, proxy exam attendance, and complex multi-department governance.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-800 pt-2">
              <div className="flex items-center gap-3 bg-indigo-50/60 p-3.5 rounded-xl border border-indigo-100">
                <i className="fas fa-check-circle text-indigo-600 text-base"></i>
                <span>100% Physical MongoDB Database Separation</span>
              </div>
              <div className="flex items-center gap-3 bg-indigo-50/60 p-3.5 rounded-xl border border-indigo-100">
                <i className="fas fa-check-circle text-indigo-600 text-base"></i>
                <span>Computer Lab IPv4 Subnet Lock Proctoring</span>
              </div>
              <div className="flex items-center gap-3 bg-indigo-50/60 p-3.5 rounded-xl border border-indigo-100">
                <i className="fas fa-check-circle text-indigo-600 text-base"></i>
                <span>Branch-Isolated HOD Scoping & Student CRUD</span>
              </div>
              <div className="flex items-center gap-3 bg-indigo-50/60 p-3.5 rounded-xl border border-indigo-100">
                <i className="fas fa-check-circle text-indigo-600 text-base"></i>
                <span>Instant Verified A4 Master Report Cards</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="btn-vibrant px-6 py-3 rounded-xl text-xs font-extrabold font-sora inline-flex items-center gap-2"
              >
                <span>Read Full WorkBench Story & Mission</span>
                <i className="fas fa-arrow-right text-xs"></i>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80"
                alt="About WorkBench Campus Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <div className="font-extrabold font-sora text-sm">Enterprise Campus Technology</div>
                <div className="text-[11px] text-slate-300 font-medium">Powering Autonomous Engineering Colleges</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tier Overview Cards with Color Coding & Images */}
      <section className="space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-black font-sora px-4 py-1.5 rounded-full border border-indigo-200 uppercase tracking-wider">
            DECOUPLED 3-TIER ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">
            Tailored Stakeholder Portals
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Explore the platform tiers below from Tier 1 Student Services to Tier 3 Super Admin Control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Tier 1 Card: Students (Emerald Theme) */}
          <div className="vibrant-card-emerald overflow-hidden flex flex-col justify-between group">
            <div className="h-52 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
                alt="Tier 1 Student Ecosystem"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              <span className="absolute bottom-4 left-5 bg-emerald-600 text-white font-sora text-xs font-extrabold px-3 py-1 rounded-lg uppercase shadow-md">
                Tier 1 Portal
              </span>
            </div>

            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <h3 className="text-xl font-extrabold font-sora text-slate-900">Tier 1: Student Ecosystem</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Academic materials for all regulations, in-browser online code compilers, lab software downloads, attendance tracking, EduTech courses, and proctored lockdown exams.
                </p>
              </div>

              <Link
                to="/student-tier"
                className="w-full py-3.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-xl text-center transition flex items-center justify-center gap-2 border border-emerald-200 font-sora shadow-sm"
              >
                <span>Inspect Tier 1 Student Portal</span>
                <i className="fas fa-arrow-right text-xs"></i>
              </Link>
            </div>
          </div>

          {/* Tier 2 Card: College Admins (Blue Theme) */}
          <div className="vibrant-card-blue overflow-hidden flex flex-col justify-between group">
            <div className="h-52 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80"
                alt="Tier 2 College Admin Governance"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              <span className="absolute bottom-4 left-5 bg-blue-600 text-white font-sora text-xs font-extrabold px-3 py-1 rounded-lg uppercase shadow-md">
                Tier 2 Portal
              </span>
            </div>

            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></span>
                  <h3 className="text-xl font-extrabold font-sora text-slate-900">Tier 2: College Admin & HOD</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Campus governance portal with HOD department scoping, student database CRUD, period attendance registers, curriculum subjects, and printable PDF dossiers.
                </p>
              </div>

              <Link
                to="/org-admin-tier"
                className="w-full py-3.5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-extrabold text-xs rounded-xl text-center transition flex items-center justify-center gap-2 border border-blue-200 font-sora shadow-sm"
              >
                <span>Inspect Tier 2 Admin Portal</span>
                <i className="fas fa-arrow-right text-xs"></i>
              </Link>
            </div>
          </div>

          {/* Tier 3 Card: Super Admins (Purple Theme) */}
          <div className="vibrant-card-purple overflow-hidden flex flex-col justify-between group">
            <div className="h-52 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80"
                alt="Tier 3 Super Admin Control"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              <span className="absolute bottom-4 left-5 bg-purple-600 text-white font-sora text-xs font-extrabold px-3 py-1 rounded-lg uppercase shadow-md">
                Tier 3 Portal
              </span>
            </div>

            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-ping"></span>
                  <h3 className="text-xl font-extrabold font-sora text-slate-900">Tier 3: Super Admin Portal</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Platform owner console for provisioning tenant databases (`wb_org_[code]`), mapping college roll numbers, and monitoring global storage quotas.
                </p>
              </div>

              <Link
                to="/super-admin-tier"
                className="w-full py-3.5 bg-purple-50 hover:bg-purple-100 text-purple-800 font-extrabold text-xs rounded-xl text-center transition flex items-center justify-center gap-2 border border-purple-200 font-sora shadow-sm"
              >
                <span>Inspect Tier 3 Super Admin Portal</span>
                <i className="fas fa-arrow-right text-xs"></i>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white p-10 sm:p-14 rounded-3xl border border-indigo-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <span className="bg-emerald-500/20 text-emerald-300 text-xs font-extrabold font-sora px-3.5 py-1 rounded-full uppercase border border-emerald-500/30">
            INTERACTIVE CLIENT SANDBOX
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-sora text-white">
            Test Drive WorkBench Live
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Test real IPv4 security verification, online code compilers, student dossier generation, and attendance calculations directly inside your browser.
          </p>
        </div>

        <Link
          to="/sandbox"
          className="btn-vibrant px-8 py-4 rounded-2xl text-xs font-extrabold font-sora shadow-xl shrink-0 flex items-center gap-2"
        >
          <span>Launch Interactive Studio</span>
          <i className="fas fa-chevron-right text-xs"></i>
        </Link>
      </section>

    </div>
  );
}
