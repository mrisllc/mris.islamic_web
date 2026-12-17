import { Ayah } from '../types';
import { SURAH_LIST } from '../data/quranData';

const memoryCache = new Map<number, Ayah[]>();

const pad3 = (n: number): string => String(n).padStart(3, '0');

export const normalizeDigits = (input: string): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return input.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));
};

export const getOfflineSurahAyahs = (surahNumber: number): Ayah[] | null => {
  const bundled = SURAH_LIST.find((s) => s.number === surahNumber);
  if (bundled && bundled.ayahs.length > 0) {
    return bundled.ayahs;
  }

  if (memoryCache.has(surahNumber)) {
    return memoryCache.get(surahNumber) || null;
  }

  try {
    const cached = localStorage.getItem(`quran_surah_v1_${surahNumber}`);
    if (cached) {
      const parsed = JSON.parse(cached) as Ayah[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryCache.set(surahNumber, parsed);
        return parsed;
      }
    }
  } catch {
    // Ignore storage read failures
  }

  return null;
};

export const fetchSurahAyahs = async (surahNumber: number): Promise<Ayah[]> => {
  const local = getOfflineSurahAyahs(surahNumber);
  if (local) return local;

  const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,bn.bengali,en.transliteration`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('কুরআনের তথ্য লোড করা যায়নি');
  }

  const payload = await response.json();
  if (payload?.code !== 200 || !Array.isArray(payload.data) || payload.data.length < 2) {
    throw new Error('অবৈধ তথ্য পাওয়া গেছে');
  }

  const arabicEdition = payload.data[0];
  const bengaliEdition = payload.data[1];
  const translitEdition = payload.data[2];

  const BISMILLAH_REGEX = /^بِسْمِ\s+ٱ?للَّهِ\s+ٱ?لرَّحْمَ[ٰـ]?نِ\s+ٱ?لرَّحِيمِ\s*/;

  const ayahs: Ayah[] = (arabicEdition.ayahs || []).map((arAyah: any, index: number) => {
    const bnAyah = bengaliEdition?.ayahs?.[index];
    const trAyah = translitEdition?.ayahs?.[index];
    const ayahNum = arAyah.numberInSurah ?? index + 1;
    let arabicText: string = arAyah.text || '';

    if (ayahNum === 1 && surahNumber !== 1 && surahNumber !== 9) {
      const stripped = arabicText.replace(BISMILLAH_REGEX, '').trim();
      if (stripped.length > 0) {
        arabicText = stripped;
      }
    }

    return {
      id: surahNumber * 1000 + ayahNum,
      surahNumber,
      ayahNumber: ayahNum,
      arabic: arabicText,
      transliteration: trAyah?.text || '',
      translation: bnAyah?.text || '',
      audioUrl: `https://everyayah.com/data/Alafasy_128kbps/${pad3(surahNumber)}${pad3(ayahNum)}.mp3`
    };
  });

  memoryCache.set(surahNumber, ayahs);
  try {
    localStorage.setItem(`quran_surah_v1_${surahNumber}`, JSON.stringify(ayahs));
  } catch {
    // Ignore storage quota exceeded
  }

  return ayahs;
};
