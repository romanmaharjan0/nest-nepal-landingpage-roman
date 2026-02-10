
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900">
                <span className="text-white font-black text-2xl italic">N</span>
              </div>
              <span className="text-3xl font-black tracking-tighter">Nest Nepal</span>
            </div>
            <p className="text-slate-400 font-medium mb-10 leading-relaxed max-w-sm">
              Providing enterprise-grade cloud solutions and domain services tailored for the Nepalese market. Your vision, our infrastructure.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map(i => (
                <a key={i} href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all group">
                   <div className="w-5 h-5 bg-slate-400 rounded-sm group-hover:bg-white transition-colors"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black mb-8 text-sm uppercase tracking-[0.2em] text-blue-500">Hosting</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Shared Hosting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cloud VPS</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reseller Hosting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dedicated Servers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">WordPress Hosting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-8 text-sm uppercase tracking-[0.2em] text-blue-500">Company</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Centers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">News Room</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-8 text-sm uppercase tracking-[0.2em] text-blue-500">Legal</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SLA Agreement</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Acceptable Use</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
                <p className="text-slate-500 text-sm font-bold">© 2024 Nest Nepal. All rights reserved.</p>
                <div className="flex items-center gap-4">
                    <div className="w-8 h-5 bg-slate-900 rounded border border-white/10"></div>
                    <div className="w-8 h-5 bg-slate-900 rounded border border-white/10"></div>
                    <div className="w-8 h-5 bg-slate-900 rounded border border-white/10"></div>
                </div>
            </div>
            <div className="flex items-center gap-8">
                <a href="#" className="text-slate-500 text-xs font-black uppercase tracking-widest hover:text-white">Status</a>
                <a href="#" className="text-slate-500 text-xs font-black uppercase tracking-widest hover:text-white">Privacy</a>
                <a href="#" className="text-slate-500 text-xs font-black uppercase tracking-widest hover:text-white">Cookies</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
