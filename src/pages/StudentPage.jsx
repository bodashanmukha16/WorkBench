import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { STUDENT_SERVICES } from '../data/workbenchDocs';

export default function StudentPage() {
  const [activeDemo, setActiveDemo] = useState('exams');

  // Exam IPv4 State
  const [labIp, setLabIp] = useState('192.168.29.5');
  const [ipResult, setIpResult] = useState(null);

  // Online Compiler Sandbox State
  const [codeLang, setCodeLang] = useState('python');
  const [userCode, setUserCode] = useState(`def welcome_student(name):\n    print(f"Welcome back {name}! Your academic journey continues today.")\n\nwelcome_student("Karthik Varma")`);
  const [codeOutput, setCodeOutput] = useState('');

  // Course Enrollment State
  const [enrolledCourse, setEnrolledCourse] = useState(null);

  const handleVerifyIp = (e) => {
    e.preventDefault();
    const clean = labIp.trim();
    if (clean === '192.168.29.5' || clean.startsWith('192.168.')) {
      setIpResult({
        success: true,
        ip: clean,
        labName: 'CSE Computer Lab 3 (Whitelisted Pool)',
        message: 'System IPv4 Verified ✅. Proctored Exam Initialized.'
      });
    } else {
      setIpResult({
        success: false,
        ip: clean,
        labName: 'Unregistered Network',
        message: '🚫 Access Denied! Your IPv4 Address is not registered in Whitelisted Lab IP Pool.'
      });
    }
  };

  const handleRunCode = () => {
    if (codeLang === 'python') {
      setCodeOutput(`Welcome back Karthik Varma! Your academic journey continues today.\nProcess exited with code 0.`);
    } else if (codeLang === 'cpp' || codeLang === 'c') {
      setCodeOutput(`[GCC Compiler 11.2.0]\nHello SV College of Engineering!\nProgram executed successfully in 0.04s.`);
    } else {
      setCodeOutput(`[Java HotSpot 64-Bit VM]\nAdvanced Mathematics & Data Structures Output OK.\nDone.`);
    }
  };

  return (
    <div className="space-y-16 animate-fade-in py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link to="/" className="hover:text-emerald-600">Home</Link>
        <i className="fas fa-chevron-right text-[10px]"></i>
        <span className="text-emerald-600 font-extrabold">Tier 1: Student Ecosystem & EduTech Portal</span>
      </div>

      {/* Hero Banner with Student Campus Backdrop */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white p-8 sm:p-14 shadow-2xl">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&auto=format&fit=crop&q=80')` }}
        ></div>

        <div className="relative z-10 space-y-6 max-w-4xl">
          <span className="bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md">
            TIER 1 ARCHITECTURE — STUDENT ACADEMIC SERVICES & EDUTECH HUB
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-sora tracking-tight leading-tight">
            Complete Student Learning, Academic Materials & Exam Security
          </h1>
          <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-3xl">
            Welcome to the Student Portal. Access well-organized regulation materials (R23/R20/R19), run code in online compilers, track subject attendance, download lab softwares, stay updated with academic notices, and take proctored lockdown examinations.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-mono font-bold text-emerald-300 border border-white/20 backdrop-blur-md">
              ⚡ 7 Integrated Student Services
            </span>
            <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-mono font-bold text-teal-300 border border-white/20 backdrop-blur-md">
              🎓 EduTech Course LMS Enabled
            </span>
          </div>
        </div>
      </div>

      {/* 7 Student Services Cards Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold font-sora px-4 py-1.5 rounded-full border border-emerald-200 uppercase tracking-wider">
            STUDENT SERVICES ECOSYSTEM
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">
            Comprehensive Suite of Student Features
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Everything students need for daily coursework, lab coding, exam lockdown, and career readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STUDENT_SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="vibrant-card-emerald p-8 rounded-3xl space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold border ${srv.color}`}>
                    <i className={`fas ${srv.icon}`}></i>
                  </div>
                  <span className="text-[10px] font-extrabold font-sora text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase border border-emerald-200">
                    {srv.badge.split(' ')[0]} {srv.badge.split(' ')[1]}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold font-sora text-slate-900 leading-snug">
                  {srv.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {srv.desc}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs font-bold text-slate-700">
                  {srv.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <i className="fas fa-check text-emerald-600 text-[10px]"></i>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setActiveDemo(srv.id)}
                className="w-full py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-2 font-sora border border-emerald-200"
              >
                <span>Preview {srv.title.split(' ')[0]} Module</span>
                <i className="fas fa-arrow-right text-[10px]"></i>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Live Student Module Demo Sandbox */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="bg-emerald-950 text-emerald-300 font-mono text-xs font-bold px-3.5 py-1 rounded-full border border-emerald-800 uppercase">
              STUDENT MODULE INTERACTIVE PREVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-sora text-white mt-2">
              Test Student Services Live
            </h3>
          </div>

          {/* Module Switcher Buttons */}
          <div className="flex flex-wrap gap-2 text-xs font-bold font-sora">
            <button
              onClick={() => setActiveDemo('exams')}
              className={`px-4 py-2.5 rounded-xl transition ${activeDemo === 'exams' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              1. Proctored Exam Guard
            </button>
            <button
              onClick={() => setActiveDemo('compilers')}
              className={`px-4 py-2.5 rounded-xl transition ${activeDemo === 'compilers' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              2. Online Compiler
            </button>
            <button
              onClick={() => setActiveDemo('edutech')}
              className={`px-4 py-2.5 rounded-xl transition ${activeDemo === 'edutech' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              3. EduTech LMS Catalog
            </button>
            <button
              onClick={() => setActiveDemo('materials')}
              className={`px-4 py-2.5 rounded-xl transition ${activeDemo === 'materials' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              4. Regulation Materials
            </button>
          </div>
        </div>

        {/* Demo Module 1: Exam Guard */}
        {activeDemo === 'exams' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h4 className="text-xl font-extrabold font-sora text-white">Lab IPv4 Subnet Lock Verification</h4>
              <p className="text-xs text-slate-400">Verifies system IP against MongoDB Whitelisted Lab Pool (`192.168.29.x`).</p>
            </div>

            <form onSubmit={handleVerifyIp} className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={labIp}
                onChange={(e) => setLabIp(e.target.value)}
                placeholder="Enter IPv4 (e.g. 192.168.29.5 or 127.0.0.1)"
                className="flex-1 px-5 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-8 py-4 gradient-bg-emerald text-white font-extrabold font-sora text-xs rounded-2xl shadow transition"
              >
                Verify IPv4 Guard
              </button>
            </form>

            {ipResult && (
              <div className={`p-6 rounded-2xl border text-xs space-y-2 font-mono ${
                ipResult.success ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300' : 'bg-rose-950/80 border-rose-800 text-rose-300'
              }`}>
                <div className="font-bold text-sm">{ipResult.message}</div>
                <div className="text-xs text-slate-300 font-sans">Tested IP: {ipResult.ip} • Lab Location: {ipResult.labName}</div>
              </div>
            )}
          </div>
        )}

        {/* Demo Module 2: Online Compiler */}
        {activeDemo === 'compilers' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-extrabold font-sora text-white">In-Browser Online Code Compiler Studio</h4>
                <p className="text-xs text-slate-400 mt-0.5">Write and execute programs without installing compilers</p>
              </div>
              <select
                value={codeLang}
                onChange={(e) => setCodeLang(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-indigo-300 font-mono text-xs font-bold px-4 py-2 rounded-xl"
              >
                <option value="python">Python 3.11</option>
                <option value="cpp">C++ 17 (GCC)</option>
                <option value="c">C Compiler</option>
                <option value="java">Java OpenJDK 17</option>
              </select>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <textarea
                rows="5"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-emerald-300 font-mono text-xs focus:outline-none focus:border-indigo-500 leading-relaxed"
              ></textarea>

              <button
                onClick={handleRunCode}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold font-sora text-xs rounded-xl transition flex items-center gap-2 shadow"
              >
                <i className="fas fa-play text-xs"></i>
                <span>Run Code in Browser</span>
              </button>

              {codeOutput && (
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase font-sans font-bold">Execution Output Console</div>
                  <pre className="text-purple-300 text-xs font-mono whitespace-pre-wrap">{codeOutput}</pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Demo Module 3: EduTech Course Catalog */}
        {activeDemo === 'edutech' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-extrabold font-sora text-white">EduTech Featured Courses & Enrollments</h4>
              <p className="text-xs text-slate-400 mt-0.5">Industry-ready tech courses with topic video lectures & Mongoose persistence</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-purple-950 text-purple-300 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border border-purple-800">
                    ADVANCED TECH
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-xs">24 Video Topics</span>
                </div>
                <h5 className="font-extrabold text-white text-base">Full-Stack MERN Enterprise Development</h5>
                <p className="text-slate-400 text-xs leading-relaxed">Master React 18, Node.js, Express, and physical MongoDB multi-tenancy architecture.</p>
                <button
                  onClick={() => setEnrolledCourse('Full-Stack MERN Enterprise Development')}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs rounded-xl transition font-sora"
                >
                  {enrolledCourse === 'Full-Stack MERN Enterprise Development' ? 'Enrolled ✅' : 'Enroll in Course'}
                </button>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-blue-950 text-blue-300 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border border-blue-800">
                    CORE CS
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-xs">18 Video Topics</span>
                </div>
                <h5 className="font-extrabold text-white text-base">Advanced Data Structures & Algorithms</h5>
                <p className="text-slate-400 text-xs leading-relaxed">Deep dive into trees, dynamic programming, graphs, and competitive coding.</p>
                <button
                  onClick={() => setEnrolledCourse('Advanced Data Structures & Algorithms')}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs rounded-xl transition font-sora"
                >
                  {enrolledCourse === 'Advanced Data Structures & Algorithms' ? 'Enrolled ✅' : 'Enroll in Course'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Demo Module 4: Regulation Materials */}
        {activeDemo === 'materials' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-extrabold font-sora text-white">Academic Materials Hub for All Regulations</h4>
              <p className="text-xs text-slate-400 mt-0.5">Notes, lab manuals, and PYQs for R23, R20, and R19 regulations</p>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
              <div className="font-extrabold text-white font-sora text-sm">CSE 3rd Year • Semester 1 Materials</div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-white">R23-CS301-Notes-Unit1-5.pdf</div>
                  <div className="text-[11px] text-slate-400 font-sans">Data Structures & Algorithms Complete Notes • 14.2 MB</div>
                </div>
                <button className="px-4 py-2 bg-indigo-600 text-white font-extrabold text-xs rounded-xl font-sans">
                  Download PDF
                </button>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-white">R23-CS302-Lab-Manual.pdf</div>
                  <div className="text-[11px] text-slate-400 font-sans">DBMS Computer Lab Practical Manual • 8.5 MB</div>
                </div>
                <button className="px-4 py-2 bg-indigo-600 text-white font-extrabold text-xs rounded-xl font-sans">
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        )}

      </section>

    </div>
  );
}
