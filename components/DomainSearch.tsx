
import React, { useState } from 'react';
import { getDomainSuggestions } from '../services/geminiService';

const DomainSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isBrainstorming, setIsBrainstorming] = useState(false);
  const [aiResult, setAiResult] = useState<{ suggestions: string[]; advice: string } | null>(null);

  const handleBrainstorm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setIsBrainstorming(true);
    const result = await getDomainSuggestions(query);
    setAiResult(result);
    setIsBrainstorming(false);
  };

  return (
    <section id="domains" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-[2.5rem] p-8 md:p-16 text-white shadow-2xl relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20"></div>

          <div className="max-w-3xl relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Find Your Perfect Identity</h2>
            <p className="text-blue-100 text-lg mb-10 opacity-80">
              Don't have a name yet? Describe your business and let our <span className="font-bold text-blue-300">AI Assistant</span> brainstorm the best available domain names for you.
            </p>

            <form onSubmit={handleBrainstorm} className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-grow relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., A organic coffee shop in Kathmandu..."
                  className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all backdrop-blur-sm"
                />
              </div>
              <button
                type="submit"
                disabled={isBrainstorming}
                className="bg-blue-500 hover:bg-blue-400 px-8 py-4 rounded-xl font-bold transition-all disabled:opacity-50 flex items-center justify-center min-w-[160px]"
              >
                {isBrainstorming ? (
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Brainstorm Domains'}
              </button>
            </form>

            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <span className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full">.com <span className="text-green-400">$10.99</span></span>
              <span className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full">.com.np <span className="text-blue-400">FREE</span></span>
              <span className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full">.net <span className="text-green-400">$12.99</span></span>
              <span className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full">.org <span className="text-green-400">$11.50</span></span>
            </div>
          </div>

          {/* AI Suggestions Display */}
          {aiResult && (
            <div className="mt-12 p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md animate-in slide-in-from-bottom-8 duration-500">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
                AI Brainstorm Results
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {aiResult.suggestions.map((s, i) => (
                  <div key={i} className="bg-white/10 p-4 rounded-xl flex items-center justify-between group hover:bg-white/20 transition-all cursor-pointer border border-white/5">
                    <span className="font-mono text-lg">{s}</span>
                    <button className="text-xs font-bold uppercase tracking-wider text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity">Check Availability</button>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-blue-500/10 rounded-xl border-l-4 border-blue-500">
                <p className="text-blue-200 italic">" {aiResult.advice} "</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DomainSearch;
