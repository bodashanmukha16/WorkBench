import React from 'react';
import { CORE_FEATURES } from '../data/workbenchDocs';

export default function CoreFeatures() {
  return (
    <section id="features" className="py-20 px-6 md:px-12 bg-slate-50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="bg-blue-100 text-blue-800 text-xs font-black px-3.5 py-1.5 rounded-full border border-blue-200 uppercase tracking-widest">
            CORE PLATFORM MODULES & CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Engineered for Uncompromising Quality & Security
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Explore the core technical innovations that make WorkBench the most trusted college campus ERP and examination platform.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_FEATURES.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold border ${feat.color}`}>
                  <i className={`fas ${feat.icon}`}></i>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {feat.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                <span>Enterprise Module #{idx + 1}</span>
                <i className="fas fa-arrow-right text-[10px]"></i>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
