import React, { useState } from 'react';
import { CheckCircle2, Circle, Moon, Sun, MapPin } from 'lucide-react';
import { RAMADAN_SCHEDULE, RAMADAN_DUAS } from '../data/ramadanData';
import { getLocationById } from '../data/locationData';
import { shiftTimeStringBn, toBengaliDigits } from '../utils/prayerCalculator';

interface RamadanScreenProps {
  darkMode: boolean;
  selectedCity?: string;
}

export const RamadanScreen: React.FC<RamadanScreenProps> = ({ darkMode, selectedCity = 'dhaka' }) => {
  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('ramadan_completed_days') || '[]');
    } catch {
      return [];
    }
  });

  const location = getLocationById(selectedCity);
  const offsetMinutes = location.countryCode === 'BD' || location.countryCode === 'IN' ? location.fajrOffset : 0;

  const toggleDay = (day: number) => {
    const updated = completedDays.includes(day)
      ? completedDays.filter(d => d !== day)
      : [...completedDays, day];
    setCompletedDays(updated);
    try {
      localStorage.setItem('ramadan_completed_days', JSON.stringify(updated));
    } catch {}
  };

  const completedCount = completedDays.length;

  return (
    <div id="ramadan-screen" className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Ramadan Progress Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg relative overflow-hidden ${
        darkMode ? 'bg-gradient-to-br from-purple-950 to-slate-900 border-purple-900' : 'bg-gradient-to-br from-purple-800 to-indigo-900 text-white border-purple-700'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20 uppercase tracking-wider text-purple-100 inline-flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              <span>মাহে রমজানুল মুবারক • {location.nameBengali}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-amber-300 mt-2">
              ৩০ দিনের রোজা ও সেহরি-ইফতার ট্র্যাকার
            </h2>
            <p className="text-xs sm:text-sm text-purple-100/90 mt-1">
              সম্পন্ন করেছেন: <strong className="text-white text-base">{toBengaliDigits(completedCount)} / ৩০</strong> টি রোজা
            </p>
          </div>

          {/* Mini Circular Progress */}
          <div className="text-center sm:text-right">
            <span className="text-3xl font-black text-amber-300">{toBengaliDigits(Math.round((completedCount / 30) * 100))}%</span>
            <p className="text-xs text-purple-200">অগ্রগতি</p>
          </div>
        </div>
      </div>

      {/* Ramadan Duas Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Sehri Niyyah */}
        <div className={`p-5 rounded-3xl border shadow-xs space-y-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <Moon className="w-4 h-4" />
            <span>{RAMADAN_DUAS.sehri.title}</span>
          </div>
          <p className="text-base font-serif text-right text-emerald-800 dark:text-emerald-300" dir="rtl">
            {RAMADAN_DUAS.sehri.arabic}
          </p>
          <p className="text-xs italic text-slate-500 dark:text-slate-400">
            উচ্চারণ: {RAMADAN_DUAS.sehri.transliteration}
          </p>
          <p className="text-xs text-slate-700 dark:text-slate-200 pt-1 border-t border-slate-100 dark:border-slate-700">
            অনুবাদ: {RAMADAN_DUAS.sehri.translation}
          </p>
        </div>

        {/* Iftar Dua */}
        <div className={`p-5 rounded-3xl border shadow-xs space-y-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
            <Sun className="w-4 h-4" />
            <span>{RAMADAN_DUAS.iftar.title}</span>
          </div>
          <p className="text-base font-serif text-right text-amber-800 dark:text-amber-300" dir="rtl">
            {RAMADAN_DUAS.iftar.arabic}
          </p>
          <p className="text-xs italic text-slate-500 dark:text-slate-400">
            উচ্চারণ: {RAMADAN_DUAS.iftar.transliteration}
          </p>
          <p className="text-xs text-slate-700 dark:text-slate-200 pt-1 border-t border-slate-100 dark:border-slate-700">
            অনুবাদ: {RAMADAN_DUAS.iftar.translation}
          </p>
        </div>
      </div>

      {/* 30 Days Table & Checkboxes */}
      <div className={`p-5 rounded-3xl border shadow-xs ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <h3 className={`text-base font-bold mb-4 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
          সম্পূর্ণ রমজানের দিনপঞ্জি ও সময়সূচী ({location.nameBengali})
        </h3>

        <div className="space-y-2">
          {RAMADAN_SCHEDULE.map(item => {
            const isDone = completedDays.includes(item.day);
            const adjSehri = shiftTimeStringBn(item.sehri, offsetMinutes);
            const adjIftar = shiftTimeStringBn(item.iftar, offsetMinutes);

            return (
              <div
                key={item.day}
                onClick={() => toggleDay(item.day)}
                className={`p-3 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-all ${
                  isDone
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                    : darkMode ? 'bg-slate-900 border-slate-700 hover:border-slate-600' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-emerald-600 dark:text-emerald-400 shrink-0">
                    {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5 text-slate-400" />}
                  </span>
                  <div className="min-w-0">
                    <h4 className={`text-sm font-bold truncate ${isDone ? 'line-through opacity-70' : ''}`}>
                      {item.date}
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">
                      আশরা: {item.ashra}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold pl-8 sm:pl-0 shrink-0">
                  <span className="text-slate-500 dark:text-slate-400">সেহরি: <strong className="text-slate-800 dark:text-slate-200">{adjSehri}</strong></span>
                  <span className="text-amber-600 dark:text-amber-400">ইফতার: <strong>{adjIftar}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
