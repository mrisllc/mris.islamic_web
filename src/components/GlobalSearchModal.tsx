import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Sparkles, 
  ArrowRight,
  Filter
} from 'lucide-react';
import { SURAH_LIST } from '../data/quranData';
import { ALL_114_SURAHS } from '../data/surahList114';
import { DUAS_LIST } from '../data/duaData';
import { HADITH_LIST } from '../data/hadithData';
import { NAMES_OF_ALLAH } from '../data/namesOfAllahData';
import { ScreenType, BookmarkItem } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onNavigate: (screen: ScreenType, target?: { surahNumber?: number; duaId?: string }) => void;
  onAddBookmark?: (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
}

type SearchCategory = 'all' | 'quran' | 'hadith' | 'dua' | 'names';

interface SearchResultItem {
  id: string;
  type: 'quran' | 'hadith' | 'dua' | 'names';
  title: string;
  subtitle: string;
  arabic?: string;
  translation: string;
  screenTarget: ScreenType;
  meta?: { surahNumber?: number; duaId?: string };
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  onNavigate
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
      setActiveCategory('all');
    }
  }, [isOpen]);

  // Build searchable items
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const list: SearchResultItem[] = [];

    // 1. Search Quran (All 114 Surahs & Ayahs)
    if (activeCategory === 'all' || activeCategory === 'quran') {
      ALL_114_SURAHS.forEach(surah => {
        if (
          surah.nameBengali.toLowerCase().includes(q) ||
          surah.englishName.toLowerCase().includes(q) ||
          surah.meaningBengali.toLowerCase().includes(q) ||
          surah.nameArabic.includes(query.trim()) ||
          surah.number.toString() === q
        ) {
          list.push({
            id: `surah-${surah.number}`,
            type: 'quran',
            title: `সূরা ${surah.nameBengali} (${surah.englishName})`,
            subtitle: `সূরা নং ${surah.number} • আয়াত: ${surah.ayahCount} • ${surah.revelationType}`,
            arabic: surah.nameArabic,
            translation: `অর্থ: ${surah.meaningBengali}`,
            screenTarget: 'quran',
            meta: { surahNumber: surah.number }
          });
        }
      });

      SURAH_LIST.forEach(surah => {
        // Match individual Ayahs
        surah.ayahs.forEach(ayah => {
          if (
            ayah.translation.toLowerCase().includes(q) ||
            ayah.transliteration.toLowerCase().includes(q) ||
            ayah.arabic.includes(query.trim())
          ) {
            list.push({
              id: `ayah-${ayah.id}`,
              type: 'quran',
              title: `সূরা ${surah.nameBengali} : আয়াত ${ayah.ayahNumber}`,
              subtitle: `উচ্চারণ: ${ayah.transliteration}`,
              arabic: ayah.arabic,
              translation: ayah.translation,
              screenTarget: 'quran',
              meta: { surahNumber: surah.number }
            });
          }
        });
      });
    }

    // 2. Search Duas
    if (activeCategory === 'all' || activeCategory === 'dua') {
      DUAS_LIST.forEach(dua => {
        if (
          dua.title.toLowerCase().includes(q) ||
          dua.category.toLowerCase().includes(q) ||
          dua.translation.toLowerCase().includes(q) ||
          dua.transliteration.toLowerCase().includes(q) ||
          dua.arabic.includes(query.trim())
        ) {
          list.push({
            id: dua.id,
            type: 'dua',
            title: dua.title,
            subtitle: `ক্যাটাগরি: ${dua.category} • সূত্র: ${dua.reference || 'মাসনূন দোয়া'}`,
            arabic: dua.arabic,
            translation: dua.translation,
            screenTarget: 'dua',
            meta: { duaId: dua.id }
          });
        }
      });
    }

    // 3. Search Hadith
    if (activeCategory === 'all' || activeCategory === 'hadith') {
      HADITH_LIST.forEach(hadith => {
        if (
          hadith.chapter.toLowerCase().includes(q) ||
          hadith.narrator.toLowerCase().includes(q) ||
          hadith.bengali.toLowerCase().includes(q) ||
          (hadith.lesson && hadith.lesson.toLowerCase().includes(q)) ||
          (hadith.arabic && hadith.arabic.includes(query.trim()))
        ) {
          list.push({
            id: hadith.id,
            type: 'hadith',
            title: `হাদিস: ${hadith.chapter}`,
            subtitle: `বর্ণনাকারী: ${hadith.narrator} • ${hadith.source}`,
            arabic: hadith.arabic,
            translation: hadith.bengali,
            screenTarget: 'hadith'
          });
        }
      });
    }

    // 4. Search 99 Names of Allah
    if (activeCategory === 'all' || activeCategory === 'names') {
      NAMES_OF_ALLAH.forEach(name => {
        if (
          name.transliteration.toLowerCase().includes(q) ||
          name.meaning.toLowerCase().includes(q) ||
          name.explanation.toLowerCase().includes(q) ||
          name.arabic.includes(q)
        ) {
          list.push({
            id: `name-${name.id}`,
            type: 'names',
            title: `${name.transliteration} (${name.arabic})`,
            subtitle: `নাম্বার: #${name.id} • অর্থ: ${name.meaning}`,
            arabic: name.arabic,
            translation: name.explanation,
            screenTarget: 'names'
          });
        }
      });
    }

    return list;
  }, [query, activeCategory]);

  if (!isOpen) return null;

  const handleSelectResult = (item: SearchResultItem) => {
    onNavigate(item.screenTarget, item.meta);
    onClose();
  };

  const getCategoryIcon = (type: SearchResultItem['type']) => {
    switch (type) {
      case 'quran':
        return <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'hadith':
        return <BookMarked className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'dua':
        return <Heart className="w-4 h-4 text-rose-600 dark:text-rose-400" />;
      case 'names':
        return <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
    }
  };

  const getCategoryBadgeLabel = (type: SearchResultItem['type']) => {
    switch (type) {
      case 'quran': return 'কুরআন';
      case 'hadith': return 'হাদিস';
      case 'dua': return 'দোয়া';
      case 'names': return 'আল্লাহর নাম';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 sm:pt-16 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="fixed inset-0"
        onClick={onClose}
      />

      <div 
        className={`relative w-full max-w-2xl rounded-3xl shadow-2xl border flex flex-col max-h-[85vh] overflow-hidden z-10 ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
        }`}
      >
        {/* Search Input Bar */}
        <div className={`p-4 border-b flex items-center gap-3 ${
          darkMode ? 'border-slate-800 bg-slate-800/50' : 'border-slate-100 bg-slate-50/70'
        }`}>
          <div className="w-9 h-9 rounded-xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Search className="w-5 h-5" />
          </div>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="কুরআন, হাদিস, দোয়া বা শব্দ দিয়ে খুঁজুন..."
            className={`w-full bg-transparent text-sm sm:text-base font-medium focus:outline-hidden placeholder-slate-400 ${
              darkMode ? 'text-slate-100' : 'text-slate-800'
            }`}
          />

          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onClose}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 border ${
              darkMode ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-200'
            }`}
          >
            বন্ধ করুন
          </button>
        </div>

        {/* Filter Pills */}
        <div className={`px-4 py-2.5 border-b flex items-center gap-2 overflow-x-auto text-xs ${
          darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'
        }`}>
          <span className="text-slate-400 flex items-center gap-1 shrink-0 font-medium">
            <Filter className="w-3.5 h-3.5" /> ফিল্টার:
          </span>

          {(['all', 'quran', 'hadith', 'dua', 'names'] as const).map(cat => {
            const labels: Record<SearchCategory, string> = {
              all: 'সবকিছু',
              quran: 'কুরআন',
              hadith: 'হাদিস',
              dua: 'দোয়া',
              names: 'আল্লাহর ৯৯ নাম'
            };

            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : darkMode
                      ? 'bg-slate-800 text-slate-400 hover:text-slate-200'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {labels[cat]}
              </button>
            );
          })}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5">
          {!query.trim() ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                দ্রুত সার্চ করুন
              </p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                যেমন: <em>"ফাতিহা", "আয়াতুল কুরসী", "নিয়ত", "রহমত", "ক্ষমা", "দোয়া"</em> লিখে সার্চ করুন।
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-2">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                "{query}" দিয়ে কোনো ফলাফল পাওয়া যায়নি
              </p>
              <p className="text-xs text-slate-400">
                বানানটি আবার দেখে নিন অথবা অন্য কোনো কীওয়ার্ড ব্যবহার করুন।
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-slate-400 px-1">
                {results.length} টি ফলাফল পাওয়া গেছে
              </div>

              {results.map(item => (
                <div
                  key={item.id}
                  onClick={() => handleSelectResult(item)}
                  className={`p-3.5 sm:p-4 rounded-2xl border cursor-pointer transition-all hover:scale-[1.005] ${
                    darkMode
                      ? 'bg-slate-800/80 border-slate-700/80 hover:border-emerald-500 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200/80 hover:border-emerald-500 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="p-1 rounded-lg bg-slate-200/60 dark:bg-slate-700">
                        {getCategoryIcon(item.type)}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        {getCategoryBadgeLabel(item.type)}
                      </span>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        {item.title}
                      </h4>
                    </div>

                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  </div>

                  {item.arabic && (
                    <p className="text-base font-serif text-right text-emerald-700 dark:text-emerald-300 my-1 line-clamp-1" dir="rtl">
                      {item.arabic}
                    </p>
                  )}

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {item.translation}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-1 truncate">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
