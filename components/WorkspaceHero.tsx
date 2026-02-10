import React from 'react';

const WorkspaceHero: React.FC = () => {
  return (
    <section className="relative pt-10 pb-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        {/* Countdown Area */}
        <div className="mb-10 inline-block">
          <div className="text-[#FF8A8A] font-serif italic text-lg mb-2">Valentine's offer</div>
          <div className="flex gap-4 justify-center items-end">
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-black text-[#2563EB]">03</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Days</span>
            </div>
            <span className="text-4xl text-[#2563EB] font-black pb-1">:</span>
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-black text-[#2563EB]">14</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Hrs</span>
            </div>
            <span className="text-4xl text-[#2563EB] font-black pb-1">:</span>
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-black text-[#2563EB]">40</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Min</span>
            </div>
            <span className="text-4xl text-[#2563EB] font-black pb-1">:</span>
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-black text-[#2563EB]">35</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sec</span>
            </div>
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-[#6B7280] mb-6 tracking-tight">Google Workspace</h2>
        
        <div className="flex justify-center gap-4 mb-16 scale-125">
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" className="w-6 h-6" alt="Gmail" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg" className="w-6 h-6" alt="Calendar" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-6 h-6" alt="Drive" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/Google_Docs_logo_%282014-2020%29.svg" className="w-6 h-6" alt="Docs" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Meet_icon_%282020%29.svg" className="w-6 h-6" alt="Meet" />
        </div>

        <h1 className="
          text-3xl md:text-5xl lg:text-6xl 
          font-black 
          leading-snug md:leading-normal lg:leading-relaxed 
          mb-8 lg:mb-12
        ">
          <span className="text-[#2563EB]">किन केही</span> Businesses efficiently चल्छन्,  
          र केही daily operations मै struggle  
          <span className="text-[#2563EB]">गर्छन्?</span>
        </h1>

        <p className="text-slate-500 font-medium text-lg mb-12">
          Reason luck, ads वा team size होइन। Reason हो right partner with right tools.
        </p>

       

<div className="relative flex flex-col items-center mb-16 lg:mb-20 mx-auto w-full max-w-[360px] md:max-w-[380px]">
 <div className="relative mx-auto mb-16 lg:mb-20 max-w-[340px] md:max-w-[380px]">
  {/* subtle outer glow / shadow layer */}
  <div className="absolute inset-0 bg-pink-200/40 rounded-3xl blur-xl scale-110 -z-10"></div>

  <div 
    className="
      bg-[#F43F5E] text-white
      rounded-3xl px-8 md:px-12 py-10 md:py-14
      border-4 border-dashed border-white/60
      shadow-2xl relative z-10
      flex flex-col items-center justify-center
    "
  >
    {/* Top small text */}
    <div className="text-sm md:text-base uppercase font-bold tracking-widest mb-1 opacity-90">
      DISCOUNT UP TO
    </div>

    {/* Large percentage */}
    <div className="text-7xl md:text-8xl lg:text-9xl font-black leading-none mb-4 md:mb-6">
      20<span className="text-6xl md:text-7xl lg:text-8xl">%</span>
    </div>

    {/* After discount label */}
    <div className="text-base md:text-lg uppercase font-bold tracking-wider mb-2 opacity-90">
      AFTER DISCOUNT
    </div>

    {/* Price */}
    <div className="text-6xl md:text-7xl lg:text-8xl font-black leading-none">
      Rs. <span className="text-7xl md:text-8xl lg:text-9xl">499</span>
    </div>
  </div>
</div>
    

        <p className="text-slate-600 font-bold mb-10 max-w-2xl mx-auto">
          Everything Your Business Needs to Work Smarter. A complete Google Workspace setup done right by Nest Nepal.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="bg-[#F43F5E] text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-rose-200 text-sm">
            15 min · Free Demo
          </button>
          <button className="bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-full font-bold flex items-center gap-2 text-sm hover:bg-slate-50">
            Get a quotation <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

        {/* Video Placeholder */}
        <div className="max-w-4xl mx-auto aspect-video bg-slate-100 rounded-[3rem] shadow-inner flex items-center justify-center group cursor-pointer relative overflow-hidden">
           <div className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all z-10">
              <svg className="w-8 h-8 text-slate-900 fill-current translate-x-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
           </div>
           <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-white/0 opacity-50"></div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default WorkspaceHero;