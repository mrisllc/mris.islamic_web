import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { QuranScreen } from './components/QuranScreen';
import { DuaScreen } from './components/DuaScreen';
import { HadithScreen } from './components/HadithScreen';
import { TasbeehScreen } from './components/TasbeehScreen';
import { PrayerScreen } from './components/PrayerScreen';
import { QiblaScreen } from './components/QiblaScreen';
import { RamadanScreen } from './components/RamadanScreen';
import { NamesScreen } from './components/NamesScreen';
import { BookmarksScreen } from './components/BookmarksScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { ScreenType, BookmarkItem } from './types';
import { AsrMethod, getPrayerTimes } from './utils/prayerCalculator';
import { 
  Compass, 
  BookOpen, 
  Heart, 
  BookMarked, 
  Clock,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('app_dark_mode') === 'true';
    } catch {
      return false;
    }
  });

  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [targetSurahNumber, setTargetSurahNumber] = useState<number | null>(null);
  const [targetDuaId, setTargetDuaId] = useState<string | null>(null);

  const [selectedCity, setSelectedCity] = useState<string>(() => {
    try {
      return localStorage.getItem('app_selected_city') || 'dhaka';
    } catch {
      return 'dhaka';
    }
  });

  const [asrMethod, setAsrMethod] = useState<AsrMethod>(() => {
    try {
      const saved = localStorage.getItem('app_asr_method');
      return saved === 'shafi' ? 'shafi' : 'hanafi';
    } catch {
      return 'hanafi';
    }
  });

  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('app_notifications') === 'true';
    } catch {
      return false;
    }
  });

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('app_bookmarks') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('app_dark_mode', String(darkMode));
      document.documentElement.classList.toggle('dark', darkMode);
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('app_selected_city', selectedCity);
    } catch {}
  }, [selectedCity]);

  useEffect(() => {
    try {
      localStorage.setItem('app_asr_method', asrMethod);
    } catch {}
  }, [asrMethod]);

  useEffect(() => {
    try {
      localStorage.setItem('app_notifications', String(notificationsEnabled));
    } catch {}
  }, [notificationsEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem('app_bookmarks', JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    if (!notificationsEnabled || typeof window === 'undefined' || !('Notification' in window)) {
      return;
    }
    let prevNext = getPrayerTimes(selectedCity, asrMethod).nextPrayer;
    const checkPrayerAlert = () => {
      const currentNext = getPrayerTimes(selectedCity, asrMethod).nextPrayer;
      if (prevNext.key !== currentNext.key) {
        if (Notification.permission === 'granted') {
          try {
            new Notification(`নামাজের ওয়াক্ত: ${prevNext.name}`, {
              body: `এখন ${prevNext.name} এর ওয়াক্ত (${prevNext.formatted}) শুরু হয়েছে।`,
            });
          } catch {}
        }
        prevNext = currentNext;
      }
    };
    const timer = setInterval(checkPrayerAlert, 30000);
    return () => clearInterval(timer);
  }, [notificationsEnabled, selectedCity, asrMethod]);

  const handleToggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleToggleNotifications = async () => {
    if (notificationsEnabled) {
      setNotificationsEnabled(false);
      return;
    }
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        try {
          const perm = await Notification.requestPermission();
          setNotificationsEnabled(perm === 'granted');
          return;
        } catch {
          setNotificationsEnabled(false);
          return;
        }
      }
      setNotificationsEnabled(Notification.permission === 'granted');
    } else {
      setNotificationsEnabled(true);
    }
  };

  const handleNavigate = (screen: ScreenType, target?: { surahNumber?: number; duaId?: string }) => {
    setTargetSurahNumber(target?.surahNumber ?? null);
    setTargetDuaId(target?.duaId ?? null);
    setCurrentScreen(screen);
  };

  const handleAddBookmark = (item: Omit<BookmarkItem, 'id' | 'timestamp'>) => {
    const existing = bookmarks.find(b => b.title === item.title);
    if (existing) {
      setBookmarks(prev => prev.filter(b => b.id !== existing.id));
    } else {
      const newBookmark: BookmarkItem = {
        ...item,
        id: `bm-${Date.now()}`,
        timestamp: Date.now()
      };
      setBookmarks(prev => [newBookmark, ...prev]);
    }
  };

  const handleRemoveBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  const isBookmarked = (title: string): boolean => {
    return bookmarks.some(b => b.title === title);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-100/70 text-slate-800'
    }`}>
      <Header
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        onAddBookmark={handleAddBookmark}
        asrMethod={asrMethod}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-5 sm:py-6 pb-24 md:pb-8">
        {currentScreen === 'home' && (
          <HomeScreen
            darkMode={darkMode}
            onNavigate={handleNavigate}
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
            onAddBookmark={handleAddBookmark}
            isBookmarked={isBookmarked}
            asrMethod={asrMethod}
          />
        )}

        {currentScreen === 'quran' && (
          <QuranScreen
            darkMode={darkMode}
            onAddBookmark={handleAddBookmark}
            isBookmarked={isBookmarked}
            initialSurahNumber={targetSurahNumber}
            onClearInitialSurah={() => setTargetSurahNumber(null)}
          />
        )}

        {currentScreen === 'dua' && (
          <DuaScreen
            darkMode={darkMode}
            onAddBookmark={handleAddBookmark}
            isBookmarked={isBookmarked}
            initialDuaId={targetDuaId}
            onClearInitialDua={() => setTargetDuaId(null)}
          />
        )}

        {currentScreen === 'hadith' && (
          <HadithScreen
            darkMode={darkMode}
            onAddBookmark={handleAddBookmark}
            isBookmarked={isBookmarked}
          />
        )}

        {currentScreen === 'tasbeeh' && (
          <TasbeehScreen
            darkMode={darkMode}
          />
        )}

        {currentScreen === 'prayer' && (
          <PrayerScreen
            darkMode={darkMode}
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
            asrMethod={asrMethod}
          />
        )}

        {currentScreen === 'qibla' && (
          <QiblaScreen
            darkMode={darkMode}
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
          />
        )}

        {currentScreen === 'ramadan' && (
          <RamadanScreen
            darkMode={darkMode}
            selectedCity={selectedCity}
          />
        )}

        {currentScreen === 'names' && (
          <NamesScreen
            darkMode={darkMode}
          />
        )}

        {currentScreen === 'bookmarks' && (
          <BookmarksScreen
            darkMode={darkMode}
            bookmarks={bookmarks}
            onRemoveBookmark={handleRemoveBookmark}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsScreen
            darkMode={darkMode}
            onToggleDarkMode={handleToggleDarkMode}
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
            asrMethod={asrMethod}
            onChangeAsrMethod={setAsrMethod}
            notificationsEnabled={notificationsEnabled}
            onToggleNotifications={handleToggleNotifications}
          />
        )}
      </main>

      {/* Bottom Floating Navigation for Quick Access on Mobile */}
      <nav id="mobile-bottom-nav" className={`md:hidden fixed bottom-0 left-0 right-0 z-20 border-t backdrop-blur-md px-2 py-2 flex items-center justify-around ${
        darkMode ? 'bg-slate-900/90 border-slate-800 text-slate-300' : 'bg-white/90 border-slate-200 text-slate-600'
      }`}>
        <button
          onClick={() => handleNavigate('home')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold py-1 px-2.5 rounded-xl transition-all ${
            currentScreen === 'home' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'opacity-70'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>হোম</span>
        </button>

        <button
          onClick={() => handleNavigate('quran')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold py-1 px-2.5 rounded-xl transition-all ${
            currentScreen === 'quran' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'opacity-70'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>কুরআন</span>
        </button>

        <button
          onClick={() => handleNavigate('dua')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold py-1 px-2.5 rounded-xl transition-all ${
            currentScreen === 'dua' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'opacity-70'
          }`}
        >
          <Heart className="w-5 h-5" />
          <span>দোয়া</span>
        </button>

        <button
          onClick={() => handleNavigate('prayer')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold py-1 px-2.5 rounded-xl transition-all ${
            currentScreen === 'prayer' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'opacity-70'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span>ওয়াক্ত</span>
        </button>

        <button
          onClick={() => handleNavigate('tasbeeh')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold py-1 px-2.5 rounded-xl transition-all ${
            currentScreen === 'tasbeeh' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'opacity-70'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span>তসবীহ</span>
        </button>
      </nav>
    </div>
  );
}
