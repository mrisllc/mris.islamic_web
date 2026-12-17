export interface RamadanDay {
  day: number;
  date: string;
  sehri: string;
  iftar: string;
  ashra: 'রহমত' | 'মাগফিরাত' | 'নাজাত';
  isCompleted?: boolean;
}

export const RAMADAN_SCHEDULE: RamadanDay[] = [
  { day: 1, date: '০১ রমজান', sehri: '০৪:৫৮ AM', iftar: '০৬:০৮ PM', ashra: 'রহমত' },
  { day: 2, date: '০২ রমজান', sehri: '০৪:৫৭ AM', iftar: '০৬:০৮ PM', ashra: 'রহমত' },
  { day: 3, date: '০৩ রমজান', sehri: '০৪:৫৬ AM', iftar: '০৬:০৯ PM', ashra: 'রহমত' },
  { day: 4, date: '০৪ রমজান', sehri: '০৪:৫৫ AM', iftar: '০৬:০৯ PM', ashra: 'রহমত' },
  { day: 5, date: '০৫ রমজান', sehri: '০৪:৫৪ AM', iftar: '০৬:১০ PM', ashra: 'রহমত' },
  { day: 6, date: '০৬ রমজান', sehri: '০৪:৫৩ AM', iftar: '০৬:১০ PM', ashra: 'রহমত' },
  { day: 7, date: '০৭ রমজান', sehri: '০৪:৫২ AM', iftar: '০৬:১১ PM', ashra: 'রহমত' },
  { day: 8, date: '০৮ রমজান', sehri: '০৪:৫১ AM', iftar: '০৬:১১ PM', ashra: 'রহমত' },
  { day: 9, date: '০৯ রমজান', sehri: '০৪:৫০ AM', iftar: '০৬:১২ PM', ashra: 'রহমত' },
  { day: 10, date: '১০ রমজান', sehri: '০৪:৪৯ AM', iftar: '০৬:১২ PM', ashra: 'রহমত' },
  { day: 11, date: '১১ রমজান', sehri: '০৪:৪৮ AM', iftar: '০৬:১৩ PM', ashra: 'মাগফিরাত' },
  { day: 12, date: '১২ রমজান', sehri: '০৪:৪৭ AM', iftar: '০৬:১৩ PM', ashra: 'মাগফিরাত' },
  { day: 13, date: '১৩ রমজান', sehri: '০৪:৪৬ AM', iftar: '০৬:১৩ PM', ashra: 'মাগফিরাত' },
  { day: 14, date: '১৪ রমজান', sehri: '০৪:৪৫ AM', iftar: '০৬:১৪ PM', ashra: 'মাগফিরাত' },
  { day: 15, date: '১৫ রমজান', sehri: '০৪:৪৪ AM', iftar: '০৬:১৪ PM', ashra: 'মাগফিরাত' },
  { day: 16, date: '১৬ রমজান', sehri: '০৪:৪৩ AM', iftar: '০৬:১৫ PM', ashra: 'মাগফিরাত' },
  { day: 17, date: '১৭ রমজান', sehri: '০৪:৪২ AM', iftar: '০৬:১৫ PM', ashra: 'মাগফিরাত' },
  { day: 18, date: '১৮ রমজান', sehri: '০৪:৪১ AM', iftar: '০৬:১৬ PM', ashra: 'মাগফিরাত' },
  { day: 19, date: '১৯ রমজান', sehri: '০৪:৪০ AM', iftar: '০৬:১৬ PM', ashra: 'মাগফিরাত' },
  { day: 20, date: '২০ রমজান', sehri: '০৪:৩৯ AM', iftar: '০৬:১৭ PM', ashra: 'মাগফিরাত' },
  { day: 21, date: '২১ রমজান', sehri: '০৪:৩৮ AM', iftar: '০৬:১৭ PM', ashra: 'নাজাত' },
  { day: 22, date: '২২ রমজান', sehri: '০৪:৩৭ AM', iftar: '০৬:১৮ PM', ashra: 'নাজাত' },
  { day: 23, date: '২৩ রমজান', sehri: '০৪:৩৬ AM', iftar: '০৬:১৮ PM', ashra: 'নাজাত' },
  { day: 24, date: '২৪ রমজান', sehri: '০৪:৩৫ AM', iftar: '০৬:১৯ PM', ashra: 'নাজাত' },
  { day: 25, date: '২৫ রমজান', sehri: '০৪:৩৪ AM', iftar: '০৬:১৯ PM', ashra: 'নাজাত' },
  { day: 26, date: '২৬ রমজান', sehri: '০৪:৩৩ AM', iftar: '০৬:২০ PM', ashra: 'নাজাত' },
  { day: 27, date: '২৭ রমজান (সম্ভাব্য কদর)', sehri: '০৪:৩২ AM', iftar: '০৬:২০ PM', ashra: 'নাজাত' },
  { day: 28, date: '২৮ রমজান', sehri: '০৪:৩১ AM', iftar: '০৬:২১ PM', ashra: 'নাজাত' },
  { day: 29, date: '২৯ রমজান', sehri: '০৪:৩০ AM', iftar: '০৬:২১ PM', ashra: 'নাজাত' },
  { day: 30, date: '৩০ রমজান', sehri: '০৪:২৯ AM', iftar: '০৬:২২ PM', ashra: 'নাজাত' }
];

export const RAMADAN_DUAS = {
  sehri: {
    title: 'রোজার নিয়ত',
    arabic: 'نَوَيْتُ أَنْ أَصُومَ غَدًا مِنْ شَهْرِ رَمَضَانَ الْمُبَارَكِ فَرْضًا لَكَ يَا اللَّهُ فَتَقَبَّلْ مِنِّي إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'নাওয়াইতু আন আসূমা গাদাম মিন শাহরি রামাদানাল মুবারাকি ফারদাল্লাকা ইয়া আল্লাহু ফাতাকাব্বাল মিন্নী, ইন্নাকা আনতাস সামীউল আলীম।',
    translation: 'হে আল্লাহ! আগামীকাল পবিত্র মাহে রমজানের তোমার সন্তুষ্টির উদ্দেশ্যে ফরজ রোজা রাখার নিয়ত করলাম। তুমি আমার পক্ষ থেকে তা কবুল কর, নিশ্চয়ই তুমি সর্বশ্রোতা ও সর্বজ্ঞানী।'
  },
  iftar: {
    title: 'ইফতারের দোয়া',
    arabic: 'اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',
    transliteration: 'আল্লাহুম্মা লাকা সুমতু ওয়া আলা রিযক্বিকা আফতারতু।',
    translation: 'হে আল্লাহ! আমি আপনার সন্তুষ্টির জন্যই রোজা রেখেছিলাম এবং আপনার প্রদত্ত রিযিক দ্বারাই ইফতার করলাম।'
  }
};
