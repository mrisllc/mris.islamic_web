import React, { useState } from 'react';
import { 
  Menu, 
  ArrowLeft,
  Bell, 
  X, 
  Compass, 
  Moon, 
  Sun, 
  Clock, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Navigation, 
  Calendar, 
  Sparkles, 
  Bookmark, 
  Settings,
  Search,
  MapPin
} from 'lucide-react';
import { ScreenType, BookmarkItem } from '../types';
import { getHijriDate, getPrayerTimes, AsrMethod } from '../utils/prayerCalculator';
import { getLocationById } from '../data/locationData';
import { GlobalSearchModal } from './GlobalSearchModal';
import { LocationSelectorModal } from './LocationSelectorModal';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType, target?: { surahNumber?: number; duaId?: string }) => void;
  selectedCity: string;
  onSelectCity: (cityId: string) => void;
  onAddBookmark?: (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => void;
  asrMethod?: AsrMethod;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  currentScreen,
  onNavigate,
  selectedCity,
  onSelectCity,
  onAddBookmark,
  asrMethod = 'hanafi'
}) => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [locationModalOpen, setLocationModalOpen] = useState<boolean>(false);

  const hijriDate = getHijriDate();
  const prayerData = getPrayerTimes(selectedCity, asrMethod);
  const activeLocation = getLocationById(selectedCity);

  const isHomeScreen = currentScreen === 'home';

  const menuItems: { id: ScreenType; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'home', label: 'হোম ড্যাশবোর্ড', icon: <Compass className="w-5 h-5" />, desc: 'আজকের তারিখ, নামাজের ওয়াক্ত ও সারাংশ' },
    { id: 'quran', label: 'আল-কুরআনুল কারীম', icon: <BookOpen className="w-5 h-5" />, desc: 'উচ্চারণ, অনুবাদ ও অডিও তিলাওয়াত' },
    { id: 'dua', label: 'দৈনন্দিন দোয়া (হিসনুল মুসলিম)', icon: <Heart className="w-5 h-5" />, desc: 'প্রয়োজনীয় মাসনূন দোয়াসমূহ' },
    { id: 'hadith', label: 'সহীহ হাদিস সংকলন', icon: <BookMarked className="w-5 h-5" />, desc: 'নবীজীর (সাঃ) পবিত্র বাণী ও শিক্ষা' },
    { id: 'tasbeeh', label: 'ডিজিটাল তসবীহ', icon: <Sparkles className="w-5 h-5" />, desc: 'যিকির গণনা ও আমল' },
    { id: 'prayer', label: 'নামাজের সময়সূচী', icon: <Clock className="w-5 h-5" />, desc: 'ওয়াক্ত ও সেহরি-ইফতারের সময়' },
    { id: 'qibla', label: 'কিবলা কম্পাস', icon: <Navigation className="w-5 h-5" />, desc: 'কা’বা শরীফের সঠিক দিক নির্ণয়' },
    { id: 'ramadan', label: 'মাহে রমজান ও রোজা', icon: <Calendar className="w-5 h-5" />, desc: '৩০ দিনের রোজা ট্র্যাকার ও দোয়া' },
    { id: 'names', label: 'আল্লাহর ৯৯টি নাম', icon: <Sparkles className="w-5 h-5" />, desc: 'আসমাউল হুসনা ও অর্থ' },
    { id: 'bookmarks', label: 'বুকমার্ক ও সংরক্ষিত', icon: <Bookmark className="w-5 h-5" />, desc: 'আপনার সেভ করা আয়াত ও দোয়া' },
    { id: 'settings', label: 'সেটিংস ও পছন্দসমূহ', icon: <Settings className="w-5 h-5" />, desc: 'দেশ, বিভাগ, জেলা ও অ্যাপ সেটিংস' }
  ];

  return (
    <>
      <header id="app-header" className={`sticky top-0 z-30 shadow-md transition-colors duration-200 border-b ${
        darkMode ? 'bg-emerald-950 text-emerald-50 border-emerald-900' : 'bg-emerald-800 text-white border-emerald-700'
      }`}>
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            
            {/* Left: ☰ Menu or ← Back Icon + Dark toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {!isHomeScreen ? (
                <button
                  id="btn-header-back"
                  onClick={() => onNavigate('home')}
                  className={`p-2 rounded-xl transition-all border flex items-center gap-1 font-semibold text-xs cursor-pointer ${
                    darkMode 
                      ? 'bg-emerald-900/80 border-emerald-700 text-amber-300 hover:bg-emerald-800' 
                      : 'bg-emerald-700/80 border-emerald-500 text-white hover:bg-emerald-700'
                  }`}
                  title="পেছনে ফিরুন (Back to Home)"
                  aria-label="Go Back"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="hidden sm:inline">হোমে ফিরুন</span>
                </button>
              ) : (
                <button
                  id="btn-header-menu"
                  onClick={() => setMenuOpen(true)}
                  className={`p-2 rounded-xl transition-all border cursor-pointer ${
                    darkMode 
                      ? 'bg-emerald-900/60 border-emerald-800 text-emerald-200 hover:bg-emerald-800' 
                      : 'bg-emerald-700/60 border-emerald-600 text-emerald-100 hover:bg-emerald-700'
                  }`}
                  title="মেনু খুলুন"
                  aria-label="Open Navigation Menu"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}

              {/* Side menu trigger available when on sub-screens */}
              {!isHomeScreen && (
                <button
                  id="btn-header-menu-sub"
                  onClick={() => setMenuOpen(true)}
                  className={`p-2 rounded-xl transition-all border cursor-pointer ${
                    darkMode 
                      ? 'bg-emerald-900/60 border-emerald-800 text-emerald-200 hover:bg-emerald-800' 
                      : 'bg-emerald-700/60 border-emerald-600 text-emerald-100 hover:bg-emerald-700'
                  }`}
                  title="মেনু খুলুন"
                  aria-label="Open Navigation Menu"
                >
                  <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}

              <button
                id="btn-header-dark-mode"
                onClick={onToggleDarkMode}
                className={`hidden md:flex p-2 rounded-xl transition-all border cursor-pointer ${
                  darkMode 
                    ? 'bg-emerald-900/60 border-emerald-800 text-amber-300 hover:bg-emerald-800' 
                    : 'bg-emerald-700/60 border-emerald-600 text-amber-200 hover:bg-emerald-700'
                }`}
                title={darkMode ? 'লাইট মোড' : 'ডার্ক মোড'}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            {/* Center: [Logo] + ইসলামিক অ্যাপ */}
            <div 
              id="header-center-branding"
              className="flex items-center gap-2 cursor-pointer select-none truncate"
              onClick={() => onNavigate('home')}
            >
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 ${
                darkMode ? 'bg-emerald-900 border border-emerald-700 text-emerald-300' : 'bg-emerald-700 border border-emerald-600 text-amber-300'
              }`}>
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
              </div>
              <div className="text-left truncate">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-1.5 truncate">
                  <span>ইসলামিক অ্যাপ</span>
                  <span className="text-[11px] font-normal opacity-80 hidden lg:inline">• নূরুল ইসলাম</span>
                </h1>
                <p className={`text-[10px] sm:text-xs font-medium leading-none truncate ${darkMode ? 'text-emerald-300/80' : 'text-emerald-100/90'}`}>
                  {hijriDate}
                </p>
              </div>
            </div>

            {/* Right: 📍 Location Picker + 🔍 Search + 🔔 Notifications */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Country / Division / District Quick Switch Button */}
              <button
                id="btn-header-location-picker"
                onClick={() => setLocationModalOpen(true)}
                className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl transition-all border flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                  darkMode 
                    ? 'bg-emerald-900/80 border-emerald-700 text-emerald-200 hover:bg-emerald-800' 
                    : 'bg-emerald-700/80 border-emerald-500 text-white hover:bg-emerald-600'
                }`}
                title="দেশ, বিভাগ ও জেলা পরিবর্তন করুন"
              >
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                <div className="hidden sm:flex flex-col text-left leading-tight pr-0.5">
                  <span className="text-[11px] font-bold text-white leading-none">
                    {activeLocation.nameBengali}
                  </span>
                  <span className="text-[9px] text-emerald-200 opacity-90 leading-none mt-0.5">
                    {activeLocation.divisionBengali}
                  </span>
                </div>
              </button>

              {/* Header Quick Search Button */}
              <button
                id="btn-header-search"
                onClick={() => setSearchOpen(true)}
                className={`p-2 rounded-xl transition-all border flex items-center gap-1.5 cursor-pointer ${
                  darkMode 
                    ? 'bg-emerald-900/70 border-emerald-700 text-amber-300 hover:bg-emerald-800' 
                    : 'bg-emerald-700/70 border-emerald-500 text-white hover:bg-emerald-600'
                }`}
                title="কুরআন, হাদিস বা দোয়া খুঁজুন"
                aria-label="Search content"
              >
                <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>

              {/* Notification Button */}
              <button
                id="btn-header-notifications"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className={`p-2 rounded-xl transition-all border relative cursor-pointer ${
                  notificationsOpen
                    ? darkMode ? 'bg-emerald-800 text-amber-300 border-emerald-600' : 'bg-emerald-700 text-amber-300 border-emerald-500'
                    : darkMode ? 'bg-emerald-900/60 border-emerald-800 text-emerald-200 hover:bg-emerald-800' : 'bg-emerald-700/60 border-emerald-600 text-emerald-100 hover:bg-emerald-700'
                }`}
                title="বিজ্ঞপ্তি ও রিমাইন্ডার"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400" />
              </button>

              <button
                id="btn-header-bookmarks-quick"
                onClick={() => onNavigate('bookmarks')}
                className={`hidden sm:flex p-2 rounded-xl transition-all border cursor-pointer ${
                  currentScreen === 'bookmarks'
                    ? darkMode ? 'bg-emerald-800 text-amber-300 border-emerald-600' : 'bg-emerald-700 text-amber-300 border-emerald-500'
                    : darkMode ? 'bg-emerald-900/60 border-emerald-800 text-emerald-200 hover:bg-emerald-800' : 'bg-emerald-700/60 border-emerald-600 text-emerald-100 hover:bg-emerald-700'
                }`}
                title="বুকমার্ক"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Global Quick Search Modal Component */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        darkMode={darkMode}
        onNavigate={onNavigate}
        onAddBookmark={onAddBookmark}
      />

      {/* Country, Division & 64 Districts Location Modal */}
      <LocationSelectorModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        selectedCity={selectedCity}
        onSelectCity={onSelectCity}
        darkMode={darkMode}
      />

      {/* Slide-out Navigation Drawer Menu (☰) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          {/* Drawer Panel */}
          <div className={`relative w-80 max-w-[85vw] h-full shadow-2xl flex flex-col z-10 transition-transform ${
            darkMode ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-800'
          }`}>
            
            {/* Drawer Header */}
            <div className={`p-5 border-b flex items-center justify-between ${
              darkMode ? 'bg-emerald-950 border-emerald-900' : 'bg-emerald-800 text-white border-emerald-700'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  darkMode ? 'bg-emerald-900 text-emerald-300 border border-emerald-700' : 'bg-emerald-700 text-amber-300 border border-emerald-600'
                }`}>
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base leading-tight">ইসলামিক অ্যাপ</h3>
                  <p className={`text-xs ${darkMode ? 'text-emerald-300' : 'text-emerald-100'}`}>
                    নূরুল ইসলাম • সর্বাঙ্গীন দ্বীনি প্ল্যাটফর্ম
                  </p>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Location Badge inside Drawer */}
            <div 
              onClick={() => {
                setMenuOpen(false);
                setLocationModalOpen(true);
              }}
              className={`p-3.5 mx-3 mt-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                darkMode ? 'bg-slate-800/80 border-slate-700 hover:bg-slate-800' : 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {activeLocation.nameBengali} ({activeLocation.divisionBengali})
                  </p>
                  <p className="text-[10px] text-slate-400">দেশ, বিভাগ বা জেলা পরিবর্তন করুন</p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                পরিবর্তন
              </span>
            </div>

            {/* Menu Links */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {menuItems.map((item) => {
                const isActive = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    id={`menu-nav-${item.id}`}
                    onClick={() => {
                      onNavigate(item.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full p-3 rounded-2xl flex items-center gap-3 transition-all text-left cursor-pointer ${
                      isActive
                        ? darkMode 
                          ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800 font-bold' 
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold'
                        : darkMode 
                          ? 'text-slate-300 hover:bg-slate-800 hover:text-white' 
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className={isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    <div className="flex-1 truncate">
                      <div className="text-sm font-semibold">{item.label}</div>
                      <div className={`text-[11px] truncate ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                        {item.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Drawer Footer: Dark mode toggle & Copyright */}
            <div className={`p-4 border-t ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">থিম পরিবর্তন:</span>
                <button
                  onClick={onToggleDarkMode}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                    darkMode 
                      ? 'bg-slate-800 border-slate-700 text-amber-300' 
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{darkMode ? 'লাইট মোড' : 'ডার্ক মোড'}</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-400 text-center mt-3">
                নূরুল ইসলাম ইসলামিক অ্যাপ • সর্বস্বত্ব সংরক্ষিত
              </p>
            </div>

          </div>
        </div>
      )}

      {/* Notifications Dropdown Modal */}
      {notificationsOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-end p-4 pt-16">
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-2xs"
            onClick={() => setNotificationsOpen(false)}
          />
          <div className={`relative w-full max-w-sm rounded-3xl border shadow-2xl p-5 space-y-3 z-10 animate-in fade-in zoom-in-95 duration-150 ${
            darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-sm flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Bell className="w-4 h-4" />
                <span>দৈনন্দিন রিমাইন্ডার ও ওয়াক্ত</span>
              </h4>
              <button
                onClick={() => setNotificationsOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className={`p-3 rounded-2xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-emerald-50/60 border-emerald-100'}`}>
                <p className="font-bold text-emerald-700 dark:text-emerald-400">
                  পরবর্তী ওয়াক্ত: {prayerData.nextPrayer.name} ({prayerData.nextPrayer.formatted})
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                  অবস্থান: {activeLocation.nameBengali}, {activeLocation.divisionBengali} • ওয়াক্ত হতে {prayerData.countdown} বাকি।
                </p>
              </div>

              <div className={`p-3 rounded-2xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-amber-50/60 border-amber-100'}`}>
                <p className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> আজকের যিকির রিমাইন্ডার
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5">
                  "সুবহানাল্লাহি ওয়া বিহামদিহী" দৈনিক ১০০ বার পাঠ করুন।
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
