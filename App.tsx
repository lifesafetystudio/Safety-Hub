
import React, { useState, useEffect, useCallback } from 'react';
import { SafetyEvent, SafetyCategory } from './types';
import { generateSafetyInsights } from './services/geminiService';
import SafetyCard from './components/SafetyCard';
import CommentsSection from './components/CommentsSection';
import { Shield, RefreshCw, AlertTriangle, BookOpen, Info } from 'lucide-react';

const App: React.FC = () => {
  const [events, setEvents] = useState<SafetyEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>(SafetyCategory.HOME);

  const fetchInsights = useCallback(async (category: string) => {
    setLoading(true);
    try {
      const newInsights = await generateSafetyInsights(category);
      setEvents(newInsights);
    } catch (error) {
      console.error("Error fetching insights:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInsights(activeCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-2 rounded-lg">
              <Shield className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Life Safety <span className="text-red-600">Studio</span></h1>
          </div>
          <button 
            onClick={() => fetchInsights(activeCategory)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-black text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        {/* Hero Section */}
        <section className="mb-8 relative overflow-hidden">
          <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative z-10">
            <div className="max-w-2xl">
              <div className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-4">Educational Hub</div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">Proactive Hazard Prevention</h2>
              <p className="text-slate-500 leading-relaxed text-base md:text-lg max-w-xl">
                Identifying the silent risks in daily life. Use our AI-driven insights to transform near-misses into safety knowledge.
              </p>
            </div>
            <div className="hidden lg:flex flex-col gap-4">
              <div className="p-4 bg-red-600 text-white rounded-xl shadow-lg shadow-red-200 text-center w-32">
                <p className="text-2xl font-bold tracking-tighter">0.0%</p>
                <p className="text-[10px] uppercase font-bold text-red-100">Violence</p>
              </div>
              <div className="p-4 bg-slate-900 text-white rounded-xl shadow-lg shadow-slate-200 text-center w-32">
                <p className="text-2xl font-bold tracking-tighter">AI</p>
                <p className="text-[10px] uppercase font-bold text-slate-400">Insights</p>
              </div>
            </div>
          </div>
          {/* Subtle Background Decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        </section>

        {/* Category Navigation */}
        <div className="flex overflow-x-auto gap-3 pb-4 mb-8 no-scrollbar scroll-smooth">
          {Object.values(SafetyCategory).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 border ${
                activeCategory === cat 
                ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-100' 
                : 'bg-white text-slate-500 border-slate-200 hover:border-red-300 hover:text-red-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white h-80 rounded-xl animate-pulse border border-slate-100" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.length > 0 ? (
              events.map((event) => (
                <SafetyCard key={event.id} event={event} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-slate-200">
                <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">No safety data currently available.</p>
              </div>
            )}
          </div>
        )}

        {/* Educational Info */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 flex gap-4 hover:border-red-200 transition-colors">
            <div className="bg-red-50 p-3 rounded-lg shrink-0 h-fit">
              <AlertTriangle className="text-red-500 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">What is a Near-Miss?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                An event that could have caused harm but didn't. Recognizing these "lucky breaks" allows us to fix hazards before they escalate into incidents.
              </p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 flex gap-4 hover:border-red-200 transition-colors">
            <div className="bg-slate-50 p-3 rounded-lg shrink-0 h-fit">
              <BookOpen className="text-slate-900 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Safety Culture</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Life Safety Studio promotes a culture where education is the primary shield. Our data focuses strictly on mitigation and safe practices.
              </p>
            </div>
          </div>
        </section>

        {/* Feedback Section */}
        <CommentsSection />
      </main>

      <footer className="mt-20 py-10 border-t border-slate-200 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield className="text-red-600 w-4 h-4" />
          <span className="text-slate-900 font-bold text-sm tracking-tight">Life Safety Studio</span>
        </div>
        <p className="text-slate-400 text-[10px] uppercase tracking-widest font-semibold">
          AI Educational Information Tool • Non-Violent Documentation
        </p>
        <p className="text-slate-400 text-xs mt-4">© 2024. Designed for community awareness and prevention.</p>
      </footer>
    </div>
  );
};

export default App;
