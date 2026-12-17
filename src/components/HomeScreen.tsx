import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon,
  Clock, 
  Sparkles, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Compass, 
  Navigation, 
  Calendar, 
  ArrowRight,
  MapPin,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ScreenType, BookmarkItem } from '../types';
import { COMPREHENSIVE_ZIKR_LIST } from '../data/tasbeehData';
import { getPrayerTimes, getHijriDate, AsrMethod } from '../utils/prayerCalculator';
import { getLocationById } from '../data/locationData';
import { LocationSelectorModal } from './LocationSelectorModal';

interface HomeScreenProps {
  darkMode: boolean;
  onNavigate: (screen: ScreenType) => void;
  selectedCity: string;
  onSelectCity?: (city: string) => void;
  onAddBookmark: (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
  isBookmarked: (title: string) => boolean;
  asrMethod?: AsrMethod;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  darkMode,
  onNavigate,
  selectedCity,
  onSelectCity,
  asrMethod = 'hanafi'
}) => {
  const [locationModalOpen, setLocationModalOpen] = useState<boolean>(false);
  const [, setTick] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => setTick(t => t + 1), 30000);
    return () => clearInterval(timer);
  }, []);

  const prayerData = getPrayerTimes(selectedCity, asrMethod);
  const hijriDate = getHijriDate();
  const locationInfo = getLocationById(selectedCity);
  
  // Gregorian & Bengali Date Formatter
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const englishDate = today.toLocaleDateString('bn-BD', options);
  
  const [quickZikrIndex, setQuickZikrIndex] = useState<number>(0);
  const [quickCount, setQuickCount] = useState<number>(0);
  const [showPrayerSchedule, setShowPrayerSchedule] = useState<boolean>(false);
  const currentZikr = COMPREHENSIVE_ZIKR_LIST[quickZikrIndex];

  const handleQuickIncrement = () => {
    if (quickCount + 1 >= currentZikr.target) {
      setQuickCount(0);
      setQuickZikrIndex((prev) => (prev + 1) % COMPREHENSIVE_ZIKR_LIST.length);
    } else {
      setQuickCount(prev => prev + 1);
    }
  };

  return (
    <div id="home-screen" className="space-y-6 pb-20 md:pb-8 max-w-4xl mx-auto">
      
      {/* ──────────────────────────────────────────
          ১. দ্রুত প্রবেশ (Horizontal Scrollable Quick Actions Bar) - শীর্ষে অবস্থান
          ────────────────────────────────────────── */}
      <section id="section-quick-access">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h3 className={`text-sm sm:text-base font-bold flex items-center gap-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>দ্রুত প্রবেশ</span>
          </h3>
          <span className="text-[11px] font-medium text-slate-400">ডানে-বামে স্ক্রল করুন →</span>
        </div>

        {/* Horizontal scroll container */}
        <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
          <button
            id="quick-nav-quran"
            onClick={() => onNavigate('quran')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>আল-কুরআন</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>তেলাওয়াত ও অর্থ</p>
            </div>
          </button>

          <button
            id="quick-nav-dua"
            onClick={() => onNavigate('dua')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>দৈনন্দিন দোয়া</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>হিসনুল মুসলিম</p>
            </div>
          </button>

          <button
            id="quick-nav-hadith"
            onClick={() => onNavigate('hadith')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>সহীহ হাদিস</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>নবীজীর বাণী</p>
            </div>
          </button>

          <button
            id="quick-nav-tasbeeh"
            onClick={() => onNavigate('tasbeeh')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>ডিজিটাল তসবীহ</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>যিকির ও আমল</p>
            </div>
          </button>

          <button
            id="quick-nav-prayer"
            onClick={() => onNavigate('prayer')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>নামাজের সময়</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>ওয়াক্ত ও সূচি</p>
            </div>
          </button>

          <button
            id="quick-nav-qibla"
            onClick={() => onNavigate('qibla')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
              <Navigation className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>কিবলা কম্পাস</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>দিক নির্দেশক</p>
            </div>
          </button>

          <button
            id="quick-nav-ramadan"
            onClick={() => onNavigate('ramadan')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>রমজান ও রোজা</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>সেহরি ও ইফতার</p>
            </div>
          </button>

          <button
            id="quick-nav-names"
            onClick={() => onNavigate('names')}
            className={`px-4 py-3 rounded-2xl border flex items-center gap-3 shrink-0 transition-all cursor-pointer group hover:scale-[1.02] shadow-2xs ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:bg-slate-750' : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-left whitespace-nowrap pr-1">
              <h4 className={`text-xs sm:text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>আল্লাহর ৯৯ নাম</h4>
              <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>আসমাউল হুসনা</p>
            </div>
          </button>
        </div>
      </section>

      {/* ──────────────────────────────────────────
          ২. আজকের তারিখ (Today's Date Banner)
          ────────────────────────────────────────── */}
      <section id="section-today-date" className={`p-4 sm:p-5 rounded-3xl border shadow-xs transition-colors ${
        darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
              darkMode ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
            }`}>
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold">আজকের ইসলামিক ও খ্রিষ্টীয় তারিখ</p>
              <h2 className="text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {hijriDate}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {englishDate}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={() => setLocationModalOpen(true)}
              className={`text-xs px-3.5 py-2 rounded-xl font-semibold border flex items-center gap-2 cursor-pointer transition-all hover:scale-[1.02] shadow-2xs ${
                darkMode ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-500' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-500'
              }`}
              title="অবস্থান পরিবর্তন করতে ক্লিক করুন"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{locationInfo.nameBengali} ({locationInfo.divisionBengali})</span>
              <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 rounded-md font-bold">
                পরিবর্তন
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────
          ৩. পরবর্তী নামাজ + সময়সূচী টগল
          ────────────────────────────────────────── */}
      <section id="section-next-prayer-countdown">
        <div className={`p-5 sm:p-6 rounded-3xl border shadow-md relative overflow-hidden transition-all ${
          darkMode 
            ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 border-emerald-900/60' 
            : 'bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 text-white border-emerald-700'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/60 text-emerald-100 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>পরবর্তী ওয়াক্ত ({locationInfo.nameBengali})</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                {prayerData.nextPrayer.name}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
                ওয়াক্তের সময়: <span className="font-bold text-white text-sm sm:text-base">{prayerData.nextPrayer.formatted}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Live Countdown Chip */}
              <div className={`px-4 py-2.5 rounded-2xl border text-center sm:text-right ${
                darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/10 border-white/20'
              }`}>
                <p className="text-[11px] text-amber-200 font-medium">ওয়াক্ত হতে বাকি</p>
                <p className="text-lg sm:text-xl font-black text-white mt-0.5">
                  {prayerData.countdown}
                </p>
              </div>

              {/* Click to Toggle Big Prayer Schedule */}
              <button
                id="btn-toggle-prayer-schedule"
                onClick={() => setShowPrayerSchedule(!showPrayerSchedule)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-1.5 font-bold text-xs shadow-xs ${
                  showPrayerSchedule
                    ? 'bg-amber-400 text-slate-900 border-amber-300 hover:bg-amber-300'
                    : 'bg-white/20 hover:bg-white/30 text-white border-white/30'
                }`}
                title="আজকের সকল ওয়াক্তের সময়সূচী দেখুন"
              >
                <Clock className="w-4 h-4" />
                <span className="hidden sm:inline">{showPrayerSchedule ? 'সংক্ষিপ্ত করুন' : 'সকল ওয়াক্ত'}</span>
                {showPrayerSchedule ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Expandable Prayer Table Component */}
          {showPrayerSchedule && (
            <div className="mt-5 pt-5 border-t border-white/20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
              {prayerData.times.map((p) => {
                const isCurrentNext = p.key === prayerData.nextPrayer.key;
                return (
                  <div
                    key={p.key}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      isCurrentNext
                        ? 'bg-amber-400 text-slate-900 font-bold border-amber-300 shadow-md scale-[1.03]'
                        : 'bg-white/10 border-white/15 text-white'
                    }`}
                  >
                    <p className={`text-xs ${isCurrentNext ? 'text-slate-800' : 'text-emerald-200'}`}>{p.name}</p>
                    <p className="text-sm sm:text-base font-black mt-0.5">{p.formatted}</p>
                    {isCurrentNext && (
                      <span className="inline-block mt-1 text-[9px] bg-slate-900 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
                        আসন্ন
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ──────────────────────────────────────────
          ৪. আজকের আয়াত (Ayah of the Day)
          ────────────────────────────────────────── */}
      <section id="section-daily-ayah" className={`p-5 sm:p-6 rounded-3xl border shadow-xs transition-colors ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>আজকের নির্বাচিত আয়াত</span>
          </span>
          <button 
            onClick={() => onNavigate('quran')}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            সম্পূর্ণ কুরআন <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-2xl sm:text-3xl font-serif text-right text-emerald-700 dark:text-emerald-400 leading-loose" dir="rtl">
            فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ
          </p>
          <div className="space-y-1">
            <p className={`text-xs sm:text-sm font-medium leading-relaxed ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              "অতএব তোমরা আমাকে স্মরণ কর, আমিও তোমাদেরকে স্মরণ করব। আর তোমরা আমার প্রতি কৃতজ্ঞ হও এবং অকৃতজ্ঞ হয়ো না।"
            </p>
            <p className="text-xs text-slate-400 font-semibold">
              — সূরা আল-বাক্বারাহ (২:১৫২)
            </p>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────
          ৫. আজকের হাদিস (Hadith of the Day)
          ────────────────────────────────────────── */}
      <section id="section-daily-hadith" className={`p-5 sm:p-6 rounded-3xl border shadow-xs transition-colors ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
            <BookMarked className="w-3.5 h-3.5" />
            <span>আজকের হাদিস</span>
          </span>
          <button 
            onClick={() => onNavigate('hadith')}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            সকল হাদিস <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
            রাসূলুল্লাহ (সাঃ) বলেছেন: <strong className="text-emerald-700 dark:text-emerald-300">"যে ব্যক্তি সৎকাজের পথ দেখায়, সে ঐ কাজ সম্পাদনকারীর সমান সওয়াব লাভ করবে।"</strong>
          </p>
          <p className="text-xs text-slate-400 font-semibold">
            — সহীহ মুসলিম: ৪৬৬৫
          </p>
        </div>
      </section>

      {/* ──────────────────────────────────────────
          ৬. আজকের আমল ও দ্রুত যিকির কাউন্টার (Interactive Mini Tasbeeh)
          ────────────────────────────────────────── */}
      <section id="section-daily-amal" className={`p-5 sm:p-6 rounded-3xl border shadow-xs transition-colors ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>আজকের আমল ও দ্রুত যিকির</span>
          </span>
          <button 
            onClick={() => onNavigate('tasbeeh')}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            পূর্ণাঙ্গ তসবীহ <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
              {currentZikr.bengali}
            </h4>
            <p className="text-xl sm:text-2xl font-serif text-emerald-600 dark:text-emerald-400" dir="rtl">
              {currentZikr.arabic}
            </p>
            <p className="text-xs text-slate-400 max-w-sm">
              {currentZikr.meaning}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleQuickIncrement}
              className="w-20 h-20 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-2xl flex flex-col items-center justify-center shadow-lg active:scale-95 transition-all select-none border-4 border-emerald-200 dark:border-emerald-800 cursor-pointer"
            >
              <span>{quickCount}</span>
              <span className="text-[10px] font-normal opacity-80">/{currentZikr.target}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Location Modal */}
      <LocationSelectorModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        selectedCity={selectedCity}
        onSelectCity={(c) => {
          if (onSelectCity) onSelectCity(c);
        }}
        darkMode={darkMode}
      />

    </div>
  );
};
