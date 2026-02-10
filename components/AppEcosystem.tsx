
import React from 'react';

const AppEcosystem: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            Brands using Google Workspace to <br/>
            succeed online, <span className="text-[#2563EB]">कसरी?</span>
          </h2>
          <p className="text-slate-500 font-bold">कसरी teams Google Workspace सँग productivity बढाउँछन् र समय बचत गर्छन्</p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-32">
          {/* Circular Graphic */}
          <div className="relative w-80 h-80 md:w-[450px] md:h-[450px]">
            <div className="absolute inset-0 rounded-full border border-slate-200 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-10 rounded-full border border-slate-200"></div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full shadow-2xl flex items-center justify-center z-10">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-12 h-12 md:w-16 md:h-16" />
              </div>
            </div>

            {/* Floating App Icons */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-2xl shadow-lg border border-slate-100">
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/Google_Docs_logo_%282014-2020%29.svg" className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <div className="absolute top-1/4 right-0 translate-x-1/2 bg-white p-3 rounded-2xl shadow-lg border border-slate-100">
              <span className="text-red-500 font-bold">PDF</span>
            </div>
            <div className="absolute bottom-1/4 right-0 translate-x-1/2 bg-white p-3 rounded-2xl shadow-lg border border-slate-100">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/Google_Sheets_logo_%282014-2020%29.svg" className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white p-3 rounded-2xl shadow-lg border border-slate-100">
               <span className="text-slate-400">✏️</span>
            </div>
            <div className="absolute bottom-1/4 left-0 -translate-x-1/2 bg-white p-3 rounded-2xl shadow-lg border border-slate-100">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Google_Docs_logo.svg" className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <div className="absolute top-1/4 left-0 -translate-x-1/2 bg-white p-3 rounded-2xl shadow-lg border border-slate-100">
               <span className="text-blue-600">📂</span>
            </div>
          </div>

          {/* Annotation List */}
          <div className="space-y-8 max-w-md">
            <div className="pl-6 border-l-4 border-blue-500">
              <h4 className="font-black text-xl mb-2">Your files, all in one place</h4>
              <p className="text-slate-500 font-medium">Edit and organize Google Docs, Sheets, Slides, Microsoft Office files, and PDFs in real-time. Plus, access over 100 other file types!</p>
            </div>
            <div className="pl-6 border-l-4 border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
              <h4 className="font-black text-xl text-slate-400">Annotate PDFs</h4>
            </div>
            <div className="pl-6 border-l-4 border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
              <h4 className="font-black text-xl text-slate-400">AI-powered search</h4>
            </div>
            <div className="pl-6 border-l-4 border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
              <h4 className="font-black text-xl text-slate-400">Activity view</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppEcosystem;
