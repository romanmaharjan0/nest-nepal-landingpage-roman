
import React from 'react';

const WorkspaceTools: React.FC = () => {
  const tools = [
    { name: 'Gmail', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg' },
    { name: 'Drive', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg' },
    { name: 'Meet', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Google_Meet_icon_%282020%29.svg' },
    { name: 'Calendar', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg' },
    { name: 'Chat', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Google_Chat_icon_%282020%29.svg' },
    { name: 'Gemini', icon: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg' },
    { name: 'Docs', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Google_Docs_logo_%282014-2020%29.svg' },
    { name: 'Sheets', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Google_Sheets_logo_%282014-2020%29.svg' },
    { name: 'Slides', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Google_Slides_logo_%282014-2020%29.svg' },
    { name: 'Vids', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Google_Meet_icon_%282020%29.svg' }, // Fallback icon
    { name: 'Keep', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Google_Keep_icon_%282020%29.svg' },
    { name: 'Sites', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Google_Sites_icon_%282020%29.svg' },
    { name: 'Forms', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Google_Forms_icon_%282020%29.svg' },
    { name: 'Tasks', icon: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Tasks_2021.svg' },
    { name: 'NotebookLM', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Gemini_icon.svg' },
    { name: 'AppSheet', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_Gemini_icon.svg/2048px-Google_Gemini_icon.svg.png' }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-12">
          <span className="text-[#2563EB]">सबै</span> Tools <span className="text-[#2563EB]">एउटै</span> Platform मा <br/>
          <span className="text-[#2563EB]">Google Workspace</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-center">
          <div>
            <h4 className="font-black text-xl mb-4">Premium AI built-in</h4>
            <p className="text-slate-500 font-medium">Do your best work faster with the Gemini app, NotebookLM, and Gemini in Gmail, Docs, Sheets, and more.</p>
          </div>
          <div>
            <h4 className="font-black text-xl mb-4">Tools born in the Cloud</h4>
            <p className="text-slate-500 font-medium">Collaborate in real time, from any device, across tools that are always up-to-date.</p>
          </div>
          <div>
            <h4 className="font-black text-xl mb-4">Enterprise-grade security</h4>
            <p className="text-slate-500 font-medium">Protect your emails, files, and meetings with AI-powered security and compliance controls.</p>
          </div>
        </div>

        <button className="bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-full font-bold flex items-center gap-2 text-sm mx-auto mb-16 hover:bg-slate-50">
          Get a quotation <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>

        <p className="text-slate-800 font-black mb-10 uppercase tracking-widest text-xs">Google Workspace includes:</p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-10 max-w-5xl mx-auto">
          {tools.map((tool, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <img src={tool.icon} className="w-10 h-10 object-contain" alt={tool.name} />
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkspaceTools;
