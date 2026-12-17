import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Globe, ChevronRight, AlertTriangle, Moon } from 'lucide-react';
import { getPrayerTimes, AsrMethod } from '../utils/prayerCalculator';
import { getLocationById } from '../data/locationData';
import { LocationSelectorModal } from './LocationSelectorModal';

interface PrayerScreenProps {
  darkMode: boolean;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  asrMethod?: AsrMethod;
}

export const PrayerScreen: React.FC<PrayerScreenProps> = ({
  darkMode,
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
  const locationInfo = getLocationById(selectedCity);

  return (
    <div id="prayer-screen" className="space-y-6 pb-16 max-w-3xl mx-auto">
      {/* City & Country Switcher Bar */}
      <div className={`p-4 sm:p-5 rounded-3xl border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
              নির্বাচিত অবস্থান: {locationInfo.nameBengali}
            </h3>
            <p className="text-xs text-slate-400">
              {locationInfo.divisionBengali} • {asrMethod === 'hanafi' ? 'হানাফী মাজহাব' : 'শাফেয়ী/সাধারণ'}
            </p>
          </div>
        </div>

        <button
          id="btn-prayer-change-location"
          onClick={() => setLocationModalOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
        >
          <Globe className="w-4 h-4" />
          <span>দেশ / বিভাগ / জেলা পরিবর্তন</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Next Prayer Highlight Hero */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg relative overflow-hidden ${
        darkMode ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 border-emerald-900' : 'bg-gradient-to-br from-emerald-800 to-teal-900 text-white border-emerald-700'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20 uppercase tracking-wider text-emerald-100">
              পরবর্তী ওয়াক্ত
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-amber-300 mt-2">
              {prayerData.nextPrayer.name}
            </h2>
            <p className="text-sm text-emerald-100 mt-1">
              ওয়াক্ত শুরু: <span className="font-bold text-white text-base">{prayerData.nextPrayer.formatted}</span>
            </p>
          </div>

          <div className={`p-4 rounded-2xl border text-center ${
            darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/10 border-white/20'
          }`}>
            <p className="text-xs text-amber-200">সময় বাকি আছে</p>
            <p className="text-2xl font-black text-white mt-0.5">{prayerData.countdown}</p>
          </div>
        </div>
      </div>

      {/* Full Times List */}
      <div className="space-y-3">
        {prayerData.times.map((time, idx) => {
          const isNext = time.key === prayerData.nextPrayer.key;
          return (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-2xl border flex items-center justify-between transition-all ${
                isNext
                  ? 'bg-emerald-600 text-white font-bold border-emerald-500 shadow-md scale-[1.01]'
                  : darkMode ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  isNext 
                    ? 'bg-white/20 text-white' 
                    : darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'
                }`}>
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold">{time.name}</h4>
                  {time.key === 'sunrise' && <p className="text-[10px] opacity-75">সূর্যোদয়ের সময় নামাজ পড়া নিষেধ</p>}
                </div>
              </div>

              <div className="text-right">
                <p className="text-lg font-black">{time.formatted}</p>
                {isNext && <span className="text-[10px] bg-amber-400 text-slate-900 font-bold px-2 py-0.5 rounded-full">আসন্ন</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sehri, Iftar & Nafl (Tahajjud / Ishraq) */}
      <div className={`p-5 rounded-3xl border shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-3 text-center ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/60 border-slate-700' : 'bg-emerald-50 border-emerald-100'}`}>
          <p className="text-xs text-slate-400 font-medium">আজকের সেহরির শেষ সময়</p>
          <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{prayerData.sehriTime}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/60 border-slate-700' : 'bg-amber-50 border-amber-100'}`}>
          <p className="text-xs text-slate-400 font-medium">আজকের ইফতারের সময়</p>
          <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">{prayerData.iftarTime}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className="text-xs text-slate-400 font-medium flex items-center justify-center gap-1">
            <Moon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>তাহাজ্জুদ (শেষ তৃতীয়াংশ)</span>
          </p>
          <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 mt-1">{prayerData.naflTimes.tahajjud}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <p className="text-xs text-slate-400 font-medium">ইশরাক ও চাশত (দুহা)</p>
          <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 mt-1">{prayerData.naflTimes.ishraq}</p>
        </div>
      </div>

      {/* Prohibited Prayer Times */}
      <div className={`p-5 rounded-3xl border shadow-xs space-y-3 ${
        darkMode ? 'bg-rose-950/30 border-rose-900/60' : 'bg-rose-50/70 border-rose-200'
      }`}>
        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>নামাজের নিষিদ্ধ ৩টি সময় (মাকরূহ ওয়াক্ত)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {prayerData.prohibitedTimes.map((item, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl border text-center ${
                darkMode ? 'bg-slate-900/80 border-rose-900/50 text-slate-200' : 'bg-white border-rose-200/80 text-slate-800'
              }`}
            >
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{item.label}</p>
              <p className="text-xs sm:text-sm font-bold mt-1">{item.range}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Location Modal */}
      <LocationSelectorModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        selectedCity={selectedCity}
        onSelectCity={onSelectCity}
        darkMode={darkMode}
      />
    </div>
  );
};
