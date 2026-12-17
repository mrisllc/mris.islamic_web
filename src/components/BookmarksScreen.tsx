import React from 'react';
import { Bookmark, Trash2, BookOpen, Heart, BookMarked, ArrowRight } from 'lucide-react';
import { BookmarkItem, ScreenType } from '../types';

interface BookmarksScreenProps {
  darkMode: boolean;
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (id: string) => void;
  onNavigate: (screen: ScreenType, target?: { surahNumber?: number; duaId?: string }) => void;
}

export const BookmarksScreen: React.FC<BookmarksScreenProps> = ({
  darkMode,
  bookmarks,
  onRemoveBookmark,
  onNavigate
}) => {
  return (
    <div id="bookmarks-screen" className="space-y-6 pb-16 max-w-3xl mx-auto">
      <div className={`p-6 rounded-3xl border shadow-xs ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              বুকমার্ক ও সংরক্ষিত তালিকা
            </h2>
            <p className="text-xs text-slate-400">
              মোট সংরক্ষিত উপাদান: {bookmarks.length} টি
            </p>
          </div>
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className={`p-10 rounded-3xl border text-center space-y-3 ${
          darkMode ? 'bg-slate-800/50 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
        }`}>
          <Bookmark className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-semibold">আপনার কোনো সংরক্ষিত আয়াত বা দোয়া নেই।</p>
          <p className="text-xs">কুরআন, হাদিস বা দোয়ার পাশে থাকা বুকমার্ক আইকনে ক্লিক করে সেভ করুন।</p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('quran')}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
            >
              কুরআন পড়তে যান
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarks.map(item => (
            <div
              key={item.id}
              className={`p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0 mt-0.5">
                  {item.type === 'quran' && <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                  {item.type === 'dua' && <Heart className="w-4 h-4 text-rose-600 dark:text-rose-400" />}
                  {item.type === 'hadith' && <BookMarked className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    if (item.type === 'quran' && item.data?.surahNumber) {
                      onNavigate('quran', { surahNumber: Number(item.data.surahNumber) });
                    } else if (item.type === 'dua' && item.data?.id) {
                      onNavigate('dua', { duaId: String(item.data.id) });
                    } else {
                      onNavigate(item.type);
                    }
                  }}
                  className="p-2 rounded-xl text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors cursor-pointer"
                  title="খুলুন"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onRemoveBookmark(item.id)}
                  className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                  title="মুছে ফেলুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
