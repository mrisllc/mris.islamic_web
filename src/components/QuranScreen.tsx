import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import {
  BookOpen,
  Volume2,
  Pause,
  Bookmark,
  Share2,
  Check,
  Search,
  ListFilter,
  ArrowLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
  WifiOff,
  Play,
  Square
} from 'lucide-react';
import { ALL_114_SURAHS, SurahMeta } from '../data/surahList114';
import { BookmarkItem, Ayah } from '../types';
import { fetchSurahAyahs, getOfflineSurahAyahs, normalizeDigits } from '../utils/quranApi';
import { toBengaliDigits } from '../utils/prayerCalculator';

interface QuranScreenProps {
  darkMode: boolean;
  onAddBookmark: (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
  isBookmarked: (title: string) => boolean;
  initialSurahNumber?: number | null;
  onClearInitialSurah?: () => void;
}

export const QuranScreen: React.FC<QuranScreenProps> = ({
  darkMode,
  onAddBookmark,
  isBookmarked,
  initialSurahNumber,
  onClearInitialSurah
}) => {
  const [lastReadNumber, setLastReadNumber] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('quran_last_read_surah'));
      return saved >= 1 && saved <= 114 ? saved : 1;
    } catch {
      return 1;
    }
  });

  const [viewMode, setViewMode] = useState<'list' | 'reading'>('list');
  const [selectedSurahMeta, setSelectedSurahMeta] = useState<SurahMeta>(
    () => ALL_114_SURAHS.find((s) => s.number === lastReadNumber) || ALL_114_SURAHS[0]
  );
  const [filterType, setFilterType] = useState<'all' | 'মাক্কী' | 'মাদানী'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('quran_font_scale'));
      return saved >= 0 && saved <= 2 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [ayahs, setAyahs] = useState<Ayah[]>(() => getOfflineSurahAyahs(lastReadNumber) || []);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current = null;
    }
    setPlayingAudioId(null);
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  useEffect(() => {
    try {
      localStorage.setItem('quran_font_scale', String(fontScale));
    } catch {}
  }, [fontScale]);

  const loadSurahContent = useCallback(async (surahNumber: number) => {
    const offline = getOfflineSurahAyahs(surahNumber);
    if (offline) {
      setAyahs(offline);
      setLoadError(null);
      setIsLoading(false);
      return;
    }

    setAyahs([]);
    setIsLoading(true);
    setLoadError(null);
    try {
      const loaded = await fetchSurahAyahs(surahNumber);
      setAyahs(loaded);
    } catch {
      setLoadError('ইন্টারনেট সংযোগ না থাকায় এই সূরার আয়াত লোড করা যায়নি। সংযোগ চালু করে পুনরায় চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSelectSurah = useCallback((surahMeta: SurahMeta) => {
    stopAudio();
    setSelectedSurahMeta(surahMeta);
    setLastReadNumber(surahMeta.number);
    try {
      localStorage.setItem('quran_last_read_surah', String(surahMeta.number));
    } catch {}
    setViewMode('reading');
    loadSurahContent(surahMeta.number);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [loadSurahContent, stopAudio]);

  // Handle deep-link from GlobalSearch or Bookmarks
  useEffect(() => {
    if (initialSurahNumber) {
      const target = ALL_114_SURAHS.find((s) => s.number === initialSurahNumber);
      if (target) {
        handleSelectSurah(target);
      }
      if (onClearInitialSurah) onClearInitialSurah();
    }
  }, [initialSurahNumber, handleSelectSurah, onClearInitialSurah]);

  const filteredSurahs = useMemo(() => {
    const rawQ = searchQuery.trim();
    const q = rawQ.toLowerCase();
    const qNum = normalizeDigits(rawQ);

    return ALL_114_SURAHS.filter((s) => {
      const matchesSearch =
        !rawQ ||
        s.nameBengali.toLowerCase().includes(q) ||
        s.englishName.toLowerCase().includes(q) ||
        s.meaningBengali.toLowerCase().includes(q) ||
        s.nameArabic.includes(rawQ) ||
        s.number.toString().includes(qNum);

      const matchesType = filterType === 'all' || s.revelationType === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, filterType]);

  const handlePlayAudio = (ayahList: Ayah[], index: number) => {
    const target = ayahList[index];
    if (!target) return;

    if (playingAudioId === target.id) {
      stopAudio();
      return;
    }

    stopAudio();
    const audio = new Audio(target.audioUrl);
    audioRef.current = audio;
    setPlayingAudioId(target.id);
    audio.play().catch(() => setPlayingAudioId(null));
    audio.onended = () => {
      if (index + 1 < ayahList.length) {
        handlePlayAudio(ayahList, index + 1);
      } else {
        setPlayingAudioId(null);
      }
    };
  };

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const arabicSizeClass = fontScale === 0 ? 'text-xl sm:text-2xl' : fontScale === 2 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl';
  const translationSizeClass = fontScale === 0 ? 'text-xs sm:text-sm' : fontScale === 2 ? 'text-base sm:text-lg' : 'text-sm sm:text-base';
  const lastReadMeta = ALL_114_SURAHS.find((s) => s.number === lastReadNumber) || ALL_114_SURAHS[0];

  return (
    <div id="quran-screen" className="space-y-6 pb-20">
      {/* ১. মোড সিলেকশন বার ও সার্চ */}
      <div className={`p-4 sm:p-5 rounded-3xl border shadow-xs transition-colors space-y-4 ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="tab-surah-list"
              onClick={() => {
                stopAudio();
                setViewMode('list');
              }}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : darkMode ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <ListFilter className="w-4 h-4" />
              <span>১১৪ সূরার তালিকা</span>
            </button>

            <button
              id="tab-surah-reading"
              onClick={() => {
                setViewMode('reading');
                if (ayahs.length === 0) {
                  loadSurahContent(selectedSurahMeta.number);
                }
              }}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                viewMode === 'reading'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : darkMode ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="truncate max-w-[190px] sm:max-w-xs">
                তিলাওয়াত ({selectedSurahMeta.nameBengali})
              </span>
            </button>
          </div>

          {viewMode === 'list' ? (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar self-start sm:self-center max-w-full">
              {(['all', 'মাক্কী', 'মাদানী'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap transition-all cursor-pointer ${
                    filterType === type
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                      : darkMode ? 'bg-slate-900 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {type === 'all' ? 'সকল সূরা (১১৪)' : `${type} সূরা`}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 self-start sm:self-center">
              <span className="text-xs text-slate-400 mr-1">ফন্ট:</span>
              {(['ছোট', 'মাঝারি', 'বড়'] as const).map((label, idx) => (
                <button
                  key={label}
                  onClick={() => setFontScale(idx)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                    fontScale === idx
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : darkMode ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {viewMode === 'list' && (
          <>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="সূরার নাম, অর্থ বা নম্বর দিয়ে খুঁজুন (যেমন: ফাতিহা, ইয়াসীন, ১১২)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-11 pr-4 py-2.5 rounded-2xl text-sm border focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
              />
            </div>

            {/* Continue Last Read Banner */}
            <button
              onClick={() => handleSelectSurah(lastReadMeta)}
              className={`w-full p-3 rounded-2xl border flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                darkMode ? 'bg-emerald-950/40 border-emerald-800/70 hover:bg-emerald-950/70' : 'bg-emerald-50/80 border-emerald-200 hover:bg-emerald-100/70'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">সর্বশেষ পঠিত সূরা</p>
                  <p className="text-xs sm:text-sm font-bold truncate text-slate-800 dark:text-slate-100">
                    {toBengaliDigits(lastReadMeta.number)}. {lastReadMeta.nameBengali} ({lastReadMeta.meaningBengali})
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0 flex items-center gap-1">
                <span>পড়ুন</span>
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
          </>
        )}
      </div>

      {/* ২. ১১৪টি সূরার পূর্ণাঙ্গ লিস্ট ভিউ */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
            <span>মোট সূরা: {toBengaliDigits(filteredSurahs.length)}টি পাওয়া গেছে</span>
            <span>পড়তে যে কোনো সূরায় ট্যাপ করুন</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSurahs.map((surah) => {
              const isSelected = selectedSurahMeta.number === surah.number;
              const isCachedOffline = Boolean(getOfflineSurahAyahs(surah.number));

              return (
                <div
                  key={surah.number}
                  id={`surah-item-${surah.number}`}
                  onClick={() => handleSelectSurah(surah)}
                  className={`p-4 rounded-3xl border transition-all cursor-pointer group hover:scale-[1.01] flex items-center justify-between gap-3 relative overflow-hidden ${
                    isSelected
                      ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
                      : darkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-xs'
                  } ${darkMode ? 'bg-slate-800' : 'bg-white'}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : darkMode ? 'bg-slate-900 text-emerald-400 border border-slate-700 group-hover:border-emerald-500' : 'bg-emerald-50 text-emerald-800 border border-emerald-200 group-hover:bg-emerald-100'
                    }`}>
                      {toBengaliDigits(surah.number)}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className={`text-sm font-bold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                          {surah.nameBengali}
                        </h4>
                        {isCachedOffline && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                            অফলাইন
                          </span>
                        )}
                      </div>
                      <p className={`text-xs truncate ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {surah.meaningBengali}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        <span>{surah.revelationType}</span>
                        <span>•</span>
                        <span>{toBengaliDigits(surah.ayahCount)} আয়াত</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-base font-serif font-bold text-emerald-700 dark:text-emerald-400" dir="rtl">
                      {surah.nameArabic}
                    </p>
                    <div className="flex items-center justify-end text-xs text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mt-0.5">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ৩. নির্দিষ্ট সূরার রিডিং ও তিলাওয়াত ভিউ */}
      {viewMode === 'reading' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => {
                stopAudio();
                setViewMode('list');
              }}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>১১৪ সূরার তালিকা</span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                disabled={selectedSurahMeta.number <= 1}
                onClick={() => {
                  const prev = ALL_114_SURAHS.find((s) => s.number === selectedSurahMeta.number - 1);
                  if (prev) handleSelectSurah(prev);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                ← পূর্ববর্তী
              </button>
              <button
                disabled={selectedSurahMeta.number >= 114}
                onClick={() => {
                  const next = ALL_114_SURAHS.find((s) => s.number === selectedSurahMeta.number + 1);
                  if (next) handleSelectSurah(next);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                পরবর্তী →
              </button>
            </div>
          </div>

          {/* Selected Surah Header Banner */}
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-md text-center relative overflow-hidden ${
            darkMode ? 'bg-emerald-950 border-emerald-900 text-white' : 'bg-gradient-to-r from-emerald-800 to-teal-800 text-white border-emerald-700'
          }`}>
            <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-white/20 uppercase tracking-widest text-emerald-100">
              সূরা নং {toBengaliDigits(selectedSurahMeta.number)} • {selectedSurahMeta.revelationType} • {toBengaliDigits(selectedSurahMeta.ayahCount)} টি আয়াত
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-300 mt-3 mb-1">
              {selectedSurahMeta.nameArabic}
            </h2>
            <h3 className="text-xl sm:text-2xl font-bold">{selectedSurahMeta.nameBengali}</h3>
            <p className="text-sm text-emerald-100/90 mt-1">অর্থ: {selectedSurahMeta.meaningBengali}</p>

            {ayahs.length > 0 && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => (playingAudioId ? stopAudio() : handlePlayAudio(ayahs, 0))}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
                    playingAudioId
                      ? 'bg-amber-400 text-slate-900 hover:bg-amber-300'
                      : 'bg-white/20 hover:bg-white/30 text-white border border-white/30'
                  }`}
                >
                  {playingAudioId ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{playingAudioId ? 'তিলাওয়াত থামান' : 'সম্পূর্ণ সূরা শুনুন'}</span>
                </button>
              </div>
            )}

            {selectedSurahMeta.number !== 1 && selectedSurahMeta.number !== 9 && (
              <p className="text-xl font-serif text-amber-200 pt-5 mt-5 border-t border-white/10" dir="rtl">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
            )}
          </div>

          {isLoading ? (
            <div className={`p-10 rounded-3xl border text-center space-y-3 ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
            }`}>
              <Loader2 className="w-8 h-8 mx-auto text-emerald-600 dark:text-emerald-400 animate-spin" />
              <p className="text-sm font-semibold">সূরা {selectedSurahMeta.nameBengali} লোড হচ্ছে...</p>
            </div>
          ) : loadError ? (
            <div className={`p-8 rounded-3xl border text-center space-y-4 ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
            }`}>
              <WifiOff className="w-10 h-10 mx-auto text-amber-500" />
              <p className="text-sm text-slate-500 dark:text-slate-300 max-w-md mx-auto">{loadError}</p>
              <button
                onClick={() => loadSurahContent(selectedSurahMeta.number)}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>পুনরায় চেষ্টা করুন</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {ayahs.map((ayah, idx) => {
                const bookmarkTitle = `${selectedSurahMeta.nameBengali}: আয়াত ${toBengaliDigits(ayah.ayahNumber)}`;
                const bookmarked = isBookmarked(bookmarkTitle);
                const isPlayingThis = playingAudioId === ayah.id;

                return (
                  <div
                    key={ayah.id}
                    id={`ayah-card-${ayah.id}`}
                    className={`p-5 sm:p-6 rounded-3xl border shadow-xs transition-all space-y-4 ${
                      isPlayingThis
                        ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                        : darkMode ? 'border-slate-700' : 'border-slate-200'
                    } ${darkMode ? 'bg-slate-800' : 'bg-white'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                        {toBengaliDigits(ayah.ayahNumber)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handlePlayAudio(ayahs, idx)}
                          className={`inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all cursor-pointer ${
                            isPlayingThis
                              ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse'
                              : darkMode ? 'bg-slate-700 text-emerald-400 border-slate-600 hover:bg-slate-600' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                          }`}
                        >
                          {isPlayingThis ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          <span>{isPlayingThis ? 'চলছে' : 'শুনুন'}</span>
                        </button>

                        <button
                          onClick={() => onAddBookmark({
                            type: 'quran',
                            title: bookmarkTitle,
                            subtitle: ayah.translation,
                            data: ayah
                          })}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${
                            bookmarked
                              ? 'bg-amber-400 text-slate-900 border-amber-300'
                              : darkMode ? 'border-slate-700 text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-400 hover:text-slate-600'
                          }`}
                          title="বুকমার্ক করুন"
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleCopy(`${ayah.arabic}\n${ayah.transliteration ? ayah.transliteration + '\n' : ''}${ayah.translation} (${selectedSurahMeta.nameBengali}: ${ayah.ayahNumber})`, ayah.id)}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${
                            darkMode ? 'border-slate-700 text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-400 hover:text-slate-600'
                          }`}
                          title="কপি করুন"
                        >
                          {copiedId === ayah.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <p className={`${arabicSizeClass} font-serif text-right leading-loose text-slate-900 dark:text-slate-100`} dir="rtl">
                      {ayah.arabic}
                    </p>

                    {ayah.transliteration && (
                      <p className="text-xs sm:text-sm font-medium italic text-emerald-800 dark:text-emerald-300">
                        {ayah.transliteration}
                      </p>
                    )}

                    <p className={`${translationSizeClass} leading-relaxed pt-2 border-t text-slate-700 dark:text-slate-300 border-slate-100 dark:border-slate-700`}>
                      {ayah.translation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
