
import React from 'react';

const WorkspaceFooter: React.FC = () => {
  return (
    <footer className="bg-[#0039E6] text-white pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <span className="text-[#0039E6] font-black text-2xl italic">N</span>
              </div>
              <span className="text-2xl font-black tracking-tighter">Nest Nepal</span>
            </div>
            <div className="opacity-10 font-black text-8xl md:text-[12rem] pointer-events-none select-none uppercase tracking-tighter leading-none -ml-4">
              NEST NEPAL
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm">
             <div>
                <p className="font-bold mb-4">Nepal</p>
                <ul className="space-y-2 opacity-80 font-medium">
                  <li>Call us : +977 986-160-1174</li>
                  <li>Kupondole, Lalitpur, Nepal</li>
                  <li>support@nestsms.com</li>
                </ul>
             </div>
             <div>
                <ul className="flex flex-wrap md:flex-col gap-6 font-bold">
                  <li><a href="#" className="hover:opacity-60 transition-opacity">Why google workspace?</a></li>
                  <li><a href="#" className="hover:opacity-60 transition-opacity">Pricing</a></li>
                  <li><a href="#" className="hover:opacity-60 transition-opacity flex items-center gap-2">Get A Quotation ↗</a></li>
                </ul>
             </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold opacity-60">
           <p>Google Workspace</p>
           <div className="flex gap-10">
              <a href="#">Status</a>
              <a href="#">Privacy</a>
              <a href="#">Cookies</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default WorkspaceFooter;
