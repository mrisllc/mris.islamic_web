export type ScreenType = 
  | 'home'
  | 'quran'
  | 'dua'
  | 'hadith'
  | 'tasbeeh'
  | 'prayer'
  | 'qibla'
  | 'ramadan'
  | 'names'
  | 'bookmarks'
  | 'settings';

export interface Ayah {
  id: number;
  surahNumber: number;
  ayahNumber: number;
  arabic: string;
  transliteration: string;
  translation: string;
  audioUrl: string;
}

export interface Surah {
  number: number;
  nameArabic: string;
  nameBengali: string;
  englishName: string;
  meaningBengali: string;
  ayahCount: number;
  revelationType: 'মাক্কী' | 'মাদানী';
  audioUrl?: string;
  ayahs: Ayah[];
}

export interface Dua {
  id: string;
  number?: number;
  title: string;
  titleArabic?: string;
  category: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  benefit?: string;
  repeatCount?: number;
}

export interface Hadith {
  id: string;
  chapter: string;
  narrator: string;
  arabic?: string;
  bengali: string;
  source: string;
  grade: string;
  lesson?: string;
}

export interface ZikrItem {
  id: string;
  arabic: string;
  bengali: string;
  meaning: string;
  target: number;
  virtue?: string;
}

export interface NameOfAllah {
  id: number;
  arabic: string;
  transliteration: string;
  meaning: string;
  explanation: string;
}

export interface BookmarkItem {
  id: string;
  type: 'quran' | 'dua' | 'hadith';
  title: string;
  subtitle: string;
  timestamp: number;
  data: any;
}

export interface PrayerTimeData {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  date: string;
  hijriDate: string;
}
