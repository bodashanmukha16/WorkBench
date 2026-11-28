import React, { useState } from 'react';

export default function OnboardingModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    collegeName: '',
    contactName: '',
    designation: 'Principal / Director',
    email: '',
    phone: '',
    estimatedStudents: '2000-5000'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative animate-pulse-glow">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center transition"
        >
          <i className="fas fa-times"></i>
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl mx-auto border border-emerald-200">
              <i className="fas fa-check"></i>
            </div>
            <h3 className="text-2xl font-black text-slate-900">Demo Request Submitted!</h3>
            <p className="text-xs text-slate-600 font-medium max-w-sm mx-auto">
              Thank you for expressing interest in WorkBench Enterprise Campus ERP. Our engineering team will contact you within 24 hours with custom sandbox credentials and onboarding details.
            </p>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2.5 bg-slate-900 text-white font-extrabold text-xs rounded-xl shadow transition"
            >
              Back to Client Showcase
            </button>
          </div>
        ) : (
          <>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                  COLLEGE CLIENT ONBOARDING
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                Schedule Live Campus Demo
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Experience WorkBench live for your institution. Fill in your college details for a customized pitch and sandbox demo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-extrabold mb-1">Institution / College Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SV College of Engineering"
                  value={formData.collegeName}
                  onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-extrabold mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. / Prof. Name"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-extrabold mb-1">Designation</label>
                  <select
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="w-full px-3 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Principal / Director">Principal / Director</option>
                    <option value="Head of Department (HOD)">Head of Department (HOD)</option>
                    <option value="Controller of Exams">Controller of Exams</option>
                    <option value="IT Administrator">IT Administrator</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-extrabold mb-1">Official Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@college.edu.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-extrabold mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 gradient-bg-primary hover:opacity-95 text-white font-extrabold rounded-xl shadow-lg shadow-indigo-200 transition"
                >
                  Request Client Pitch & Demo
                </button>
              </div>
            </form>
          </>
        )}

      </div>
    </div>
  );
}
