import React, { useState } from 'react';
import { Sparkles, Search } from 'lucide-react';
import { NAMES_OF_ALLAH } from '../data/namesOfAllahData';

interface NamesScreenProps {
  darkMode: boolean;
}

export const NamesScreen: React.FC<NamesScreenProps> = ({ darkMode }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredNames = NAMES_OF_ALLAH.filter(n =>
    n.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.explanation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="names-screen" className="space-y-6 pb-16">
      {/* Search and Header */}
      <div className={`p-6 rounded-3xl border shadow-xs text-center space-y-4 ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            আল্লাহ তায়ালার ৯৯টি গুণবাচক পবিত্র নাম
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "আল্লাহর সুন্দর সুন্দর নাম রয়েছে, তোমরা তাঁকে সেসব নামেই ডাকবে।" (সূরা আল-আরাফ: ১৮০)
          </p>
        </div>

        <div className="relative max-w-md mx-auto">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="নাম বা অর্থ দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-sm border focus:outline-hidden focus:ring-2 focus:ring-amber-500 ${
              darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
            }`}
          />
        </div>
      </div>

      {/* Grid of Names */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredNames.map(name => (
          <div
            key={name.id}
            className={`p-5 rounded-3xl border shadow-xs transition-all space-y-3 ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-amber-500' : 'bg-white border-slate-200 hover:border-amber-500 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold text-xs flex items-center justify-center">
                {name.id}
              </span>
              <p className="text-2xl font-serif text-amber-700 dark:text-amber-400 font-bold" dir="rtl">
                {name.arabic}
              </p>
            </div>

            <div>
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-100">
                {name.transliteration}
              </h4>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                অর্থ: {name.meaning}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {name.explanation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
