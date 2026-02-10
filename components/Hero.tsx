
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Soft gradient background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[1000px] h-[1000px] bg-blue-50/50 rounded-full blur-[140px] -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[800px] h-[800px] bg-rose-50/50 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.25em] text-blue-700 mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Nepal's No. 1 Cloud Provider
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tighter mb-8 leading-[0.9] lg:px-10">
            Next-Gen <span className="text-blue-600">Cloud</span> Hosting For Nepal.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            Deploy your websites and applications on Nepal's fastest, most reliable local cloud infrastructure. Scale instantly with enterprise-grade security.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-24">
            <button className="w-full sm:w-auto px-12 py-5 bg-rose-500 text-white font-black rounded-full shadow-2xl shadow-rose-200 hover:bg-rose-600 hover:-translate-y-1 transition-all text-sm uppercase tracking-widest">
              Get Started Now
            </button>
            <button className="w-full sm:w-auto px-12 py-5 bg-white text-slate-900 border-2 border-slate-100 font-black rounded-full hover:bg-slate-50 transition-all text-sm uppercase tracking-widest shadow-sm">
              Explore Plans
            </button>
          </div>

          {/* Dashboard Preview Section - Matches Figma visual weight */}
          <div className="relative mx-auto max-w-6xl">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-rose-100 rounded-[3rem] blur-2xl opacity-40"></div>
            <div className="relative bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(15,23,42,0.3)] border border-slate-800">
                {/* Mock Browser Header */}
                <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 backdrop-blur-md">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                    </div>
                    <div className="h-6 w-1/2 bg-slate-800 rounded-lg max-w-xs"></div>
                    <div className="w-10"></div>
                </div>
                {/* Dashboard Content */}
                <div className="p-8 md:p-12 min-h-[400px]">
                    <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-12 md:col-span-3 space-y-6">
                            <div className="h-10 bg-blue-600/20 border border-blue-500/30 rounded-xl"></div>
                            <div className="space-y-3">
                                <div className="h-4 bg-slate-800 rounded-full w-full"></div>
                                <div className="h-4 bg-slate-800 rounded-full w-5/6"></div>
                                <div className="h-4 bg-slate-800 rounded-full w-4/6"></div>
                            </div>
                            <div className="pt-4">
                                <div className="h-32 bg-slate-800/30 rounded-2xl border border-slate-700/50"></div>
                            </div>
                        </div>
                        <div className="col-span-12 md:col-span-9">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                                <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                                    <div className="w-8 h-8 bg-blue-500 rounded-lg mb-4"></div>
                                    <div className="h-4 bg-slate-700 rounded-full w-1/2"></div>
                                </div>
                                <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                                    <div className="w-8 h-8 bg-rose-500 rounded-lg mb-4"></div>
                                    <div className="h-4 bg-slate-700 rounded-full w-1/2"></div>
                                </div>
                                <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                                    <div className="w-8 h-8 bg-green-500 rounded-lg mb-4"></div>
                                    <div className="h-4 bg-slate-700 rounded-full w-1/2"></div>
                                </div>
                            </div>
                            <div className="h-64 bg-slate-800/30 rounded-3xl border border-slate-700/50 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent"></div>
                                <div className="absolute bottom-10 left-10 right-10 flex items-end gap-2 h-1/2">
                                    <div className="flex-1 bg-blue-600/40 rounded-t-lg h-[60%]"></div>
                                    <div className="flex-1 bg-blue-600/40 rounded-t-lg h-[80%]"></div>
                                    <div className="flex-1 bg-blue-600/40 rounded-t-lg h-[40%]"></div>
                                    <div className="flex-1 bg-blue-600/40 rounded-t-lg h-[90%]"></div>
                                    <div className="flex-1 bg-blue-600/40 rounded-t-lg h-[55%]"></div>
                                    <div className="flex-1 bg-blue-600/40 rounded-t-lg h-[70%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
