
import React from 'react';

const PartnerLogos: React.FC = () => {
  const partners = [
    { name: 'Ministry of Health', icon: '🏥' },
    { name: 'CAN', icon: '🏛️' },
    { name: 'Sita Air', icon: '✈️' },
    { name: 'Citizen Bank', icon: '🏦' },
    { name: 'Nagarik', icon: '🗞️' },
    { name: 'IMS Group', icon: '🏢' },
    { name: 'DHI', icon: '🏗️' },
    { name: 'Keystone', icon: '🏠' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-slate-500 font-bold mb-4">Get A Free 15 Min Demo · See if it fits your business</p>
        <p className="text-xl md:text-2xl font-black text-slate-800 mb-12">
          Trusted by 1,000+ Nepali businesses on their growth journey. <span className="text-[#2563EB]">अब तपाईंको team तयार छ?</span>
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-60">
          {partners.map((p, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl mb-1 grayscale">{p.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerLogos;
