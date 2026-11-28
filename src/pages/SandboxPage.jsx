import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SandboxPage() {
  const [activeMode, setActiveMode] = useState('dossier');

  // Roll Number State
  const [rollInput, setRollInput] = useState('19KH1A0512');
  const [dossierOutput, setDossierOutput] = useState(null);

  // Attendance Simulator State
  const [held, setHeld] = useState(12);
  const [attended, setAttended] = useState(10);

  const handleGenerateDossier = (e) => {
    e.preventDefault();
    const r = rollInput.toUpperCase().trim();
    setDossierOutput({
      rollNumber: r,
      fullname: r === '19KH1A0512' ? 'Shanmukha Boda' : 'Harini Priya',
      branch: 'CSE',
      year: 3,
      section: 'A',
      college: 'SV College of Engineering',
      attendancePct: '83.3%',
      standing: 'Eligible (>=75%)',
      passedExams: '4 / 4 Cleared',
      verificationId: `DOC-VERIFIED-${Math.floor(100000 + Math.random() * 900000)}`
    });
  };

  const pct = held > 0 ? ((attended / held) * 100).toFixed(1) : 0;
  const status = Number(pct) >= 75 ? 'Eligible' : Number(pct) >= 65 ? 'Condonation' : 'Shortage';

  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-indigo-600 font-extrabold">Interactive Client Demo Studio</span>
      </div>

      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="bg-indigo-100 text-indigo-800 text-xs font-black font-sora px-4 py-1.5 rounded-full border border-indigo-200 uppercase tracking-wider shadow-sm">
          LIVE CLIENT DEMO STUDIO
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-sora text-slate-900 tracking-tight">
          Test Drive WorkBench Features Live
        </h1>
        <p className="text-base text-slate-600 leading-relaxed font-normal">
          Designed for college Directors, Principals, and HODs to evaluate platform functionality in real-time.
        </p>
      </div>

      {/* Sandbox Container */}
      <div className="vibrant-card p-8 sm:p-12 rounded-3xl space-y-10 max-w-4xl mx-auto border-2 border-indigo-200 shadow-2xl">
        
        {/* Mode Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 bg-slate-100 p-2.5 rounded-2xl border text-xs font-bold font-sora shadow-sm">
          <button
            onClick={() => setActiveMode('dossier')}
            className={`px-6 py-3.5 rounded-xl transition ${activeMode === 'dossier' ? 'btn-vibrant shadow-md' : 'text-slate-600 hover:text-indigo-600 hover:bg-white'}`}
          >
            1. Student Master Profile Dossier
          </button>
          <button
            onClick={() => setActiveMode('attendance')}
            className={`px-6 py-3.5 rounded-xl transition ${activeMode === 'attendance' ? 'btn-vibrant shadow-md' : 'text-slate-600 hover:text-indigo-600 hover:bg-white'}`}
          >
            2. Attendance Eligibility Calculator
          </button>
        </div>

        {/* Dossier Sandbox */}
        {activeMode === 'dossier' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold font-sora text-slate-900">Master Student Dossier Report Generator</h3>
              <p className="text-xs sm:text-sm text-slate-600">Enter a student roll number to generate their verified dossier profile card.</p>
            </div>

            <form onSubmit={handleGenerateDossier} className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={rollInput}
                onChange={(e) => setRollInput(e.target.value)}
                placeholder="Enter Roll Number (e.g. 19KH1A0512 or 23SVCK0531)"
                className="flex-1 px-5 py-4 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-indigo-500 uppercase"
              />
              <button
                type="submit"
                className="btn-vibrant px-8 py-4 text-xs font-extrabold font-sora rounded-2xl shadow transition shrink-0"
              >
                Generate Dossier
              </button>
            </form>

            {dossierOutput && (
              <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 space-y-6 text-xs font-sans shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h4 className="text-lg font-extrabold font-sora text-white">{dossierOutput.fullname}</h4>
                    <p className="text-purple-400 font-mono font-bold text-xs mt-1">
                      ROLL NO: {dossierOutput.rollNumber} • {dossierOutput.college}
                    </p>
                  </div>
                  <span className="bg-emerald-950 text-emerald-300 font-extrabold text-xs px-4 py-1.5 rounded-full border border-emerald-800">
                    {dossierOutput.standing}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 font-mono text-center">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div className="text-slate-400 text-xs font-sans font-bold uppercase">Attendance</div>
                    <div className="text-emerald-400 font-black text-base mt-1">{dossierOutput.attendancePct}</div>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div className="text-slate-400 text-xs font-sans font-bold uppercase">Exams Status</div>
                    <div className="text-purple-300 font-black text-base mt-1">{dossierOutput.passedExams}</div>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div className="text-slate-400 text-xs font-sans font-bold uppercase">Doc Status</div>
                    <div className="text-amber-300 font-black text-xs mt-1 truncate">{dossierOutput.verificationId}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Attendance Calculator Sandbox */}
        {activeMode === 'attendance' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold font-sora text-slate-900">Attendance Percentage & Eligibility Calculator</h3>
              <p className="text-xs sm:text-sm text-slate-600">Adjust classes held vs attended to view real-time standing classification.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Attended Classes ({attended})</label>
                <input
                  type="range"
                  min="0"
                  max={held}
                  value={attended}
                  onChange={(e) => setAttended(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer accent-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Total Classes Held ({held})</label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={held}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setHeld(v);
                    if (attended > v) setAttended(v);
                  }}
                  className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer accent-indigo-600"
                />
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-indigo-50/60 border border-indigo-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Calculated Attendance</div>
                <div className="text-4xl font-black text-slate-900 font-mono mt-1">{pct}%</div>
              </div>

              <span className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border ${
                status === 'Eligible'
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : status === 'Condonation'
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-rose-100 text-rose-800 border-rose-300'
              }`}>
                {status === 'Eligible' ? '🟢 Eligible (>=75%)' : status === 'Condonation' ? '🟡 Condonation (65-74%)' : '🔴 Shortage (<65%)'}
              </span>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
