import React, { useState } from 'react';
import { Settings, Moon, Sun, MapPin, Shield, Globe, ChevronRight, Bell, Compass } from 'lucide-react';
import { getLocationById } from '../data/locationData';
import { LocationSelectorModal } from './LocationSelectorModal';
import { AsrMethod } from '../utils/prayerCalculator';

interface SettingsScreenProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  asrMethod: AsrMethod;
  onChangeAsrMethod: (method: AsrMethod) => void;
  notificationsEnabled: boolean;
  onToggleNotifications: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  darkMode,
  onToggleDarkMode,
  selectedCity,
  onSelectCity,
  asrMethod,
  onChangeAsrMethod,
  notificationsEnabled,
  onToggleNotifications
}) => {
  const [locationModalOpen, setLocationModalOpen] = useState<boolean>(false);
  const location = getLocationById(selectedCity);

  return (
    <div id="settings-screen" className="space-y-6 pb-16 max-w-2xl mx-auto">
      <div className={`p-6 rounded-3xl border shadow-xs ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              অ্যাপ সেটিংস ও পছন্দসমূহ
            </h2>
            <p className="text-xs text-slate-400">আন্তর্জাতিক ও স্থানীয় অবস্থান, মাজহাব এবং ব্যক্তিগত পছন্দ</p>
          </div>
        </div>
      </div>

      <div className={`p-6 rounded-3xl border shadow-xs space-y-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        {/* Dark Mode */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-5 h-5 text-amber-400 shrink-0" /> : <Sun className="w-5 h-5 text-amber-500 shrink-0" />}
            <div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>ডার্ক মোড</h4>
              <p className="text-xs text-slate-400">রাতের সময় চোখের স্বস্তির জন্য গাঢ় থিম</p>
            </div>
          </div>
          <button
            onClick={onToggleDarkMode}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
              darkMode ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
            aria-label="ডার্ক মোড পরিবর্তন"
          >
            <span className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
              darkMode ? 'right-0.5' : 'left-0.5'
            }`} />
          </button>
        </div>

        <hr className={darkMode ? 'border-slate-700' : 'border-slate-100'} />

        {/* Prayer Reminders / Notifications */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>ওয়াক্ত রিমাইন্ডার নোটিফিকেশন</h4>
              <p className="text-xs text-slate-400">নামাজের ওয়াক্ত শুরু হলে ব্রাউজার/ডিভাইস সতর্কতা</p>
            </div>
          </div>
          <button
            onClick={onToggleNotifications}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
              notificationsEnabled ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
            aria-label="নোটিফিকেশন পরিবর্তন"
          >
            <span className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
              notificationsEnabled ? 'right-0.5' : 'left-0.5'
            }`} />
          </button>
        </div>

        <hr className={darkMode ? 'border-slate-700' : 'border-slate-100'} />

        {/* Asr Madhhab Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>আসর ওয়াক্তের মাজহাব</h4>
              <p className="text-xs text-slate-400">বাংলাদেশ ও উপমহাদেশের জন্য হানাফী প্রযোজ্য</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onChangeAsrMethod('hanafi')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                asrMethod === 'hanafi'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : darkMode ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              হানাফী
            </button>
            <button
              onClick={() => onChangeAsrMethod('shafi')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                asrMethod === 'shafi'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : darkMode ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              শাফেয়ী / সাধারণ
            </button>
          </div>
        </div>

        <hr className={darkMode ? 'border-slate-700' : 'border-slate-100'} />

        {/* Location Selection */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                দেশ, বিভাগ ও জেলা (লোকেশন)
              </h4>
              <p className="text-xs text-slate-400">
                বর্তমান: <strong className="text-emerald-600 dark:text-emerald-400">{location.nameBengali}</strong> ({location.divisionBengali})
              </p>
            </div>
          </div>

          <button
            onClick={() => setLocationModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>অবস্থান পরিবর্তন করুন</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <hr className={darkMode ? 'border-slate-700' : 'border-slate-100'} />

        {/* About App */}
        <div className="space-y-2 pt-1">
          <h4 className={`text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>অ্যাপ সম্পর্কিত তথ্য</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            <strong>ইসলামিক অ্যাপ (নূরুল ইসলাম)</strong> একটি আন্তর্জাতিক মানের প্রফেশনাল ইসলামিক প্ল্যাটফর্ম যেখানে পূর্ণাঙ্গ কুরআন মাজিদ, নির্ভরযোগ্য হাদিস, দৈনন্দিন দোয়া, ডিজিটাল তসবীহ ও বাংলাদেশসহ বিশ্বের সকল অঞ্চলের নিখুঁত নামাজের ওয়াক্ত ও কিবলা কম্পাস অন্তর্ভুক্ত।
          </p>
          <div className="flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 pt-1 font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>অফলাইন সাপোর্ট, নির্ভরযোগ্য রেফারেন্স ও আন্তর্জাতিক কো-অর্ডিনেট</span>
          </div>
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
