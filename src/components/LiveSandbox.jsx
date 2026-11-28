import React, { useState } from 'react';

export default function LiveSandbox() {
  const [activeTab, setActiveTab] = useState('ipGuard');

  // Interactive IP Guard State
  const [testIp, setTestIp] = useState('192.168.29.5');
  const [ipResult, setIpResult] = useState(null);

  // Interactive Dossier State
  const [rollNo, setRollNo] = useState('19KH1A0512');
  const [dossierResult, setDossierResult] = useState(null);

  // Interactive Attendance State
  const [attendedSessions, setAttendedSessions] = useState(8);
  const [totalSessions, setTotalSessions] = useState(10);

  const handleTestIp = (e) => {
    e.preventDefault();
    const cleanIp = testIp.trim();
    if (cleanIp === '192.168.29.5' || cleanIp.startsWith('192.168.')) {
      setIpResult({
        allowed: true,
        message: `System IPv4 (${cleanIp}) is REGISTERED in SV College of Engineering MongoDB Whitelisted Lab IP Pool. Exam access GRANTED.`,
        labName: "CSE Main Computer Lab 3"
      });
    } else {
      setIpResult({
        allowed: false,
        message: `🚫 Unauthorized Examination Location! Your System IPv4 address (${cleanIp}) is NOT registered in MongoDB Whitelisted Lab IP Pool. Exam Access BLOCKED.`,
        labName: "Unregistered External Network"
      });
    }
  };

  const handleFetchDossier = (e) => {
    e.preventDefault();
    const roll = rollNo.toUpperCase().trim();
    setDossierResult({
      rollNumber: roll,
      fullname: roll === '19KH1A0512' ? 'Shanmukha Boda' : 'Harini Priya',
      branch: 'CSE',
      year: 3,
      section: 'A',
      college: 'SV College of Engineering (SVCK)',
      attendancePct: '88.4%',
      attendanceStatus: 'Sufficient (Eligible >=75%)',
      passedExams: '4 / 4 Cleared',
      avgGrade: 'A (Distinction)',
      verificationCode: `DOC-VERIFIED-${Date.now().toString().slice(-6)}`
    });
  };

  const attPct = totalSessions > 0 ? ((attendedSessions / totalSessions) * 100).toFixed(1) : 0;
  const attStatus = Number(attPct) >= 75 ? 'Eligible' : Number(attPct) >= 65 ? 'Condonation' : 'Shortage';

  return (
    <section id="sandbox" className="py-20 px-6 md:px-12 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3.5 py-1.5 rounded-full border border-emerald-200 uppercase tracking-widest">
            INTERACTIVE CLIENT DEMO SANDBOX
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Test Drive WorkBench Features Live
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Try out real platform workflows directly inside your browser to experience our IP lockdown, dossier generation, and attendance calculations.
          </p>
        </div>

        {/* Sandbox Outer Card */}
        <div className="light-glass-card rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl max-w-4xl mx-auto space-y-8">
          
          {/* Sandbox Controls Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs">
            <button
              onClick={() => setActiveTab('ipGuard')}
              className={`flex-1 py-3 px-4 rounded-xl font-extrabold transition flex items-center justify-center gap-2 ${
                activeTab === 'ipGuard' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <i className="fas fa-shield-alt text-indigo-600"></i>
              1. Lab IPv4 Exam Guard
            </button>

            <button
              onClick={() => setActiveTab('dossier')}
              className={`flex-1 py-3 px-4 rounded-xl font-extrabold transition flex items-center justify-center gap-2 ${
                activeTab === 'dossier' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <i className="fas fa-id-card text-blue-600"></i>
              2. Student Master Dossier
            </button>

            <button
              onClick={() => setActiveTab('attendance')}
              className={`flex-1 py-3 px-4 rounded-xl font-extrabold transition flex items-center justify-center gap-2 ${
                activeTab === 'attendance' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <i className="fas fa-calculator text-emerald-600"></i>
              3. Attendance Calculator
            </button>
          </div>

          {/* Tab 1: Lab IPv4 Exam Guard */}
          {activeTab === 'ipGuard' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900">Lab IPv4 Subnet Lock Verification</h4>
                <p className="text-xs text-slate-600 font-medium">
                  Test how WorkBench blocks unauthorized off-campus IP addresses (e.g. 127.0.0.1) while granting access to registered campus lab networks.
                </p>
              </div>

              <form onSubmit={handleTestIp} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={testIp}
                  onChange={(e) => setTestIp(e.target.value)}
                  placeholder="Enter System IPv4 Address (e.g. 192.168.29.5 or 127.0.0.1)"
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 gradient-bg-primary text-white font-extrabold text-xs rounded-xl shadow-md hover:opacity-95 transition"
                >
                  Verify IPv4 Security Guard
                </button>
              </form>

              {ipResult && (
                <div className={`p-5 rounded-2xl border text-xs font-medium space-y-2 ${
                  ipResult.allowed ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}>
                  <div className="flex items-center gap-2 font-black text-sm">
                    <i className={`fas ${ipResult.allowed ? 'fa-check-circle text-emerald-600' : 'fa-ban text-rose-600'}`}></i>
                    <span>{ipResult.allowed ? 'EXAM ACCESS GRANTED ✅' : 'ACCESS DENIED 🚫'}</span>
                  </div>
                  <p>{ipResult.message}</p>
                  <div className="font-mono text-[11px] font-bold">Lab Location: {ipResult.labName}</div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Student Master Dossier */}
          {activeTab === 'dossier' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900">Student Master Profile Dossier Lookup</h4>
                <p className="text-xs text-slate-600 font-medium">
                  Simulate automatic roll number college code resolution and master dossier report generation.
                </p>
              </div>

              <form onSubmit={handleFetchDossier} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder="Enter Student Roll Number (e.g. 19KH1A0512 or 23SVCK0531)"
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-indigo-500 uppercase"
                />
                <button
                  type="submit"
                  className="px-6 py-3 gradient-bg-primary text-white font-extrabold text-xs rounded-xl shadow-md hover:opacity-95 transition"
                >
                  Generate Master Dossier
                </button>
              </form>

              {dossierResult && (
                <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4 text-xs font-sans">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <div className="text-lg font-black">{dossierResult.fullname}</div>
                      <div className="text-purple-400 font-mono font-bold text-xs mt-0.5">REG ROLL NO: {dossierResult.rollNumber} • Branch: {dossierResult.branch}</div>
                    </div>
                    <span className="bg-emerald-950 text-emerald-300 text-[10px] font-extrabold px-3 py-1 rounded-full border border-emerald-800">
                      {dossierResult.attendanceStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 font-mono text-center">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <div className="text-slate-400 text-[10px] uppercase font-sans font-bold">Attendance %</div>
                      <div className="text-emerald-400 font-black text-base">{dossierResult.attendancePct}</div>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <div className="text-slate-400 text-[10px] uppercase font-sans font-bold">Exams Status</div>
                      <div className="text-purple-300 font-black text-base">{dossierResult.passedExams}</div>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <div className="text-slate-400 text-[10px] uppercase font-sans font-bold">Academic Grade</div>
                      <div className="text-amber-300 font-black text-base">{dossierResult.avgGrade}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Attendance Calculator */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-lg font-black text-slate-900">Period Attendance & Eligibility Simulator</h4>
                <p className="text-xs text-slate-600 font-medium">
                  Adjust attended sessions vs total sessions held to see instant eligibility classification.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Attended Sessions ({attendedSessions})</label>
                  <input
                    type="range"
                    min="0"
                    max={totalSessions}
                    value={attendedSessions}
                    onChange={(e) => setAttendedSessions(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Total Classes Held ({totalSessions})</label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={totalSessions}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setTotalSessions(val);
                      if (attendedSessions > val) setAttendedSessions(val);
                    }}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Calculated Attendance Percentage</div>
                  <div className="text-3xl font-black text-slate-900 font-mono mt-1">{attPct}%</div>
                </div>

                <span className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border ${
                  attStatus === 'Eligible'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : attStatus === 'Condonation'
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300'
                }`}>
                  {attStatus === 'Eligible' ? '🟢 Eligible (>=75%)' : attStatus === 'Condonation' ? '🟡 Condonation (65-74%)' : '🔴 Shortage (<65%)'}
                </span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
