
import React, { useState } from 'react';

const WorkspaceFAQ: React.FC = () => {
  const [active, setActive] = useState<number | null>(0);

  const questions = [
    { q: "Is Google Workspace compatible with my current email client?", a: "Yes, Google Workspace is fully compatible with Outlook, Apple Mail, and mobile apps via IMAP/POP3. However, we recommend the native Gmail interface for the best experience." },
    { q: "Can I transfer my current Google Workspace account to Nest Nepal?", a: "Absolutely! We provide a seamless transition with no downtime. Our team will handle the migration and setup for you." },
    { q: "Are there any fees for transferring a domain to Nest Nepal?", a: "We don't charge any hidden fees for the transfer process. You only pay for the domain renewal extension as per standard rates." },
    { q: "Are there any hidden charges for Nest Nepal Customers?", a: "No hidden charges. Our pricing is transparent and includes localized support, GST compliance, and billing convenience for Nepali businesses." },
    { q: "What all does Gsuite productivity suite include?", a: "It includes Gmail, Drive, Meet, Calendar, Docs, Sheets, Slides, Forms, Sites, Keep, and more, all integrated into a secure enterprise platform." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Frequently Asked Questions <span className="text-[#2563EB]">(FAQs)</span></h2>
        </div>

        <div className="space-y-2">
          {questions.map((item, i) => (
            <div key={i} className="border-b border-slate-100 last:border-0">
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className="w-full flex items-center justify-between py-8 text-left group"
              >
                <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{item.q}</span>
                <span className={`w-6 h-6 transition-transform ${active === i ? 'rotate-180' : ''}`}>
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </button>
              {active === i && (
                <div className="pb-8 text-slate-500 font-medium text-sm leading-relaxed animate-in slide-in-from-top-2 duration-300">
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

export default WorkspaceFAQ;
