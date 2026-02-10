
import React from 'react';

const SalesDirectBanner: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto bg-slate-50 rounded-[4rem] p-8 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-24 shadow-sm border border-slate-100">
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="flex justify-center lg:justify-start gap-4 mb-8">
             <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" className="w-8 h-8" alt="Gmail" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-8 h-8" alt="Drive" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Google_Meet_icon_%282020%29.svg" className="w-8 h-8" alt="Meet" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Prefer to talk to sales directly?</h2>
          <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 leading-relaxed">
            तपाईंको company को unique requirements अनुसार तयार गरिएको solution सँग efficiency र collaboration maximize गर्नुहोस्
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a href="#" className="bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] px-6 py-4 rounded-2xl flex items-center gap-3 font-black text-sm hover:bg-[#C8E6C9] transition-all">
              <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-5 h-5" />
              Message On WhatsApp
            </a>
            <div className="text-slate-800 font-black">
              Call: <span className="text-[#2563EB]">+977 9864333517</span>
            </div>
          </div>
        </div>

        <div className="relative lg:w-1/3 flex justify-center">
          {/* Background Decorative Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-blue-100/50 rounded-full -z-0 blur-3xl"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-200/40 rounded-full -z-0 blur-2xl"></div>
          
          <div className="relative z-10">
             <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" className="rounded-[4rem] shadow-2xl border-8 border-white object-cover aspect-[4/5] w-72" alt="Sales Representative" />
             <div className="absolute bottom-6 -left-6 bg-[#FFC107] px-4 py-2 rounded-lg font-black text-xs shadow-lg transform -rotate-2">
                Messi Thapa
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SalesDirectBanner;
