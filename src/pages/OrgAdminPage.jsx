import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COLLEGE_ADMIN_FEATURES, COLLEGE_ROLES_MATRIX } from '../data/workbenchDocs';

export default function OrgAdminPage() {
  const [activeTab, setActiveTab] = useState('student-crud');

  // Interactive Role Access Simulator State
  const [currentRole, setCurrentRole] = useState('admin'); // 'admin' | 'hod' | 'staff'
  const [selectedBranch, setSelectedBranch] = useState('CSE');

  // Interactive Student CRUD Simulation State
  const [studentsList, setStudentsList] = useState([
    { id: 1, rollNo: '19KH1A0512', name: 'Shanmukha Boda', branch: 'CSE', year: 3, attPct: 88.4, status: 'Eligible' },
    { id: 2, rollNo: '19KH1A0513', name: 'Harini Priya', branch: 'CSE', year: 3, attPct: 79.2, status: 'Eligible' },
    { id: 3, rollNo: '19KH1A0405', name: 'Karthik Varma', branch: 'ECE', year: 3, attPct: 62.0, status: 'Shortage' },
    { id: 4, rollNo: '19KH1A0310', name: 'Siddharth R', branch: 'MECH', year: 2, attPct: 71.5, status: 'Condonation' }
  ]);
  const [newStudent, setNewStudent] = useState({ name: '', rollNo: '', branch: 'CSE', year: 3 });

  // Interactive Exam CRUD State
  const [examsList, setExamsList] = useState([
    { id: 101, title: 'Data Structures Mid-Term 1', subjectCode: 'CS301', branch: 'CSE', duration: '60 mins', status: 'Active', ipLock: true },
    { id: 102, title: 'DBMS Lab Practical Exam', subjectCode: 'CS302', branch: 'CSE', duration: '90 mins', status: 'Upcoming', ipLock: true },
    { id: 103, title: 'Analog Circuits Mid Exam', subjectCode: 'EC301', branch: 'ECE', duration: '60 mins', status: 'Closed', ipLock: false }
  ]);
  const [newExamTitle, setNewExamTitle] = useState('');

  // Interactive Lab IP Pool State
  const [labIps, setLabIps] = useState([
    { id: 1, labName: 'CSE Main Lab 3', ipRange: '192.168.29.1 - 192.168.29.50', status: 'Whitelisted' },
    { id: 2, labName: 'ECE VLSI Lab 1', ipRange: '192.168.30.1 - 192.168.30.40', status: 'Whitelisted' }
  ]);
  const [newIpRange, setNewIpRange] = useState('');

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.rollNo) return;
    const added = {
      id: Date.now(),
      rollNo: newStudent.rollNo.toUpperCase(),
      name: newStudent.name,
      branch: newStudent.branch,
      year: Number(newStudent.year),
      attPct: 85.0,
      status: 'Eligible'
    };
    setStudentsList([added, ...studentsList]);
    setNewStudent({ name: '', rollNo: '', branch: 'CSE', year: 3 });
  };

  const handleAddExam = (e) => {
    e.preventDefault();
    if (!newExamTitle) return;
    const added = {
      id: Date.now(),
      title: newExamTitle,
      subjectCode: 'CS305',
      branch: currentRole === 'admin' ? 'CSE' : selectedBranch,
      duration: '60 mins',
      status: 'Active',
      ipLock: true
    };
    setExamsList([added, ...examsList]);
    setNewExamTitle('');
  };

  const handleAddIpPool = (e) => {
    e.preventDefault();
    if (!newIpRange) return;
    setLabIps([...labIps, { id: Date.now(), labName: 'New Lab Pool', ipRange: newIpRange, status: 'Whitelisted' }]);
    setNewIpRange('');
  };

  // Filter students based on role scoping
  const visibleStudents = currentRole === 'admin'
    ? studentsList
    : studentsList.filter(s => s.branch === selectedBranch);

  const visibleExams = currentRole === 'admin'
    ? examsList
    : examsList.filter(e => e.branch === selectedBranch);

  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-blue-600 font-extrabold">Tier 2: College Roles & Governance</span>
      </div>

      {/* Hero Banner with Sapphire Blue Gradient Backdrop */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-8 sm:p-14 shadow-2xl">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1400&auto=format&fit=crop&q=80')` }}
        ></div>

        <div className="relative z-10 space-y-6 max-w-4xl">
          <span className="bg-blue-500/30 text-blue-300 border border-blue-400/40 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md">
            TIER 2 ARCHITECTURE — COLLEGE CAMPUS ROLES & ACCESS MATRIX
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-sora tracking-tight leading-tight">
            Role-Wise Access Management (Admin, HOD, & Staff)
          </h1>
          <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-3xl">
            Enforces 3 distinct operational roles: Admin Role (Full College Control), HOD Role (Respective Department Scoped CRUD), and Staff Role (Period Attendance Marking & Material Uploads).
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-mono font-bold text-blue-300 border border-white/20 backdrop-blur-md">
              👑 Admin Role: All College Branches
            </span>
            <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-mono font-bold text-indigo-300 border border-white/20 backdrop-blur-md">
              👔 HOD Role: Respective Department Scoped
            </span>
            <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-mono font-bold text-emerald-300 border border-white/20 backdrop-blur-md">
              🧑‍🏫 Staff Role: Period Attendance & Notes
            </span>
          </div>
        </div>
      </div>

      {/* 3 COLLEGE ROLES MATRIX CARDS SECTION */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="bg-blue-100 text-blue-800 text-xs font-black font-sora px-4 py-1.5 rounded-full border border-blue-200 uppercase tracking-wider">
            3 DISTINCT COLLEGE OPERATIONAL ROLES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">
            Role-Wise Access & Scoping Matrix
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Detailed operational permissions for College Admins, Heads of Departments (HODs), and Faculty Staff.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COLLEGE_ROLES_MATRIX.map((r, idx) => (
            <div key={idx} className={`${r.bgCard} p-8 rounded-3xl space-y-6 flex flex-col justify-between border-2 ${r.borderColor}`}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold ${r.color} shadow-md`}>
                    <i className={`fas ${r.icon}`}></i>
                  </div>
                  <span className="text-[10px] font-extrabold font-sora text-slate-700 bg-white px-3 py-1 rounded-full uppercase border shadow-sm">
                    {r.badge}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono font-extrabold text-blue-600 uppercase tracking-wider">{r.role}</div>
                  <h3 className="text-xl font-extrabold font-sora text-slate-900 mt-1">{r.title}</h3>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {r.desc}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-200">
                  <div className="text-[11px] font-extrabold font-sora text-slate-900 uppercase">Key Role Permissions:</div>
                  <ul className="space-y-2 text-xs font-bold text-slate-700">
                    {r.access.map((acc, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2">
                        <i className="fas fa-check-circle text-blue-600 text-xs mt-0.5 shrink-0"></i>
                        <span>{acc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7 College Admin Feature Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="bg-blue-100 text-blue-800 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full border border-blue-200 uppercase tracking-wider">
            COLLEGE ADMIN & HOD SUITE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">
            7 Core Governance Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLEGE_ADMIN_FEATURES.map((feat) => (
            <div
              key={feat.id}
              className="vibrant-card-blue p-8 rounded-3xl space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold border ${feat.color}`}>
                    <i className={`fas ${feat.icon}`}></i>
                  </div>
                  <span className="text-[10px] font-extrabold font-sora text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase border border-blue-200">
                    {feat.badge.split(' ')[0]} {feat.badge.split(' ')[1]}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold font-sora text-slate-900 leading-snug">
                  {feat.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {feat.desc}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs font-bold text-slate-700">
                  {feat.points.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <i className="fas fa-check text-blue-600 text-[10px]"></i>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setActiveTab(feat.id)}
                className="w-full py-3 bg-blue-50 hover:bg-blue-100 text-blue-800 font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-2 font-sora border border-blue-200"
              >
                <span>Test {feat.title.split(' ')[0]} Module</span>
                <i className="fas fa-arrow-right text-[10px]"></i>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive College Admin Live Sandbox Panel */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="bg-blue-950 text-blue-300 font-mono text-xs font-bold px-3.5 py-1 rounded-full border border-blue-800 uppercase">
              INTERACTIVE COLLEGE ROLE ACCESS SIMULATOR
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-sora text-white mt-2">
              Test Operational Roles Live
            </h3>
          </div>

          {/* Role Access & Branch Isolation Switcher */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-950 p-2 rounded-2xl border border-slate-800 text-xs font-bold font-sora">
            <span className="text-slate-400 pl-2">Switch Active Role:</span>
            <button
              onClick={() => setCurrentRole('admin')}
              className={`px-3 py-1.5 rounded-xl transition ${currentRole === 'admin' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              👑 Admin Role (All Branches)
            </button>
            <button
              onClick={() => setCurrentRole('hod')}
              className={`px-3 py-1.5 rounded-xl transition ${currentRole === 'hod' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              👔 HOD Role ({selectedBranch} Only)
            </button>
            <button
              onClick={() => setCurrentRole('staff')}
              className={`px-3 py-1.5 rounded-xl transition ${currentRole === 'staff' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              🧑‍🏫 Staff Role (Mark Attendance)
            </button>

            {currentRole === 'hod' && (
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="bg-slate-900 border border-slate-800 text-blue-300 font-mono text-xs font-bold px-3 py-1.5 rounded-xl"
              >
                <option value="CSE">CSE Dept</option>
                <option value="ECE">ECE Dept</option>
                <option value="MECH">MECH Dept</option>
              </select>
            )}
          </div>
        </div>

        {/* Feature Tab Selector */}
        <div className="flex flex-wrap gap-2 text-xs font-bold font-sora">
          <button
            onClick={() => setActiveTab('student-crud')}
            className={`px-4 py-2.5 rounded-xl transition ${activeTab === 'student-crud' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            1. Student Data CRUD
          </button>
          <button
            onClick={() => setActiveTab('exam-crud')}
            className={`px-4 py-2.5 rounded-xl transition ${activeTab === 'exam-crud' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            2. Exam Lifecycle CRUD
          </button>
          <button
            onClick={() => setActiveTab('ip-config')}
            className={`px-4 py-2.5 rounded-xl transition ${activeTab === 'ip-config' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            3. Lab IPv4 Subnet Pool
          </button>
        </div>

        {/* Tab 1: Student Data CRUD */}
        {activeTab === 'student-crud' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-extrabold font-sora text-white">Student Roster CRUD & Template Viewer</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Currently active role: <span className="text-blue-400 font-bold">{currentRole === 'admin' ? 'ADMIN ROLE (Access to All College Branches)' : currentRole === 'hod' ? `HOD ROLE (Restricted Strictly to ${selectedBranch} Department)` : 'STAFF ROLE (Marking Attendance for Assigned Classes)'}</span>
                </p>
              </div>
            </div>

            {/* Add Student Form (Hidden for Staff Role) */}
            {currentRole !== 'staff' ? (
              <form onSubmit={handleAddStudent} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs font-sans">
                <input
                  type="text"
                  required
                  placeholder="Student Full Name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  className="px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold"
                />
                <input
                  type="text"
                  required
                  placeholder="Roll No (e.g. 19KH1A0520)"
                  value={newStudent.rollNo}
                  onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value })}
                  className="px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold uppercase"
                />
                <select
                  value={newStudent.branch}
                  onChange={(e) => setNewStudent({ ...newStudent, branch: e.target.value })}
                  disabled={currentRole === 'hod'}
                  className="px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold"
                >
                  <option value="CSE">CSE Branch</option>
                  <option value="ECE">ECE Branch</option>
                  <option value="MECH">MECH Branch</option>
                </select>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-extrabold font-sora text-xs rounded-xl transition shadow"
                >
                  + Add Student Record
                </button>
              </form>
            ) : (
              <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-800 text-xs text-emerald-300 font-mono">
                🧑‍🏫 Staff Role Active: Lecturers can mark period attendance below. Student CRUD creation is managed by Admins and HODs.
              </div>
            )}

            {/* Student Roster Table */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-x-auto font-mono text-xs">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 text-[11px] font-sans font-bold border-b border-slate-800">
                    <th className="p-4">ROLL NUMBER</th>
                    <th className="p-4">FULL NAME</th>
                    <th className="p-4">BRANCH</th>
                    <th className="p-4">ATTENDANCE</th>
                    <th className="p-4 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {visibleStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-900/50 transition">
                      <td className="p-4 font-bold text-blue-400">{st.rollNo}</td>
                      <td className="p-4 font-sans font-bold text-white">{st.name}</td>
                      <td className="p-4"><span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-purple-300">{st.branch}</span></td>
                      <td className="p-4 font-bold text-emerald-400">{st.attPct}%</td>
                      <td className="p-4 text-right">
                        {currentRole !== 'staff' ? (
                          <button
                            onClick={() => setStudentsList(studentsList.filter(s => s.id !== st.id))}
                            className="px-3 py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-300 rounded-lg text-[10px] font-bold border border-rose-800"
                          >
                            Delete Record
                          </button>
                        ) : (
                          <button
                            onClick={() => alert(`Marked Present for ${st.name}`)}
                            className="px-3 py-1.5 bg-emerald-900 text-emerald-300 rounded-lg text-[10px] font-bold border border-emerald-700"
                          >
                            Mark Present
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Exam Lifecycle CRUD */}
        {activeTab === 'exam-crud' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-extrabold font-sora text-white">Examinations Lifecycle CRUD Engine</h4>
                <p className="text-xs text-slate-400 mt-0.5">Schedule and configure mid-term exams with passing criteria and IPv4 lab lock</p>
              </div>
            </div>

            {currentRole !== 'staff' && (
              <form onSubmit={handleAddExam} className="flex flex-col sm:flex-row gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <input
                  type="text"
                  required
                  placeholder="New Exam Title (e.g. Algorithms Final Lab)"
                  value={newExamTitle}
                  onChange={(e) => setNewExamTitle(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold font-sora text-xs rounded-xl transition shadow"
                >
                  + Schedule Exam
                </button>
              </form>
            )}

            <div className="space-y-3 font-mono text-xs">
              {visibleExams.map((ex) => (
                <div key={ex.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="font-extrabold text-white text-sm font-sora">{ex.title}</div>
                    <div className="text-xs text-slate-400 font-sans">Subject: {ex.subjectCode} • Branch: {ex.branch} • Duration: {ex.duration}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold ${ex.status === 'Active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'}`}>
                      {ex.status}
                    </span>
                    {currentRole !== 'staff' && (
                      <button
                        onClick={() => setExamsList(examsList.filter(e => e.id !== ex.id))}
                        className="px-3 py-1.5 bg-rose-950 text-rose-300 rounded-lg text-[10px] font-bold border border-rose-800"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Lab IPv4 Subnet Pool */}
        {activeTab === 'ip-config' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-extrabold font-sora text-white">Whitelisted Computer Lab IPv4 Subnet Pools</h4>
              <p className="text-xs text-slate-400 mt-0.5">Register campus lab IP ranges to restrict student examination logins (Admin Managed)</p>
            </div>

            {currentRole === 'admin' ? (
              <form onSubmit={handleAddIpPool} className="flex flex-col sm:flex-row gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Enter IP Range (e.g. 192.168.35.1 - 192.168.35.50)"
                  value={newIpRange}
                  onChange={(e) => setNewIpRange(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-extrabold font-sora text-xs rounded-xl transition shadow"
                >
                  + Whitelist IP Pool
                </button>
              </form>
            ) : (
              <div className="bg-purple-950/60 p-4 rounded-2xl border border-purple-800 text-xs text-purple-300 font-mono">
                ℹ️ Computer Lab IP Pool configurations are managed globally by the College Admin Role.
              </div>
            )}

            <div className="space-y-3 font-mono text-xs">
              {labIps.map((pool) => (
                <div key={pool.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-extrabold text-white text-sm">{pool.labName}</div>
                    <div className="text-xs text-purple-300 mt-1">IP Pool: {pool.ipRange}</div>
                  </div>
                  <span className="bg-emerald-950 text-emerald-300 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-800">
                    {pool.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </section>

    </div>
  );
}
