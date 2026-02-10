
import React from 'react';

const WorkspacePricing: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
            के <span className="text-[#2563EB]">Google Workspace</span> तपाईंको <br/>
            business growth <span className="text-[#2563EB]">को लागि</span> best fit <span className="text-[#2563EB]">हो?</span>
          </h2>
          <p className="text-slate-500 font-bold mb-8">Tailored Plans तपाईंको Online Presence को हरेक पहलुलाई Elevate र Empower गर्न</p>
          <div className="flex justify-center gap-4 mb-16 scale-125">
             <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" className="w-6 h-6" alt="Gmail" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg" className="w-6 h-6" alt="Calendar" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-6 h-6" alt="Drive" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/Google_Docs_logo_%282014-2020%29.svg" className="w-6 h-6" alt="Docs" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Meet_icon_%282020%29.svg" className="w-6 h-6" alt="Meet" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          {/* Starter Card */}
          <div className="bg-white border border-slate-100 rounded-[3rem] p-12 text-center shadow-2xl shadow-slate-200 max-w-sm w-full">
            <h3 className="text-2xl font-bold text-slate-800 mb-8">Starter</h3>
            <div className="mb-8">
                <span className="text-sm text-slate-400 font-bold">Rs.</span>
                <span className="text-6xl font-black text-slate-900">499</span>
                <span className="text-2xl text-slate-400 line-through ml-2">560</span>
                <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-wider">per user / month, 1 year commitment</p>
            </div>
            <button className="w-full bg-[#FFF0F3] text-[#F43F5E] py-4 rounded-full font-bold flex items-center justify-center gap-2 border border-[#FFE4E8] hover:bg-[#FFE4E8] transition-colors mb-4">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.012.26 1.956.719 2.787l-.762 2.787 2.856-.75c.806.438 1.728.691 2.712.691a5.761 5.761 0 005.767-5.767c0-3.181-2.586-5.767-5.767-5.767zm3.39 8.161c-.144.405-.837.778-1.164.825-.327.047-.654.07-.981-.023a5.558 5.558 0 01-1.425-.654c-1.282-.821-2.112-2.112-2.738-3.414-.144-.304-.121-.51.102-.733.167-.167.371-.433.555-.646l.167-.19c.144-.167.232-.279.327-.406.093-.127.167-.232.121-.456-.046-.224-.456-1.101-.625-1.503-.167-.403-.327-.327-.456-.327-.121 0-.279-.023-.433-.023s-.406.046-.625.279c-.219.232-.837.818-.837 2s.86 2.321.981 2.484c.121.163 1.691 2.581 4.1 3.626.574.25 1.021.4 1.368.511.576.183 1.101.157 1.516.096.463-.07 1.425-.582 1.628-1.146.203-.564.203-1.049.144-1.146-.06-.097-.219-.157-.456-.279z"/></svg>
              Contact Sales
            </button>
          </div>

          {/* Feature Lists */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            <div>
              <h4 className="flex items-center gap-2 text-slate-400 uppercase tracking-widest font-black text-xs mb-6">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-4 h-4" /> Storage
              </h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm font-bold text-slate-800">
                  <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center">✓</span>
                  30GB Pooled Storage per user
                </li>
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-slate-400 uppercase tracking-widest font-black text-xs mb-6">
                 Communicate
              </h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm font-bold text-slate-800">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" className="w-4 h-4" /> Secured & Personalized Gmail
                </li>
                <li className="flex items-center gap-3 text-sm font-bold text-slate-800">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg" className="w-4 h-4" /> Always in Track with Schedule
                </li>
                <li className="flex items-center gap-3 text-sm font-bold text-slate-800">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Google_Meet_icon_%282020%29.svg" className="w-4 h-4" /> HD Video Calls (100 Users)
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
               <h4 className="flex items-center gap-2 text-slate-400 uppercase tracking-widest font-black text-xs mb-6">Collaborate</h4>
               <ul className="space-y-4 text-sm font-bold text-slate-800">
                 <li className="flex items-center gap-3"><span className="text-blue-500">📄</span> Documents with Google Docs</li>
                 <li className="flex items-center gap-3"><span className="text-green-500">📊</span> Data insights with Sheets</li>
                 <li className="flex items-center gap-3"><span className="text-yellow-500">📽️</span> Present with Google Slides</li>
                 <li className="flex items-center gap-3"><span className="text-blue-400">📝</span> Surveys, To-dos and Many More</li>
               </ul>
            </div>

            <div>
               <h4 className="flex items-center gap-2 text-slate-400 uppercase tracking-widest font-black text-xs mb-6">Control</h4>
               <ul className="space-y-4 text-sm font-bold text-slate-800">
                 <li className="flex items-center gap-3"><span className="text-blue-600">🛡️</span> Basic Security & Admin Control</li>
                 <li className="flex items-center gap-3"><span className="text-slate-600">📱</span> Standard Endpoint Management</li>
                 <li className="flex items-center gap-3"><span className="text-blue-500">🔍</span> Smart Search with Workspace</li>
                 <li className="flex items-center gap-3"><span className="text-slate-400">☁️</span> Backup options for Drive and Gmail</li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkspacePricing;
