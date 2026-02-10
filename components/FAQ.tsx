
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [active, setActive] = useState<number | null>(0);

  const questions = [
    { q: "How long does it take to set up?", a: "Instantly! Once your payment is confirmed, our automated provisioning system sets up your hosting environment in under 60 seconds." },
    { q: "Can I transfer my existing website?", a: "Yes, we offer FREE white-glove website migration. Our team will handle the move for you without any downtime." },
    { q: "Is customer support available locally?", a: "Absolutely. We provide 24/7 localized support via phone, live chat, and tickets from our Kathmandu office." },
    { q: "Do you offer a money-back guarantee?", a: "Yes, we offer a 30-day no-questions-asked money-back guarantee on all our shared hosting plans." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-6">Got Questions?</h2>
          <p className="text-slate-500 font-medium">Everything you need to know about our services.</p>
        </div>

        <div className="space-y-4">
          {questions.map((item, i) => (
            <div key={i} className="border-2 border-slate-50 rounded-3xl overflow-hidden hover:border-blue-100 transition-colors">
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className="w-full flex items-center justify-between p-8 text-left group"
              >
                <span className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">{item.q}</span>
                <span className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition-transform ${active === i ? 'rotate-180 bg-blue-600 text-white' : ''}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </button>
              {active === i && (
                <div className="px-8 pb-8 text-slate-500 font-medium leading-relaxed animate-in slide-in-from-top-2 duration-300">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
