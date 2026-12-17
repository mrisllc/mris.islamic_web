import React, { useState, useMemo, useEffect } from 'react';
import { 
  Heart, 
  Search, 
  Bookmark, 
  Check, 
  Sparkles, 
  ChevronRight, 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  Copy,
  Info,
  Repeat
} from 'lucide-react';
import { DUAS_LIST } from '../data/duaData';
import { BookmarkItem, Dua } from '../types';
import { normalizeDigits } from '../utils/quranApi';
import { toBengaliDigits } from '../utils/prayerCalculator';

interface DuaScreenProps {
  darkMode: boolean;
  onAddBookmark: (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
  isBookmarked: (title: string) => boolean;
  initialDuaId?: string | null;
  onClearInitialDua?: () => void;
}

export const DuaScreen: React.FC<DuaScreenProps> = ({
  darkMode,
  onAddBookmark,
  isBookmarked,
  initialDuaId,
  onClearInitialDua
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'reading'>('list');
  const [selectedDua, setSelectedDua] = useState<Dua>(DUAS_LIST[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [repeatTally, setRepeatTally] = useState<number>(0);

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (initialDuaId) {
      const targetDua = DUAS_LIST.find(d => d.id === initialDuaId);
      if (targetDua) {
        stopSpeech();
        setSelectedDua(targetDua);
        setRepeatTally(0);
        setViewMode('reading');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      onClearInitialDua?.();
    }
  }, [initialDuaId, onClearInitialDua]);

  const filteredDuas = useMemo(() => {
    const rawQ = searchQuery.trim();
    const q = rawQ.toLowerCase();
    const qNum = normalizeDigits(rawQ);

    return DUAS_LIST.filter(d => {
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        (d.titleArabic && d.titleArabic.includes(rawQ)) ||
        d.translation.toLowerCase().includes(q) ||
        d.transliteration.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        (d.number && d.number.toString().includes(qNum))
      );
    });
  }, [searchQuery]);

  const handleSelectDua = (dua: Dua) => {
    stopSpeech();
    setSelectedDua(dua);
    setRepeatTally(0);
    setViewMode('reading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextDua = () => {
    const currentIndex = DUAS_LIST.findIndex(d => d.id === selectedDua.id);
    if (currentIndex < DUAS_LIST.length - 1) {
      stopSpeech();
      setSelectedDua(DUAS_LIST[currentIndex + 1]);
      setRepeatTally(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevDua = () => {
    const currentIndex = DUAS_LIST.findIndex(d => d.id === selectedDua.id);
    if (currentIndex > 0) {
      stopSpeech();
      setSelectedDua(DUAS_LIST[currentIndex - 1]);
      setRepeatTally(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopy = (dua: Dua) => {
    const text = `${dua.title}\n\n${dua.arabic}\n\nউচ্চারণ: ${dua.transliteration}\n\nঅনুবাদ: ${dua.translation}\n\nরেফারেন্স: ${dua.reference}${dua.benefit ? `\nফযীলত: ${dua.benefit}` : ''}`;
    navigator.clipboard.writeText(text);
    setCopiedId(dua.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Text-To-Speech Pronunciation
  const handleSpeakArabic = (text: string) => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    if (isPlayingAudio) {
      stopSpeech();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const currentDuaIndex = DUAS_LIST.findIndex(d => d.id === selectedDua.id);
  const isSelectedBookmarked = isBookmarked(selectedDua.title);

  return (
    <div id="dua-screen" className="space-y-6 pb-20 max-w-4xl mx-auto">
      
      {/* ──────────────────────────────────────────
          ১. পরিচ্ছন্ন সার্চ বার (উপরে ও নিচে অন্য অপশন ছাড়া)
          ────────────────────────────────────────── */}
      {viewMode === 'list' && (
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="প্রয়োজনীয় দোয়া, অর্থ বা উচ্চারণ দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-11 pr-4 py-3 rounded-2xl text-sm border shadow-xs focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
            }`}
          />
        </div>
      )}

      {/* ──────────────────────────────────────────
          ২. দোয়ার তালিকা ভিউ (সূরার তালিকার মতো কার্ড লিস্ট গ্রিড)
          ────────────────────────────────────────── */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
            <span>মোট দোয়া: {toBengaliDigits(filteredDuas.length)}টি পাওয়া গেছে</span>
            <span>বিস্তারিত পড়তে দোয়ার উপর ট্যাপ করুন</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
            {filteredDuas.map((dua, index) => {
              const isSelected = selectedDua.id === dua.id;
              const duaNumber = dua.number || (index + 1);

              return (
                <div
                  key={dua.id}
                  id={`dua-item-${dua.id}`}
                  onClick={() => handleSelectDua(dua)}
                  className={`p-4 sm:p-5 rounded-3xl border transition-all cursor-pointer group hover:scale-[1.01] flex items-center justify-between gap-3 relative overflow-hidden ${
                    isSelected
                      ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
                      : darkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-xs'
                  } ${darkMode ? 'bg-slate-800' : 'bg-white'}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Dua Serial Number Badge (সূরার মতো ক্রমিক নম্বর) */}
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : darkMode 
                          ? 'bg-slate-900 text-emerald-400 border border-slate-700 group-hover:border-emerald-500' 
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200 group-hover:bg-emerald-100'
                    }`}>
                      {toBengaliDigits(duaNumber)}
                    </div>

                    {/* Dua Details */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-sm sm:text-base font-bold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                          {dua.title}
                        </h4>
                      </div>
                      <p className={`text-xs truncate mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {dua.translation}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-400 dark:text-slate-500 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 font-medium text-slate-600 dark:text-slate-300">
                          {dua.category}
                        </span>
                        <span>•</span>
                        <span>{dua.reference.split(':')[0]}</span>
                        {dua.repeatCount && (
                          <>
                            <span>•</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{toBengaliDigits(dua.repeatCount)} বার</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Arabic Title Snippet & Chevron */}
                  <div className="text-right shrink-0">
                    <p className="text-sm sm:text-base font-serif font-bold text-emerald-700 dark:text-emerald-400" dir="rtl">
                      {dua.titleArabic || dua.arabic.slice(0, 18) + '...'}
                    </p>
                    <div className="flex items-center justify-end text-xs text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mt-1">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredDuas.length === 0 && (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <Heart className="w-8 h-8 mx-auto text-slate-500 opacity-50" />
              <p className="text-sm font-medium">কোনো দোয়া পাওয়া যায়নি</p>
              <p className="text-xs">অন্য শব্দ দিয়ে অনুসন্ধান করুন</p>
            </div>
          )}
        </div>
      )}

      {/* ──────────────────────────────────────────
          ৩. নির্দিষ্ট দোয়ার পূর্ণাঙ্গ পাঠ ও আমল ভিউ (Detailed Reading View)
          ────────────────────────────────────────── */}
      {viewMode === 'reading' && (
        <div className="space-y-6">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                stopSpeech();
                setViewMode('list');
              }}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>দোয়াসমূহের তালিকায় ফিরুন</span>
            </button>

            {/* Prev / Next Dua controls */}
            <div className="flex items-center gap-1.5">
              <button
                disabled={currentDuaIndex <= 0}
                onClick={handlePrevDua}
                className={`p-2 rounded-xl border flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                }`}
                title="পূর্ববর্তী দোয়া"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">পূর্ববর্তী</span>
              </button>

              <span className="text-xs font-bold px-2.5 text-slate-400">
                {currentDuaIndex + 1} / {DUAS_LIST.length}
              </span>

              <button
                disabled={currentDuaIndex >= DUAS_LIST.length - 1}
                onClick={handleNextDua}
                className={`p-2 rounded-xl border flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                }`}
                title="পরবর্তী দোয়া"
              >
                <span className="hidden sm:inline">পরবর্তী</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Full Dua Card */}
          <div
            id={`dua-detail-card-${selectedDua.id}`}
            className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6 transition-all ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
            }`}
          >
            {/* Dua Header with Badges & Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  {selectedDua.number || currentDuaIndex + 1}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {selectedDua.category}
                </span>
              </div>

              {/* Action Buttons: Bookmark, Audio Pronunciation, Copy */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleSpeakArabic(selectedDua.arabic)}
                  className={`p-2 sm:px-3 sm:py-2 rounded-xl border flex items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isPlayingAudio
                      ? 'bg-amber-400 text-slate-900 border-amber-300 animate-pulse'
                      : darkMode ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                  title="আরবি অডিও উচ্চারণ শুনুন"
                >
                  {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span className="hidden sm:inline">{isPlayingAudio ? 'থামুন' : 'অডিও শুনুন'}</span>
                </button>

                <button
                  onClick={() => onAddBookmark({
                    type: 'dua',
                    title: selectedDua.title,
                    subtitle: selectedDua.translation,
                    data: selectedDua
                  })}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    isSelectedBookmarked
                      ? 'bg-amber-400 text-slate-900 border-amber-300 shadow-xs'
                      : darkMode ? 'border-slate-700 text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-400 hover:text-slate-600'
                  }`}
                  title="বুকমার্ক করুন"
                >
                  <Bookmark className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleCopy(selectedDua)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    darkMode ? 'border-slate-700 text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-400 hover:text-slate-600'
                  }`}
                  title="সম্পূর্ণ দোয়া কপি করুন"
                >
                  {copiedId === selectedDua.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Dua Title */}
            <div>
              <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                {selectedDua.title}
              </h2>
              {selectedDua.titleArabic && (
                <p className="text-sm font-serif font-bold text-emerald-600 dark:text-emerald-400 mt-1" dir="rtl">
                  {selectedDua.titleArabic}
                </p>
              )}
            </div>

            {/* Arabic Script */}
            <div className={`p-6 sm:p-8 rounded-3xl border text-right leading-loose ${
              darkMode ? 'bg-slate-900/90 border-slate-700' : 'bg-emerald-50/40 border-emerald-100'
            }`}>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-serif text-emerald-800 dark:text-emerald-300" dir="rtl">
                {selectedDua.arabic}
              </p>
            </div>

            {/* Transliteration (বাংলা উচ্চারণ) */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                বাংলা উচ্চারণ:
              </span>
              <div className={`p-4 rounded-2xl border text-sm font-medium leading-relaxed italic ${
                darkMode ? 'bg-slate-900/50 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}>
                {selectedDua.transliteration}
              </div>
            </div>

            {/* Translation (বাংলা অর্থ ও অনুবাদ) */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                বাংলা অনুবাদ:
              </span>
              <div className={`p-4 rounded-2xl border text-sm sm:text-base leading-relaxed ${
                darkMode ? 'bg-slate-900/50 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {selectedDua.translation}
              </div>
            </div>

            {/* Benefit & Virtues (ফযীলত ও মাহাত্ম্য) */}
            {selectedDua.benefit && (
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900 text-xs sm:text-sm text-amber-900 dark:text-amber-300 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>ফযীলত ও আমলের মাহাত্ম্য:</span>
                </div>
                <p className="leading-relaxed opacity-95">
                  {selectedDua.benefit}
                </p>
              </div>
            )}

            {/* Interactive Repeat Counter for Repeatable Duas */}
            {selectedDua.repeatCount && (
              <div className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                darkMode ? 'bg-slate-900/60 border-slate-700' : 'bg-emerald-50/70 border-emerald-200'
              }`}>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Repeat className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>আমল গণক (লক্ষ্য: {selectedDua.repeatCount} বার)</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {repeatTally} / {selectedDua.repeatCount}
                  </span>
                  <button
                    onClick={() => {
                      if (repeatTally + 1 >= (selectedDua.repeatCount || 1)) {
                        setRepeatTally(selectedDua.repeatCount || 1);
                      } else {
                        setRepeatTally(prev => prev + 1);
                      }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-xs"
                  >
                    + পাঠ করেছি
                  </button>
                  {repeatTally > 0 && (
                    <button
                      onClick={() => setRepeatTally(0)}
                      className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
                    >
                      রিসেট
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Footer Reference */}
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700">
              <span className="flex items-center gap-1.5 font-medium">
                <Info className="w-3.5 h-3.5 text-emerald-600" />
                সহীহ রেফারেন্স: {selectedDua.reference}
              </span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                হিসনুল মুসলিম সংকলন
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
