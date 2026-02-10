
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: '01',
      title: 'Pick Your Service',
      desc: 'Browse through our premium selection of cloud hosting, VPS, or domain services.',
      color: 'bg-blue-600',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    {
      id: '02',
      title: 'Setup & Domain',
      desc: 'Register your .com or .com.np domain instantly and configure your environment.',
      color: 'bg-rose-500',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      )
    },
    {
      id: '03',
      title: 'Launch Project',
      desc: 'Deploy your codebase or use our 1-click installer to go live in minutes.',
      color: 'bg-slate-900',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs mb-4">The Journey</h2>
          <p className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">How It Works</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 relative">
          {/* Connecting Dotted Line for Desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0 border-t-2 border-dashed border-slate-200 -z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center group text-center lg:text-left lg:items-start">
              <div className={`w-24 h-24 ${step.color} rounded-[2rem] text-white flex items-center justify-center mb-8 shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                {step.icon}
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{step.id}</span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{step.title}</h3>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed max-w-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
