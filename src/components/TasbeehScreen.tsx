import React, { useState, useEffect } from 'react';
import { 
  RotateCcw, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ListOrdered, 
  HandMetal, 
  Search, 
  Check,
  ChevronRight,
  Share2,
  Vibrate
} from 'lucide-react';
import { COMPREHENSIVE_ZIKR_LIST } from '../data/tasbeehData';
import { ZikrItem } from '../types';
import { toBengaliDigits } from '../utils/prayerCalculator';

interface TasbeehScreenProps {
  darkMode: boolean;
}

export const TasbeehScreen: React.FC<TasbeehScreenProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<'list' | 'counter'>('list');
  const [selectedZikr, setSelectedZikr] = useState<ZikrItem>(() => {
    try {
      const savedId = localStorage.getItem('tasbeeh_selected_id');
      return COMPREHENSIVE_ZIKR_LIST.find(z => z.id === savedId) || COMPREHENSIVE_ZIKR_LIST[0];
    } catch {
      return COMPREHENSIVE_ZIKR_LIST[0];
    }
  });
  const [count, setCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('tasbeeh_count')) || 0;
    } catch {
      return 0;
    }
  });
  const [completedLoops, setCompletedLoops] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('tasbeeh_loops')) || 0;
    } catch {
      return 0;
    }
  });
  const [dailyTotal, setDailyTotal] = useState<number>(() => {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const saved = JSON.parse(localStorage.getItem('tasbeeh_daily') || '{}');
      return saved.date === todayKey ? Number(saved.total) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('tasbeeh_sound') !== 'false';
    } catch {
      return true;
    }
  });
  const [hapticEnabled, setHapticEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('tasbeeh_haptic') !== 'false';
    } catch {
      return true;
    }
  });
  const [customTarget, setCustomTarget] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('tasbeeh_selected_id', selectedZikr.id);
      localStorage.setItem('tasbeeh_count', String(count));
      localStorage.setItem('tasbeeh_loops', String(completedLoops));
      localStorage.setItem('tasbeeh_sound', String(soundEnabled));
      localStorage.setItem('tasbeeh_haptic', String(hapticEnabled));
      const todayKey = new Date().toISOString().slice(0, 10);
      localStorage.setItem('tasbeeh_daily', JSON.stringify({ date: todayKey, total: dailyTotal }));
    } catch {}
  }, [selectedZikr, count, completedLoops, soundEnabled, hapticEnabled, dailyTotal]);

  const currentTarget = customTarget !== null ? customTarget : selectedZikr.target;

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Audio fallback
    }
  };

  const handleIncrement = () => {
    playClickSound();
    setDailyTotal(prev => prev + 1);
    if (count + 1 >= currentTarget) {
      if (hapticEnabled && 'vibrate' in navigator) {
        navigator.vibrate([40, 40, 80]);
      }
      setCount(0);
      setCompletedLoops(prev => prev + 1);
    } else {
      if (hapticEnabled && 'vibrate' in navigator) {
        navigator.vibrate(20);
      }
      setCount(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setCount(0);
    setCompletedLoops(0);
  };

  const handleSelectFromList = (zikr: ZikrItem) => {
    setSelectedZikr(zikr);
    setCustomTarget(null);
    setCount(0);
    setCompletedLoops(0);
    setActiveTab('counter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const progressPercent = Math.min(100, Math.round((count / currentTarget) * 100));

  const filteredZikrList = COMPREHENSIVE_ZIKR_LIST.filter(z => 
    z.bengali.toLowerCase().includes(searchQuery.toLowerCase()) ||
    z.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (z.virtue && z.virtue.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div id="tasbeeh-screen" className="space-y-6 pb-20 max-w-3xl mx-auto">
      
      {/* ──────────────────────────────────────────
          ১. ট্যাব নেভিগেশন ও মুড সুইচ (List vs Counter)
          ────────────────────────────────────────── */}
      <div className={`p-2 rounded-3xl border shadow-xs flex items-center justify-between gap-2 transition-colors ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <button
          id="tab-tasbeeh-list"
          onClick={() => setActiveTab('list')}
          className={`flex-1 py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'list'
              ? 'bg-emerald-600 text-white shadow-sm'
              : darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ListOrdered className="w-4 h-4" />
          <span>তসবীহ ও যিকির তালিকা ({COMPREHENSIVE_ZIKR_LIST.length})</span>
        </button>

        <button
          id="tab-tasbeeh-counter"
          onClick={() => setActiveTab('counter')}
          className={`flex-1 py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'counter'
              ? 'bg-emerald-600 text-white shadow-sm'
              : darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <HandMetal className="w-4 h-4" />
          <span>ডিজিটাল তসবীহ ({selectedZikr.bengali.length > 15 ? selectedZikr.bengali.substring(0, 15) + '...' : selectedZikr.bengali})</span>
        </button>
      </div>

      {/* ──────────────────────────────────────────
          ২. ভিউ ১: পূর্ণাঙ্গ তসবীহ ও যিকির লিস্ট (Zikr List View)
          ────────────────────────────────────────── */}
      {activeTab === 'list' && (
        <div className="space-y-4">
          {/* Search box & Summary */}
          <div className={`p-4 sm:p-5 rounded-3xl border shadow-xs space-y-3 ${
            darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-base font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                দৈনন্দিন ও সুন্নাহসম্মত তসবীহসমূহ
              </h3>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                মোট {filteredZikrList.length}টি
              </span>
            </div>

            <div className="relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="তসবীহ নাম, অর্থ বা ফজিলত লিখে খুঁজুন (যেমন: সুবহানাল্লাহ, ক্ষমা, বিপদ, রিযিক)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-11 pr-4 py-2.5 rounded-2xl text-sm border focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
              />
            </div>
          </div>

          {/* List of all Tasbeehs */}
          <div className="space-y-3">
            {filteredZikrList.map((item, idx) => {
              const isCurrent = selectedZikr.id === item.id;
              return (
                <div
                  key={item.id}
                  id={`zikr-card-${item.id}`}
                  className={`p-5 sm:p-6 rounded-3xl border transition-all relative space-y-3 ${
                    isCurrent
                      ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                      : darkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-white border-slate-200 hover:border-emerald-300 shadow-xs'
                  } ${darkMode ? 'bg-slate-800' : 'bg-white'}`}
                >
                  {/* Top bar */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0 ${
                        isCurrent
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : darkMode ? 'bg-slate-900 text-emerald-400 border border-slate-700' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className={`text-base font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                          {item.bengali}
                        </h4>
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          সুন্নাহ লক্ষ্যমাত্রা: {item.target} বার
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(`${item.bengali}\n${item.arabic}\nঅর্থ: ${item.meaning}\nফজিলত: ${item.virtue || ''}`, item.id)}
                        className={`p-2 rounded-xl border text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer ${
                          darkMode ? 'border-slate-700' : 'border-slate-200'
                        }`}
                        title="কপি করুন"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                      </button>

                      <button
                        id={`btn-count-${item.id}`}
                        onClick={() => handleSelectFromList(item)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        <HandMetal className="w-3.5 h-3.5" />
                        <span>গণনা করুন</span>
                      </button>
                    </div>
                  </div>

                  {/* Arabic Text */}
                  <p className="text-2xl sm:text-3xl font-serif text-right text-emerald-700 dark:text-emerald-400 my-3 leading-loose" dir="rtl">
                    {item.arabic}
                  </p>

                  {/* Meaning */}
                  <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    <strong className="text-slate-900 dark:text-slate-200">বাংলা অর্থ: </strong> {item.meaning}
                  </p>

                  {/* Virtue */}
                  {item.virtue && (
                    <div className={`p-3.5 rounded-2xl text-xs border ${
                      darkMode ? 'bg-slate-900/80 border-slate-700 text-amber-300' : 'bg-amber-50/80 border-amber-200 text-amber-900'
                    }`}>
                      <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1 mb-1">
                        <Sparkles className="w-3.5 h-3.5" /> ফযীলত ও মাহাত্ম্য:
                      </span>
                      <p className="leading-relaxed">{item.virtue}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────
          ৩. ভিউ ২: ডিজিটাল তসবীহ কাউন্টার (Counter View)
          ────────────────────────────────────────── */}
      {activeTab === 'counter' && (
        <div className="space-y-5">
          {/* Quick horizontal selector bar */}
          <div className={`p-4 rounded-3xl border shadow-xs ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-xs font-bold text-slate-400">তসবীহ পরিবর্তন করুন</span>
              <button 
                onClick={() => setActiveTab('list')}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                পূর্ণাঙ্গ তালিকা দেখুন <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {COMPREHENSIVE_ZIKR_LIST.map((z) => {
                const isSelected = selectedZikr.id === z.id;
                return (
                  <button
                    key={z.id}
                    onClick={() => {
                      setSelectedZikr(z);
                      setCustomTarget(null);
                      setCount(0);
                    }}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : darkMode ? 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {z.bengali.length > 22 ? z.bengali.substring(0, 22) + '...' : z.bengali} ({z.target})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Tasbeeh Device Shell */}
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl text-center space-y-6 transition-colors ${
            darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`p-2 rounded-xl border text-xs flex items-center gap-1 transition-all cursor-pointer ${
                    soundEnabled
                      ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border-emerald-200 dark:border-emerald-800'
                      : 'text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                  title="শব্দ অন/অফ"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setHapticEnabled(!hapticEnabled)}
                  className={`p-2 rounded-xl border text-xs flex items-center gap-1 transition-all cursor-pointer ${
                    hapticEnabled
                      ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border-emerald-200 dark:border-emerald-800'
                      : 'text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                  title="ভাইব্রেশন অন/অফ"
                >
                  <Vibrate className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  চক্র: {toBengaliDigits(completedLoops)}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  আজ মোট: {toBengaliDigits(dailyTotal)}
                </span>
              </div>

              <button
                onClick={handleReset}
                className={`p-2 rounded-xl border text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all cursor-pointer ${
                  darkMode ? 'border-slate-700' : 'border-slate-200'
                }`}
                title="রিসেট করুন"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Zikr Content Display */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">
                {selectedZikr.bengali}
              </h3>
              <p className="text-2xl sm:text-3xl font-serif text-emerald-700 dark:text-emerald-400 py-1.5 leading-relaxed" dir="rtl">
                {selectedZikr.arabic}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {selectedZikr.meaning}
              </p>
            </div>

            {/* Target Selectors */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <span className="text-xs text-slate-400 font-semibold mr-1">টার্গেট:</span>
              {[33, 100, 1000].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setCustomTarget(t);
                    setCount(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    currentTarget === t
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : darkMode ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {t} বার
                </button>
              ))}
            </div>

            {/* Big Tap Dial */}
            <div className="py-3 flex flex-col items-center">
              <button
                id="btn-main-tasbeeh-tap"
                onClick={handleIncrement}
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-emerald-700 via-teal-600 to-emerald-600 text-white flex flex-col items-center justify-center shadow-2xl active:scale-95 transition-all select-none border-8 border-emerald-100 dark:border-emerald-950 cursor-pointer"
              >
                <span className="text-6xl sm:text-7xl font-black tracking-tight">{count}</span>
                <span className="text-xs text-emerald-200 uppercase font-semibold mt-1">
                  টার্গেট: {currentTarget}
                </span>
              </button>

              <div className="w-full max-w-xs mt-5 space-y-1.5">
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-200"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                  <span>০</span>
                  <span>{progressPercent}% সম্পন্ন</span>
                  <span>{currentTarget}</span>
                </div>
              </div>
            </div>

            {/* Virtue Details */}
            {selectedZikr.virtue && (
              <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-300 text-left">
                <span className="font-bold flex items-center gap-1 mb-1 text-amber-700 dark:text-amber-400">
                  <Sparkles className="w-3.5 h-3.5" /> ফযীলত ও মাহাত্ম্য:
                </span>
                <p className="leading-relaxed">{selectedZikr.virtue}</p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
