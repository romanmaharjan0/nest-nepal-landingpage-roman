
import React, { useState } from 'react';

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Lite',
      price: isAnnual ? '999' : '120',
      description: 'Perfect for beginners and small personal blogs.',
      features: ['2GB NVMe Storage', 'Unlimited Bandwidth', '1 Website', 'Free SSL', 'Weekly Backup'],
      recommended: false,
    },
    {
      name: 'Business',
      price: isAnnual ? '2,499' : '299',
      description: 'The best value for growing professional sites.',
      features: ['20GB NVMe Storage', 'Unlimited Bandwidth', '10 Websites', 'Free SSL', 'Daily Backup', 'Free Domain'],
      recommended: true,
    },
    {
      name: 'Enterprise',
      price: isAnnual ? '5,999' : '650',
      description: 'High performance for large commerce stores.',
      features: ['100GB NVMe Storage', 'Unlimited Bandwidth', 'Unlimited Websites', 'Premium SSL', 'Real-time Backup'],
      recommended: false,
    }
  ];

  return (
    <section id="plans" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Flexible Pricing Plans</h2>
          <p className="text-slate-500 font-medium mb-12">No hidden costs. Switch or cancel at any time.</p>
          
          <div className="inline-flex items-center bg-slate-100 p-2 rounded-full mb-12">
            <button 
                onClick={() => setIsAnnual(false)}
                className={`px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${!isAnnual ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
                Monthly
            </button>
            <button 
                onClick={() => setIsAnnual(true)}
                className={`px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${isAnnual ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
                Yearly <span className="text-rose-500 font-black">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative p-10 rounded-[3rem] transition-all duration-500 ${
                plan.recommended 
                ? 'bg-blue-600 text-white scale-105 shadow-[0_32px_64px_-16px_rgba(37,99,235,0.25)] z-10' 
                : 'bg-white border-2 border-slate-50 text-slate-900 hover:border-blue-100'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-rose-500 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">Recommended</span>
                </div>
              )}
              
              <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">{plan.name}</h3>
              <p className={`mb-10 text-sm font-medium ${plan.recommended ? 'text-blue-100' : 'text-slate-400'}`}>{plan.description}</p>
              
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-lg font-bold">NPR</span>
                <span className="text-6xl font-black tracking-tighter">{plan.price}</span>
                <span className="text-sm font-bold opacity-70">/{isAnnual ? 'yr' : 'mo'}</span>
              </div>

              <ul className="space-y-5 mb-12">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 text-sm font-bold">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.recommended ? 'bg-blue-400 text-white' : 'bg-blue-50 text-blue-600'}`}>
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <span className={plan.recommended ? 'text-blue-50' : 'text-slate-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all ${
                plan.recommended 
                ? 'bg-white text-blue-600 hover:scale-105 shadow-xl shadow-blue-900/20' 
                : 'bg-rose-500 text-white hover:bg-rose-600 hover:scale-105 shadow-xl shadow-rose-200'
              }`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
