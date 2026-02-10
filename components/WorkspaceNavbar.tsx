
import React from 'react';

const WorkspaceNavbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-4 py-4 md:px-8 border-b border-slate-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-xl font-black tracking-tight hidden sm:block">Nest Nepal</span>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
          <div className="flex items-center gap-2 opacity-80">
            
            <div className="ml-4 bg-gradient-to-r from-blue-50 to-purple-50 px-5 py-2 rounded-full text-sm font-bold shadow-sm flex items-center gap-2 border border-blue-200">
  <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
  Google Workspace Partner
</div>
          </div>
        </div>
        
        <a href="#" className="flex items-center gap-2 bg-[#E8F5E9] text-[#2E7D32] px-4 py-2 rounded-full text-sm font-bold border border-[#C8E6C9] hover:bg-[#C8E6C9] transition-all">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.012.26 1.956.719 2.787l-.762 2.787 2.856-.75c.806.438 1.728.691 2.712.691a5.761 5.761 0 005.767-5.767c0-3.181-2.586-5.767-5.767-5.767zm3.39 8.161c-.144.405-.837.778-1.164.825-.327.047-.654.07-.981-.023a5.558 5.558 0 01-1.425-.654c-1.282-.821-2.112-2.112-2.738-3.414-.144-.304-.121-.51.102-.733.167-.167.371-.433.555-.646l.167-.19c.144-.167.232-.279.327-.406.093-.127.167-.232.121-.456-.046-.224-.456-1.101-.625-1.503-.167-.403-.327-.327-.456-.327-.121 0-.279-.023-.433-.023s-.406.046-.625.279c-.219.232-.837.818-.837 2s.86 2.321.981 2.484c.121.163 1.691 2.581 4.1 3.626.574.25 1.021.4 1.368.511.576.183 1.101.157 1.516.096.463-.07 1.425-.582 1.628-1.146.203-.564.203-1.049.144-1.146-.06-.097-.219-.157-.456-.279z"/>
          </svg>
          Contact Sales
        </a>
      </div>
    </nav>
  );
};

export default WorkspaceNavbar;
