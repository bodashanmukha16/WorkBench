import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Overview', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Tier 1: Students', path: '/student-tier' },
    { label: 'Tier 2: College Admins', path: '/org-admin-tier' },
    { label: 'Tier 3: Super Admins', path: '/super-admin-tier' },
    { label: 'Live Sandbox', path: '/sandbox' },
    { label: 'Client ROI', path: '/roi-benefits' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-inter text-slate-900 relative overflow-x-hidden">
      
      {/* Background Ambient Color Orbs */}
      <div className="fixed top-0 left-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-indigo-200/40 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10 animate-float"></div>
      <div className="fixed bottom-10 right-1/4 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-emerald-200/40 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10"></div>
      <div className="fixed top-1/2 right-10 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-purple-200/30 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none -z-10"></div>

      {/* Top Announcement Ticker */}
      <div className="gradient-bg-primary text-white text-[11px] sm:text-xs py-2 px-4 text-center font-bold tracking-wide flex items-center justify-center gap-2 shadow-sm">
        <span className="bg-white/20 text-white font-mono text-[9px] sm:text-[10px] uppercase font-black px-2 py-0.5 rounded shrink-0">
          STARTUP SHOWCASE
        </span>
        <span className="truncate">WorkBench Multi-Tenant Campus ERP & Exam Security Platform</span>
      </div>

      {/* Main Impressive Executive Dark Header (No Plain White!) */}
      <header className="sticky top-0 z-50 vibrant-nav-dark h-16 sm:h-20 px-4 sm:px-6 lg:px-12 flex items-center justify-between text-white">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-bg-primary flex items-center justify-center text-white text-base sm:text-lg font-black shadow-lg shadow-indigo-500/40 transform group-hover:scale-105 transition border border-indigo-400/30">
              <i className="fas fa-cubes"></i>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold font-sora tracking-tight text-white leading-none">
                Work<span className="gradient-text-emerald">Bench</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-semibold tracking-wide block mt-0.5 sm:mt-1">
                Campus ERP Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links Container */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-md">
            {navLinks.map((item, idx) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  className={`px-3 py-1.5 xl:px-3.5 xl:py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'gradient-bg-primary text-white shadow-lg shadow-indigo-500/30 font-extrabold border border-indigo-400/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="btn-vibrant px-5 sm:px-6 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border border-indigo-400/30"
            >
              <i className="fas fa-phone text-indigo-200"></i>
              <span>Contact Us</span>
            </Link>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 sm:p-2.5 rounded-xl bg-slate-900 text-indigo-400 hover:bg-slate-800 transition text-base sm:text-lg border border-slate-800 shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>

        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 sm:top-20 z-40 bg-slate-950/95 backdrop-blur-2xl text-white border-b border-indigo-900/50 p-6 shadow-2xl space-y-4 animate-fade-in">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item, idx) => (
              <Link
                key={idx}
                to={item.path}
                className={`px-4 py-3 rounded-xl text-sm font-bold transition ${
                  location.pathname === item.path
                    ? 'gradient-bg-primary text-white shadow-md border border-indigo-400/30'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-800">
            <Link
              to="/contact"
              className="w-full btn-vibrant py-3 rounded-xl text-xs font-bold text-center block"
            >
              Contact Us & Book Demo
            </Link>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {children}
      </main>

      {/* Impressive Dark Executive Slate & Indigo Footer */}
      <footer className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white border-t border-slate-800 py-16 px-6 lg:px-12 text-sm mt-24 shadow-2xl relative">
        
        {/* Subtle Decorative Ambient Line */}
        <div className="absolute top-0 inset-x-0 h-1 gradient-bg-primary opacity-80"></div>

        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            
            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-bg-primary text-white flex items-center justify-center font-black text-lg shadow-lg">
                  <i className="fas fa-cubes"></i>
                </div>
                <span className="text-2xl font-extrabold font-sora text-white">WorkBench</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Autonomous multi-tenant enterprise ERP bridging Tier 1 Students, Tier 2 College Admins, and Tier 3 Super Admins with physical MongoDB isolation and computer lab IPv4 security.
              </p>
              <div className="flex items-center gap-3 text-slate-400 pt-2">
                <Link to="/contact" className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800 text-xs hover:text-indigo-400 hover:border-indigo-500 transition">
                  <i className="fas fa-envelope"></i>
                </Link>
                <Link to="/contact" className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800 text-xs hover:text-emerald-400 hover:border-emerald-500 transition">
                  <i className="fas fa-phone"></i>
                </Link>
                <Link to="/contact" className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800 text-xs hover:text-blue-400 hover:border-blue-500 transition">
                  <i className="fas fa-location-dot"></i>
                </Link>
              </div>
            </div>

            <div>
              <h5 className="font-extrabold font-sora text-white text-xs uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Platform Overview</h5>
              <ul className="space-y-2.5 text-xs font-medium text-slate-300">
                <li><Link to="/about" className="hover:text-indigo-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-indigo-500"></i><span>About WorkBench</span></Link></li>
                <li><Link to="/student-tier" className="hover:text-emerald-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-emerald-500"></i><span>Tier 1: Student Ecosystem</span></Link></li>
                <li><Link to="/org-admin-tier" className="hover:text-blue-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-blue-500"></i><span>Tier 2: College Admin & HOD</span></Link></li>
                <li><Link to="/super-admin-tier" className="hover:text-purple-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-purple-500"></i><span>Tier 3: Super Admin Control</span></Link></li>
              </ul>
            </div>

            <div>
              <h5 className="font-extrabold font-sora text-white text-xs uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Connect & Support</h5>
              <ul className="space-y-2.5 text-xs font-medium text-slate-300">
                <li><Link to="/contact" className="hover:text-amber-400 transition flex items-center gap-2 font-extrabold text-amber-300"><i className="fas fa-chevron-right text-[9px] text-amber-500"></i><span>Contact Us</span></Link></li>
                <li><Link to="/sandbox" className="hover:text-indigo-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-indigo-500"></i><span>Test Drive Sandbox</span></Link></li>
                <li><Link to="/roi-benefits" className="hover:text-emerald-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-emerald-500"></i><span>Client ROI & Value Proposal</span></Link></li>
                <li><Link to="/contact" className="hover:text-blue-400 transition flex items-center gap-2"><i className="fas fa-chevron-right text-[9px] text-blue-500"></i><span>Book Campus Presentation</span></Link></li>
              </ul>
            </div>

            <div>
              <h5 className="font-extrabold font-sora text-white text-xs uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Direct Contact</h5>
              <div className="space-y-2.5 text-xs text-slate-300 font-mono">
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                  <i className="fas fa-phone text-emerald-400 text-xs"></i>
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                  <i className="fas fa-envelope text-blue-400 text-xs"></i>
                  <span className="truncate">contact@workbench.edu.in</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                  <i className="fas fa-location-dot text-indigo-400 text-xs"></i>
                  <span className="truncate">Tirupati & Hyderabad, IN</span>
                </div>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>© {new Date().getFullYear()} WorkBench Enterprise Campus Operating System. All rights reserved.</div>
            <div className="font-mono text-slate-400 text-[11px]">React 18 • Executive Dark Glassmorphism Header</div>
          </div>

        </div>
      </footer>

    </div>
  );
}
