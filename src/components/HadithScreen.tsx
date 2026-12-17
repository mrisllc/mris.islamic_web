import React, { useState } from 'react';
import { BookMarked, Search, Bookmark, Share2, Check } from 'lucide-react';
import { HADITH_LIST } from '../data/hadithData';
import { BookmarkItem } from '../types';

interface HadithScreenProps {
  darkMode: boolean;
  onAddBookmark: (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
  isBookmarked: (title: string) => boolean;
}

export const HadithScreen: React.FC<HadithScreenProps> = ({
  darkMode,
  onAddBookmark,
  isBookmarked
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHadith = HADITH_LIST.filter(h => 
    h.bengali.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.narrator.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopy = (hadith: typeof HADITH_LIST[0]) => {
    const text = `হাদিস: "${hadith.bengali}"\n\nবর্ণনাকারী: ${hadith.narrator}\nসূত্র: ${hadith.source} (${hadith.grade})`;
    navigator.clipboard.writeText(text);
    setCopiedId(hadith.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="hadith-screen" className="space-y-6 pb-16">
      {/* Search */}
      <div className={`p-4 rounded-3xl border shadow-xs ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="হাদিস বিষয় বা বর্ণনাকারী দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-sm border focus:outline-hidden focus:ring-2 focus:ring-emerald-500 ${
              darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
            }`}
          />
        </div>
      </div>

      {/* Hadith List */}
      <div className="space-y-4">
        {filteredHadith.map(hadith => {
          const bookmarkTitle = `হাদিস: ${hadith.chapter}`;
          const bookmarked = isBookmarked(bookmarkTitle);

          return (
            <div
              key={hadith.id}
              id={`hadith-card-${hadith.id}`}
              className={`p-6 rounded-3xl border shadow-xs transition-all space-y-4 ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                  {hadith.chapter}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onAddBookmark({
                      type: 'hadith',
                      title: bookmarkTitle,
                      subtitle: hadith.bengali,
                      data: hadith
                    })}
                    className={`p-2 rounded-xl border transition-all ${
                      bookmarked
                        ? 'bg-amber-400 text-slate-900 border-amber-300'
                        : darkMode ? 'border-slate-700 text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-400 hover:text-slate-600'
                    }`}
                    title="বুকমার্ক করুন"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleCopy(hadith)}
                    className={`p-2 rounded-xl border transition-all ${
                      darkMode ? 'border-slate-700 text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-400 hover:text-slate-600'
                    }`}
                    title="কপি করুন"
                  >
                    {copiedId === hadith.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {hadith.arabic && (
                <p className="text-xl sm:text-2xl font-serif text-right text-emerald-700 dark:text-emerald-400 leading-loose" dir="rtl">
                  {hadith.arabic}
                </p>
              )}

              <p className={`text-base font-bold leading-relaxed ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                "{hadith.bengali}"
              </p>

              {hadith.lesson && (
                <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">শিক্ষা: </span>
                  {hadith.lesson}
                </div>
              )}

              <div className="flex justify-between items-center text-xs opacity-75 pt-2 border-t border-slate-100 dark:border-slate-700">
                <span>বর্ণনায়: <strong>{hadith.narrator}</strong></span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{hadith.source}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
