
import React from 'react';

const BusinessSolutions: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-6">Solutions for businesses,</h2>
        <p className="text-[#2563EB] text-4xl md:text-5xl font-black mb-8 leading-tight">साना देखि ठूला सबैका लागि</p>
        <p className="text-slate-500 font-medium mb-16 max-w-2xl mx-auto">
          No matter the size, Google Workspace ले तपाईंको business को सबै needs पूरा गर्छ
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'For enterprise',
              desc: 'Secure collaboration tools for enterprise, with premium AI and enterprise-grade security built in for all the ways work is changing.',
              image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400'
            },
            {
              title: 'For small business',
              desc: 'Tools for small businesses that help teams and individuals with everyday tasks like scheduling appointments and email marketing.',
              image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400'
            },
            {
              title: 'For new business',
              desc: 'Essentials tools for new businesses and startups, including business email domains, online file sharing and storage, and more.',
              image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400'
            }
          ].map((sol, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-[3rem] p-8 text-left shadow-xl shadow-slate-100 hover:-translate-y-2 transition-all">
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 shadow-inner">
                <img src={sol.image} className="w-full h-full object-cover" alt={sol.title} />
              </div>
              <h4 className="text-xl font-black mb-4">{sol.title}</h4>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">{sol.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessSolutions;
