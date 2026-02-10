
import React from 'react';

const AppsIntegration: React.FC = () => {
  const apps = [
    { name: 'WordPress', desc: 'The world\'s most popular CMS', color: 'bg-blue-600' },
    { name: 'Node.js', desc: 'High-performance runtime', color: 'bg-green-600' },
    { name: 'Laravel', desc: 'The PHP framework for artisans', color: 'bg-rose-600' },
    { name: 'Python', desc: 'AI and Data Science power', color: 'bg-yellow-500' },
    { name: 'React', desc: 'Modern frontend library', color: 'bg-cyan-500' },
    { name: 'MySQL', desc: 'Reliable database systems', color: 'bg-blue-400' },
  ];

  return (
    <section id="apps" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <div className="bg-rose-50 text-rose-600 font-black px-4 py-1.5 rounded-full inline-block text-[10px] uppercase tracking-widest mb-6">
              Full Compatibility
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">
              Launch Your <span className="text-blue-600">Favorite</span> Apps in Seconds.
            </h2>
            <p className="text-xl text-slate-500 font-medium mb-12 leading-relaxed">
              We support over 400+ applications with 1-click installation. No more manual setup or complex configurations.
            </p>
            <ul className="space-y-4 mb-12">
                {['Automatic Security Updates', 'High Performance Caching', 'Cloud Native Architecture'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-slate-700">
                        <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                        </div>
                        {item}
                    </li>
                ))}
            </ul>
            <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl">
              View Marketplace
            </button>
          </div>
          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 gap-6">
                {apps.map((app, i) => (
                    <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer">
                        <div className={`w-14 h-14 ${app.color} rounded-2xl flex items-center justify-center text-white font-black text-2xl mb-6 shadow-lg group-hover:-translate-y-2 transition-transform`}>
                            {app.name[0]}
                        </div>
                        <h4 className="text-xl font-black text-slate-900 mb-2">{app.name}</h4>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{app.desc}</p>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppsIntegration;
