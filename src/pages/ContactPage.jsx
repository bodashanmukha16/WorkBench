import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    collegeName: '',
    contactName: '',
    designation: 'Principal / Director',
    email: '',
    phone: '',
    preferredDate: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-indigo-600 font-extrabold">Contact Us & Campus Onboarding</span>
      </div>

      {/* Hero Banner with Sapphire Gradient */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-14 shadow-2xl">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&auto=format&fit=crop&q=80')` }}
        ></div>

        <div className="relative z-10 space-y-6 max-w-4xl">
          <span className="bg-indigo-500/30 text-indigo-300 border border-indigo-400/40 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md">
            CONNECT WITH WORKBENCH ENGINEERING TEAM
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-sora tracking-tight leading-tight">
            Schedule a Live Campus Presentation & Demo
          </h1>
          <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-3xl">
            Have questions about physical MongoDB multi-tenancy, computer lab IPv4 exam locks, or campus onboarding? Contact our engineering leadership directly or request a live presentation.
          </p>
        </div>
      </div>

      {/* Contact Details Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* HQ Address Card */}
        <div className="vibrant-card p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center text-xl font-bold">
              <i className="fas fa-location-dot"></i>
            </div>
            <h3 className="text-lg font-extrabold font-sora text-slate-900">Headquarters Address</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              WorkBench Tech Park Towers, 4th Floor, High-Tech Campus Road, Tirupati & Hyderabad, AP/TS, India.
            </p>
          </div>
          <span className="text-[10px] font-extrabold font-mono text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full uppercase w-max border border-indigo-200">
            HQ CAMPUS OFFICE
          </span>
        </div>

        {/* Phone & WhatsApp Card */}
        <div className="vibrant-card-emerald p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-xl font-bold">
              <i className="fas fa-phone-volume"></i>
            </div>
            <h3 className="text-lg font-extrabold font-sora text-slate-900">Phone & WhatsApp Direct</h3>
            <div className="space-y-1 text-xs text-slate-700 font-bold font-mono">
              <div>📞 +91 98765 43210 (Sales & Onboarding)</div>
              <div>💬 +91 91234 56789 (24/7 Exam Support)</div>
            </div>
          </div>
          <span className="text-[10px] font-extrabold font-mono text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase w-max border border-emerald-200">
            DIRECT PHONE & WHATSAPP
          </span>
        </div>

        {/* Official Email Card */}
        <div className="vibrant-card-blue p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center text-xl font-bold">
              <i className="fas fa-envelope-open-text"></i>
            </div>
            <h3 className="text-lg font-extrabold font-sora text-slate-900">Official Communication</h3>
            <div className="space-y-1 text-xs text-slate-700 font-bold font-mono">
              <div>✉️ contact@workbench.edu.in</div>
              <div>✉️ demo@workbench.edu.in</div>
            </div>
          </div>
          <span className="text-[10px] font-extrabold font-mono text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase w-max border border-blue-200">
            OFFICIAL EMAILS
          </span>
        </div>

        {/* Leadership & Hours Card */}
        <div className="vibrant-card-purple p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center text-xl font-bold">
              <i className="fas fa-user-shield"></i>
            </div>
            <h3 className="text-lg font-extrabold font-sora text-slate-900">Leadership & Hours</h3>
            <div className="space-y-1 text-xs text-slate-600 font-medium">
              <div className="font-bold text-slate-900">Founder: Shanmukha Boda</div>
              <div>Mon - Sat: 9:00 AM - 7:00 PM IST</div>
              <div className="text-[11px] text-purple-600 font-bold">24/7 Support during Exam Seasons</div>
            </div>
          </div>
          <span className="text-[10px] font-extrabold font-mono text-purple-700 bg-purple-50 px-3 py-1 rounded-full uppercase w-max border border-purple-200">
            ENGINEERSHIP TEAM
          </span>
        </div>

      </div>

      {/* Interactive Presentation & Proposal Request Form */}
      <div className="vibrant-card p-8 sm:p-14 rounded-3xl border-2 border-indigo-200 shadow-2xl space-y-8 max-w-4xl mx-auto">
        
        {submitted ? (
          <div className="text-center py-12 space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto border border-emerald-200 shadow-md">
              <i className="fas fa-check"></i>
            </div>
            <h2 className="text-3xl font-extrabold font-sora text-slate-900">Campus Demo Request Received!</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed font-normal">
              Thank you for reaching out! Founder Shanmukha Boda and our engineering leadership team will contact your institution within 24 hours with custom sandbox credentials and onboarding details.
            </p>
            <Link
              to="/"
              className="btn-vibrant px-8 py-3.5 text-xs font-extrabold font-sora rounded-xl shadow inline-flex items-center gap-2"
            >
              <i className="fas fa-home"></i>
              <span>Back to Executive Overview</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              <span className="bg-indigo-100 text-indigo-800 text-xs font-extrabold font-sora px-3.5 py-1 rounded-full border border-indigo-200 uppercase tracking-wider">
                COLLEGE CLIENT ONBOARDING
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900 tracking-tight">
                Request Live Campus Presentation & Sandbox Access
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Fill in your college details below to schedule an in-person or virtual campus presentation for your Director, HODs, and Examination Committee.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 text-sm font-sans pt-2">
              
              <div>
                <label className="block text-slate-800 font-extrabold mb-2 font-sora text-xs uppercase tracking-wider">Institution / College Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SV College of Engineering (SVCK)"
                  value={formData.collegeName}
                  onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-300 rounded-2xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-800 font-extrabold mb-2 font-sora text-xs uppercase tracking-wider">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. / Prof. Name"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-300 rounded-2xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-slate-800 font-extrabold mb-2 font-sora text-xs uppercase tracking-wider">Designation</label>
                  <select
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-300 rounded-2xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500 text-sm"
                  >
                    <option value="Principal / Director">Principal / Director</option>
                    <option value="Head of Department (HOD)">Head of Department (HOD)</option>
                    <option value="Controller of Exams">Controller of Exams</option>
                    <option value="IT Administrator">IT Administrator</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-800 font-extrabold mb-2 font-sora text-xs uppercase tracking-wider">Official College Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@college.edu.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-300 rounded-2xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-slate-800 font-extrabold mb-2 font-sora text-xs uppercase tracking-wider">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-300 rounded-2xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-800 font-extrabold mb-2 font-sora text-xs uppercase tracking-wider">Additional Requirements / Notes</label>
                <textarea
                  rows="3"
                  placeholder="Mention any specific department requirements, student strength, or preferred presentation dates..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-300 rounded-2xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500 text-sm"
                ></textarea>
              </div>

              <div className="pt-4 flex items-center justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto btn-vibrant px-8 py-4 rounded-2xl text-xs font-extrabold font-sora shadow-xl flex items-center justify-center gap-3"
                >
                  <i className="fas fa-paper-plane"></i>
                  <span>Submit Presentation & Demo Request</span>
                </button>
              </div>
            </form>
          </>
        )}

      </div>

    </div>
  );
}
