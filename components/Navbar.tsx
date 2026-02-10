
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Hosting', href: '#hosting' },
    { name: 'Domains', href: '#domains' },
    { name: 'Cloud VPS', href: '#vps' },
    { name: 'Apps', href: '#apps' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <span className="text-white font-bold text-2xl italic">N</span>
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">Nest Nepal</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-blue-600 font-semibold transition-colors text-sm uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-4 ml-6">
              <button className="text-slate-700 font-bold hover:text-rose-500 transition-colors">Login</button>
              <button className="bg-rose-500 text-white px-7 py-3 rounded-full font-bold hover:bg-rose-600 transition-all shadow-xl shadow-rose-200">
                Get Started
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-4 pt-4 pb-8 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-lg font-bold text-slate-800 hover:text-rose-500"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
              <button className="py-4 text-slate-800 font-bold bg-slate-100 rounded-xl">Login</button>
              <button className="bg-rose-500 text-white py-4 rounded-xl font-bold">Sign Up</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
