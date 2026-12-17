export interface LocationDistrict {
  id: string;
  nameBengali: string;
  nameEnglish: string;
  divisionId: string;
  divisionBengali: string;
  lat: number;
  lng: number;
  fajrOffset: number;
  dhuhrOffset: number;
  asrOffset: number;
  maghribOffset: number;
  ishaOffset: number;
  countryCode: string;
}

export interface Division {
  id: string;
  nameBengali: string;
  nameEnglish: string;
}

export interface Country {
  code: string;
  nameBengali: string;
  nameEnglish: string;
  flag: string;
  divisions: Division[];
  districts: LocationDistrict[];
}

// বাংলাদেশ: ৮টি বিভাগ ও ৬৪টি জেলার পূর্ণাঙ্গ নিখুঁত ডাটাবেস (সূক্ষ্ম ওয়াক্ত অফসেট ও জিওগ্রাফিক্যাল কো-অর্ডিনেট)
export const BANGLADESH_DIVISIONS: Division[] = [
  { id: 'dhaka', nameBengali: 'ঢাকা বিভাগ', nameEnglish: 'Dhaka Division' },
  { id: 'chittagong', nameBengali: 'চট্টগ্রাম বিভাগ', nameEnglish: 'Chattogram Division' },
  { id: 'rajshahi', nameBengali: 'রাজশাহী বিভাগ', nameEnglish: 'Rajshahi Division' },
  { id: 'khulna', nameBengali: 'খুলনা বিভাগ', nameEnglish: 'Khulna Division' },
  { id: 'barisal', nameBengali: 'বরিশাল বিভাগ', nameEnglish: 'Barishal Division' },
  { id: 'sylhet', nameBengali: 'সিলেট বিভাগ', nameEnglish: 'Sylhet Division' },
  { id: 'rangpur', nameBengali: 'রংপুর বিভাগ', nameEnglish: 'Rangpur Division' },
  { id: 'mymensingh', nameBengali: 'ময়মনসিংহ বিভাগ', nameEnglish: 'Mymensingh Division' }
];

export const BANGLADESH_64_DISTRICTS: LocationDistrict[] = [
  // ── ঢাকা বিভাগ (১৩টি জেলা) ──
  { id: 'dhaka', nameBengali: 'ঢাকা', nameEnglish: 'Dhaka', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.8103, lng: 90.4125, fajrOffset: 0, dhuhrOffset: 0, asrOffset: 0, maghribOffset: 0, ishaOffset: 0, countryCode: 'BD' },
  { id: 'gazipur', nameBengali: 'গাজীপুর', nameEnglish: 'Gazipur', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 24.0023, lng: 90.4267, fajrOffset: 0, dhuhrOffset: 0, asrOffset: 0, maghribOffset: 0, ishaOffset: 0, countryCode: 'BD' },
  { id: 'narayanganj', nameBengali: 'নারায়ণগঞ্জ', nameEnglish: 'Narayanganj', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.6238, lng: 90.5000, fajrOffset: -1, dhuhrOffset: -1, asrOffset: -1, maghribOffset: -1, ishaOffset: -1, countryCode: 'BD' },
  { id: 'tangail', nameBengali: 'টাঙ্গাইল', nameEnglish: 'Tangail', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 24.2513, lng: 89.9167, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' },
  { id: 'faridpur', nameBengali: 'ফরিদপুর', nameEnglish: 'Faridpur', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.6071, lng: 89.8429, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' },
  { id: 'manikganj', nameBengali: 'মানিকগঞ্জ', nameEnglish: 'Manikganj', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.8644, lng: 90.0047, fajrOffset: 1, dhuhrOffset: 1, asrOffset: 1, maghribOffset: 1, ishaOffset: 1, countryCode: 'BD' },
  { id: 'munshiganj', nameBengali: 'মুন্সীগঞ্জ', nameEnglish: 'Munshiganj', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.5422, lng: 90.5305, fajrOffset: -1, dhuhrOffset: -1, asrOffset: -1, maghribOffset: -1, ishaOffset: -1, countryCode: 'BD' },
  { id: 'narsingdi', nameBengali: 'নরসিংদী', nameEnglish: 'Narsingdi', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.9322, lng: 90.7154, fajrOffset: -2, dhuhrOffset: -2, asrOffset: -2, maghribOffset: -2, ishaOffset: -2, countryCode: 'BD' },
  { id: 'gopalganj', nameBengali: 'গোপালগঞ্জ', nameEnglish: 'Gopalganj', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.0051, lng: 89.8266, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' },
  { id: 'madaripur', nameBengali: 'মাদারীপুর', nameEnglish: 'Madaripur', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.1641, lng: 90.1897, fajrOffset: 1, dhuhrOffset: 1, asrOffset: 1, maghribOffset: 1, ishaOffset: 1, countryCode: 'BD' },
  { id: 'rajbari', nameBengali: 'রাজবাড়ী', nameEnglish: 'Rajbari', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.7574, lng: 89.6445, fajrOffset: 3, dhuhrOffset: 3, asrOffset: 3, maghribOffset: 3, ishaOffset: 3, countryCode: 'BD' },
  { id: 'shariatpur', nameBengali: 'শরীয়তপুর', nameEnglish: 'Shariatpur', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 23.2423, lng: 90.4348, fajrOffset: 0, dhuhrOffset: 0, asrOffset: 0, maghribOffset: 0, ishaOffset: 0, countryCode: 'BD' },
  { id: 'kishoreganj', nameBengali: 'কিশোরগঞ্জ', nameEnglish: 'Kishoreganj', divisionId: 'dhaka', divisionBengali: 'ঢাকা', lat: 24.4449, lng: 90.7766, fajrOffset: -2, dhuhrOffset: -2, asrOffset: -2, maghribOffset: -2, ishaOffset: -2, countryCode: 'BD' },

  // ── চট্টগ্রাম বিভাগ (১১টি জেলা) ──
  { id: 'chittagong', nameBengali: 'চট্টগ্রাম', nameEnglish: 'Chattogram', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 22.3569, lng: 91.7832, fajrOffset: -5, dhuhrOffset: -5, asrOffset: -5, maghribOffset: -5, ishaOffset: -5, countryCode: 'BD' },
  { id: 'coxsbazar', nameBengali: 'কক্সবাজার', nameEnglish: 'Cox\'s Bazar', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 21.4272, lng: 92.0058, fajrOffset: -6, dhuhrOffset: -6, asrOffset: -6, maghribOffset: -6, ishaOffset: -6, countryCode: 'BD' },
  { id: 'comilla', nameBengali: 'কুমিল্লা', nameEnglish: 'Cumilla', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 23.4682, lng: 91.1788, fajrOffset: -3, dhuhrOffset: -3, asrOffset: -3, maghribOffset: -3, ishaOffset: -3, countryCode: 'BD' },
  { id: 'feni', nameBengali: 'ফেনী', nameEnglish: 'Feni', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 23.0159, lng: 91.3976, fajrOffset: -4, dhuhrOffset: -4, asrOffset: -4, maghribOffset: -4, ishaOffset: -4, countryCode: 'BD' },
  { id: 'brahmanbaria', nameBengali: 'ব্রাহ্মণবাড়িয়া', nameEnglish: 'Brahmanbaria', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 23.9571, lng: 91.1119, fajrOffset: -3, dhuhrOffset: -3, asrOffset: -3, maghribOffset: -3, ishaOffset: -3, countryCode: 'BD' },
  { id: 'chandpur', nameBengali: 'চাঁদপুর', nameEnglish: 'Chandpur', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 23.2333, lng: 90.6667, fajrOffset: -1, dhuhrOffset: -1, asrOffset: -1, maghribOffset: -1, ishaOffset: -1, countryCode: 'BD' },
  { id: 'noakhali', nameBengali: 'নোয়াখালী', nameEnglish: 'Noakhali', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 22.8696, lng: 91.0998, fajrOffset: -3, dhuhrOffset: -3, asrOffset: -3, maghribOffset: -3, ishaOffset: -3, countryCode: 'BD' },
  { id: 'lakshmipur', nameBengali: 'লক্ষ্মীপুর', nameEnglish: 'Lakshmipur', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 22.9425, lng: 90.8412, fajrOffset: -2, dhuhrOffset: -2, asrOffset: -2, maghribOffset: -2, ishaOffset: -2, countryCode: 'BD' },
  { id: 'rangamati', nameBengali: 'রাঙ্গামাটি', nameEnglish: 'Rangamati', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 22.7324, lng: 92.2985, fajrOffset: -7, dhuhrOffset: -7, asrOffset: -7, maghribOffset: -7, ishaOffset: -7, countryCode: 'BD' },
  { id: 'bandarban', nameBengali: 'বান্দরবান', nameEnglish: 'Bandarban', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 22.1953, lng: 92.2184, fajrOffset: -7, dhuhrOffset: -7, asrOffset: -7, maghribOffset: -7, ishaOffset: -7, countryCode: 'BD' },
  { id: 'khagrachhari', nameBengali: 'খাগড়াছড়ি', nameEnglish: 'Khagrachhari', divisionId: 'chittagong', divisionBengali: 'চট্টগ্রাম', lat: 23.1193, lng: 91.9847, fajrOffset: -6, dhuhrOffset: -6, asrOffset: -6, maghribOffset: -6, ishaOffset: -6, countryCode: 'BD' },

  // ── রাজশাহী বিভাগ (৮টি জেলা) ──
  { id: 'rajshahi', nameBengali: 'রাজশাহী', nameEnglish: 'Rajshahi', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.3636, lng: 88.6241, fajrOffset: 6, dhuhrOffset: 6, asrOffset: 6, maghribOffset: 6, ishaOffset: 6, countryCode: 'BD' },
  { id: 'bogra', nameBengali: 'বগুড়া', nameEnglish: 'Bogura', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.8465, lng: 89.3777, fajrOffset: 4, dhuhrOffset: 4, asrOffset: 4, maghribOffset: 4, ishaOffset: 4, countryCode: 'BD' },
  { id: 'pabna', nameBengali: 'পাবনা', nameEnglish: 'Pabna', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.0064, lng: 89.2372, fajrOffset: 4, dhuhrOffset: 4, asrOffset: 4, maghribOffset: 4, ishaOffset: 4, countryCode: 'BD' },
  { id: 'sirajganj', nameBengali: 'সিরাজগঞ্জ', nameEnglish: 'Sirajganj', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.4534, lng: 89.7008, fajrOffset: 3, dhuhrOffset: 3, asrOffset: 3, maghribOffset: 3, ishaOffset: 3, countryCode: 'BD' },
  { id: 'naogaon', nameBengali: 'নওগাঁ', nameEnglish: 'Naogaon', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.8103, lng: 88.9419, fajrOffset: 6, dhuhrOffset: 6, asrOffset: 6, maghribOffset: 6, ishaOffset: 6, countryCode: 'BD' },
  { id: 'natore', nameBengali: 'নাটোর', nameEnglish: 'Natore', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.4206, lng: 88.9324, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },
  { id: 'chapainawabganj', nameBengali: 'চাঁপাইনবাবগঞ্জ', nameEnglish: 'Chapainawabganj', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 24.5965, lng: 88.2776, fajrOffset: 8, dhuhrOffset: 8, asrOffset: 8, maghribOffset: 8, ishaOffset: 8, countryCode: 'BD' },
  { id: 'joypurhat', nameBengali: 'জয়পুরহাট', nameEnglish: 'Joypurhat', divisionId: 'rajshahi', divisionBengali: 'রাজশাহী', lat: 25.1017, lng: 89.0277, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },

  // ── খুলনা বিভাগ (১০টি জেলা) ──
  { id: 'khulna', nameBengali: 'খুলনা', nameEnglish: 'Khulna', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 22.8456, lng: 89.5403, fajrOffset: 4, dhuhrOffset: 4, asrOffset: 4, maghribOffset: 4, ishaOffset: 4, countryCode: 'BD' },
  { id: 'jessore', nameBengali: 'যশোর', nameEnglish: 'Jashore', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.1664, lng: 89.2081, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },
  { id: 'satkhira', nameBengali: 'সাতক্ষীরা', nameEnglish: 'Satkhira', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 22.7185, lng: 89.0705, fajrOffset: 6, dhuhrOffset: 6, asrOffset: 6, maghribOffset: 6, ishaOffset: 6, countryCode: 'BD' },
  { id: 'kushtia', nameBengali: 'কুষ্টিয়া', nameEnglish: 'Kushtia', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.9013, lng: 89.1205, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },
  { id: 'jhenaidah', nameBengali: 'ঝিনাইদহ', nameEnglish: 'Jhenaidah', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.5448, lng: 89.1539, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },
  { id: 'chuadanga', nameBengali: 'চুয়াডাঙ্গা', nameEnglish: 'Chuadanga', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.6402, lng: 88.8418, fajrOffset: 6, dhuhrOffset: 6, asrOffset: 6, maghribOffset: 6, ishaOffset: 6, countryCode: 'BD' },
  { id: 'meherpur', nameBengali: 'মেহেরপুর', nameEnglish: 'Meherpur', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.7622, lng: 88.6318, fajrOffset: 7, dhuhrOffset: 7, asrOffset: 7, maghribOffset: 7, ishaOffset: 7, countryCode: 'BD' },
  { id: 'bagerhat', nameBengali: 'বাগেরহাট', nameEnglish: 'Bagerhat', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 22.6516, lng: 89.7859, fajrOffset: 3, dhuhrOffset: 3, asrOffset: 3, maghribOffset: 3, ishaOffset: 3, countryCode: 'BD' },
  { id: 'magura', nameBengali: 'মাগুরা', nameEnglish: 'Magura', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.4873, lng: 89.4199, fajrOffset: 4, dhuhrOffset: 4, asrOffset: 4, maghribOffset: 4, ishaOffset: 4, countryCode: 'BD' },
  { id: 'narail', nameBengali: 'নড়াইল', nameEnglish: 'Narail', divisionId: 'khulna', divisionBengali: 'খুলনা', lat: 23.1725, lng: 89.5127, fajrOffset: 4, dhuhrOffset: 4, asrOffset: 4, maghribOffset: 4, ishaOffset: 4, countryCode: 'BD' },

  // ── বরিশাল বিভাগ (৬টি জেলা) ──
  { id: 'barisal', nameBengali: 'বরিশাল', nameEnglish: 'Barishal', divisionId: 'barisal', divisionBengali: 'বরিশাল', lat: 22.7010, lng: 90.3535, fajrOffset: 1, dhuhrOffset: 1, asrOffset: 1, maghribOffset: 1, ishaOffset: 1, countryCode: 'BD' },
  { id: 'bhola', nameBengali: 'ভোলা', nameEnglish: 'Bhola', divisionId: 'barisal', divisionBengali: 'বরিশাল', lat: 22.6859, lng: 90.6481, fajrOffset: -1, dhuhrOffset: -1, asrOffset: -1, maghribOffset: -1, ishaOffset: -1, countryCode: 'BD' },
  { id: 'patuakhali', nameBengali: 'পটুয়াখালী', nameEnglish: 'Patuakhali', divisionId: 'barisal', divisionBengali: 'বরিশাল', lat: 22.3596, lng: 90.3299, fajrOffset: 1, dhuhrOffset: 1, asrOffset: 1, maghribOffset: 1, ishaOffset: 1, countryCode: 'BD' },
  { id: 'pirojpur', nameBengali: 'পিরোজপুর', nameEnglish: 'Pirojpur', divisionId: 'barisal', divisionBengali: 'বরিশাল', lat: 22.5841, lng: 89.9720, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' },
  { id: 'barguna', nameBengali: 'বরগুনা', nameEnglish: 'Barguna', divisionId: 'barisal', divisionBengali: 'বরিশাল', lat: 22.0953, lng: 90.1121, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' },
  { id: 'jhalokati', nameBengali: 'ঝালকাঠি', nameEnglish: 'Jhalokati', divisionId: 'barisal', divisionBengali: 'বরিশাল', lat: 22.6406, lng: 90.1987, fajrOffset: 1, dhuhrOffset: 1, asrOffset: 1, maghribOffset: 1, ishaOffset: 1, countryCode: 'BD' },

  // ── সিলেট বিভাগ (৪টি জেলা) ──
  { id: 'sylhet', nameBengali: 'সিলেট', nameEnglish: 'Sylhet', divisionId: 'sylhet', divisionBengali: 'সিলেট', lat: 24.8949, lng: 91.8687, fajrOffset: -6, dhuhrOffset: -6, asrOffset: -6, maghribOffset: -6, ishaOffset: -6, countryCode: 'BD' },
  { id: 'moulvibazar', nameBengali: 'মৌলভীবাজার', nameEnglish: 'Moulvibazar', divisionId: 'sylhet', divisionBengali: 'সিলেট', lat: 24.4829, lng: 91.7774, fajrOffset: -5, dhuhrOffset: -5, asrOffset: -5, maghribOffset: -5, ishaOffset: -5, countryCode: 'BD' },
  { id: 'habiganj', nameBengali: 'হবিগঞ্জ', nameEnglish: 'Habiganj', divisionId: 'sylhet', divisionBengali: 'সিলেট', lat: 24.3749, lng: 91.4155, fajrOffset: -4, dhuhrOffset: -4, asrOffset: -4, maghribOffset: -4, ishaOffset: -4, countryCode: 'BD' },
  { id: 'sunamganj', nameBengali: 'সুনামগঞ্জ', nameEnglish: 'Sunamganj', divisionId: 'sylhet', divisionBengali: 'সিলেট', lat: 25.0658, lng: 91.3950, fajrOffset: -4, dhuhrOffset: -4, asrOffset: -4, maghribOffset: -4, ishaOffset: -4, countryCode: 'BD' },

  // ── রংপুর বিভাগ (৮টি জেলা) ──
  { id: 'rangpur', nameBengali: 'রংপুর', nameEnglish: 'Rangpur', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 25.7439, lng: 89.2752, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },
  { id: 'dinajpur', nameBengali: 'দিনাজপুর', nameEnglish: 'Dinajpur', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 25.6217, lng: 88.6355, fajrOffset: 7, dhuhrOffset: 7, asrOffset: 7, maghribOffset: 7, ishaOffset: 7, countryCode: 'BD' },
  { id: 'gaibandha', nameBengali: 'গাইবান্ধা', nameEnglish: 'Gaibandha', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 25.3288, lng: 89.5407, fajrOffset: 4, dhuhrOffset: 4, asrOffset: 4, maghribOffset: 4, ishaOffset: 4, countryCode: 'BD' },
  { id: 'kurigram', nameBengali: 'কুড়িগ্রাম', nameEnglish: 'Kurigram', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 25.8054, lng: 89.6362, fajrOffset: 3, dhuhrOffset: 3, asrOffset: 3, maghribOffset: 3, ishaOffset: 3, countryCode: 'BD' },
  { id: 'lalmonirhat', nameBengali: 'লালমনিরহাট', nameEnglish: 'Lalmonirhat', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 25.9923, lng: 89.2847, fajrOffset: 5, dhuhrOffset: 5, asrOffset: 5, maghribOffset: 5, ishaOffset: 5, countryCode: 'BD' },
  { id: 'nilphamari', nameBengali: 'নীলফামারী', nameEnglish: 'Nilphamari', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 25.9318, lng: 88.8560, fajrOffset: 6, dhuhrOffset: 6, asrOffset: 6, maghribOffset: 6, ishaOffset: 6, countryCode: 'BD' },
  { id: 'panchagarh', nameBengali: 'পঞ্চগড়', nameEnglish: 'Panchagarh', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 26.3411, lng: 88.5542, fajrOffset: 8, dhuhrOffset: 8, asrOffset: 8, maghribOffset: 8, ishaOffset: 8, countryCode: 'BD' },
  { id: 'thakurgaon', nameBengali: 'ঠাকুরগাঁও', nameEnglish: 'Thakurgaon', divisionId: 'rangpur', divisionBengali: 'রংপুর', lat: 26.0337, lng: 88.4617, fajrOffset: 8, dhuhrOffset: 8, asrOffset: 8, maghribOffset: 8, ishaOffset: 8, countryCode: 'BD' },

  // ── ময়মনসিংহ বিভাগ (৪টি জেলা) ──
  { id: 'mymensingh', nameBengali: 'ময়মনসিংহ', nameEnglish: 'Mymensingh', divisionId: 'mymensingh', divisionBengali: 'ময়মনসিংহ', lat: 24.7471, lng: 90.4203, fajrOffset: 1, dhuhrOffset: 1, asrOffset: 1, maghribOffset: 1, ishaOffset: 1, countryCode: 'BD' },
  { id: 'jamalpur', nameBengali: 'জামালপুর', nameEnglish: 'Jamalpur', divisionId: 'mymensingh', divisionBengali: 'ময়মনসিংহ', lat: 24.9375, lng: 89.9378, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' },
  { id: 'netrokona', nameBengali: 'নেত্রকোণা', nameEnglish: 'Netrokona', divisionId: 'mymensingh', divisionBengali: 'ময়মনসিংহ', lat: 24.8709, lng: 90.7279, fajrOffset: -1, dhuhrOffset: -1, asrOffset: -1, maghribOffset: -1, ishaOffset: -1, countryCode: 'BD' },
  { id: 'sherpur', nameBengali: 'শেরপুর', nameEnglish: 'Sherpur', divisionId: 'mymensingh', divisionBengali: 'ময়মনসিংহ', lat: 25.0205, lng: 90.0153, fajrOffset: 2, dhuhrOffset: 2, asrOffset: 2, maghribOffset: 2, ishaOffset: 2, countryCode: 'BD' }
];

// আন্তর্জাতিক প্রধান ইসলামিক শহরসমূহ (সৌদি আরব, সংযুক্ত আরব আমিরাত, কাতার, কুয়েত, ওমান, যুক্তরাজ্য, ভারত, পাকিস্তান, যুক্তরাষ্ট্র)
export const INTERNATIONAL_LOCATIONS: LocationDistrict[] = [
  // সৌদি আরব (Saudi Arabia)
  { id: 'makkah', nameBengali: 'মক্কা মুকাররমা', nameEnglish: 'Makkah', divisionId: 'saudi', divisionBengali: 'মক্কা প্রদেশ', lat: 21.4225, lng: 39.8262, fajrOffset: -160, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'SA' },
  { id: 'madinah', nameBengali: 'মদীনা মুনাওয়ারা', nameEnglish: 'Madinah', divisionId: 'saudi', divisionBengali: 'মদীনা প্রদেশ', lat: 24.5247, lng: 39.5692, fajrOffset: -160, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'SA' },
  { id: 'riyadh', nameBengali: 'রিয়াদ', nameEnglish: 'Riyadh', divisionId: 'saudi', divisionBengali: 'রিয়াদ প্রদেশ', lat: 24.7136, lng: 46.6753, fajrOffset: -170, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'SA' },
  { id: 'jeddah', nameBengali: 'জেদ্দা', nameEnglish: 'Jeddah', divisionId: 'saudi', divisionBengali: 'মক্কা প্রদেশ', lat: 21.5433, lng: 39.1728, fajrOffset: -160, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'SA' },
  { id: 'dammam', nameBengali: 'দাম্মাম', nameEnglish: 'Dammam', divisionId: 'saudi', divisionBengali: 'পূর্বাঞ্চলীয় প্রদেশ', lat: 26.4207, lng: 50.0888, fajrOffset: -175, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'SA' },

  // সংযুক্ত আরব আমিরাত (United Arab Emirates)
  { id: 'dubai', nameBengali: 'দুবাই', nameEnglish: 'Dubai', divisionId: 'uae', divisionBengali: 'দুবাই আমিরাত', lat: 25.2048, lng: 55.2708, fajrOffset: -115, dhuhrOffset: -120, asrOffset: -120, maghribOffset: -120, ishaOffset: -120, countryCode: 'AE' },
  { id: 'abudhabi', nameBengali: 'আবু ধাবি', nameEnglish: 'Abu Dhabi', divisionId: 'uae', divisionBengali: 'আবু ধাবি আমিরাত', lat: 24.4539, lng: 54.3773, fajrOffset: -118, dhuhrOffset: -120, asrOffset: -120, maghribOffset: -120, ishaOffset: -120, countryCode: 'AE' },
  { id: 'sharjah', nameBengali: 'শারজাহ', nameEnglish: 'Sharjah', divisionId: 'uae', divisionBengali: 'শারজাহ আমিরাত', lat: 25.3463, lng: 55.4209, fajrOffset: -115, dhuhrOffset: -120, asrOffset: -120, maghribOffset: -120, ishaOffset: -120, countryCode: 'AE' },

  // কাতার (Qatar)
  { id: 'doha', nameBengali: 'দোহা', nameEnglish: 'Doha', divisionId: 'qatar', divisionBengali: 'দোহা মিউনিসিপ্যালিটি', lat: 25.2854, lng: 51.5310, fajrOffset: -150, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'QA' },

  // কুয়েত (Kuwait)
  { id: 'kuwaitcity', nameBengali: 'কুয়েত সিটি', nameEnglish: 'Kuwait City', divisionId: 'kuwait', divisionBengali: 'আল আসিমেহ', lat: 29.3759, lng: 47.9774, fajrOffset: -155, dhuhrOffset: -180, asrOffset: -180, maghribOffset: -180, ishaOffset: -180, countryCode: 'KW' },

  // ওমান (Oman)
  { id: 'muscat', nameBengali: 'মাস্কাট', nameEnglish: 'Muscat', divisionId: 'oman', divisionBengali: 'মাস্কাট গভর্নেট', lat: 23.5880, lng: 58.3829, fajrOffset: -110, dhuhrOffset: -120, asrOffset: -120, maghribOffset: -120, ishaOffset: -120, countryCode: 'OM' },

  // যুক্তরাজ্য (United Kingdom)
  { id: 'london', nameBengali: 'লন্ডন', nameEnglish: 'London', divisionId: 'uk', divisionBengali: 'গ্রেটার লন্ডন', lat: 51.5074, lng: -0.1278, fajrOffset: -340, dhuhrOffset: -360, asrOffset: -360, maghribOffset: -360, ishaOffset: -360, countryCode: 'GB' },
  { id: 'birmingham', nameBengali: 'বার্মিংহাম', nameEnglish: 'Birmingham', divisionId: 'uk', divisionBengali: 'ওয়েস্ট মিডল্যান্ডস', lat: 52.4862, lng: -1.8904, fajrOffset: -345, dhuhrOffset: -360, asrOffset: -360, maghribOffset: -360, ishaOffset: -360, countryCode: 'GB' },

  // যুক্তরাষ্ট্র (United States)
  { id: 'newyork', nameBengali: 'নিউ ইয়র্ক', nameEnglish: 'New York', divisionId: 'usa', divisionBengali: 'নিউ ইয়র্ক স্টেট', lat: 40.7128, lng: -74.0060, fajrOffset: -650, dhuhrOffset: -660, asrOffset: -660, maghribOffset: -660, ishaOffset: -660, countryCode: 'US' },

  // ভারত (India)
  { id: 'kolkata', nameBengali: 'কলকাতা', nameEnglish: 'Kolkata', divisionId: 'india', divisionBengali: 'পশ্চিমবঙ্গ', lat: 22.5726, lng: 88.3639, fajrOffset: 9, dhuhrOffset: 9, asrOffset: 9, maghribOffset: 9, ishaOffset: 9, countryCode: 'IN' },
  { id: 'delhi', nameBengali: 'দিল্লি', nameEnglish: 'Delhi', divisionId: 'india', divisionBengali: 'দিল্লি এনসিআর', lat: 28.7041, lng: 77.1025, fajrOffset: 32, dhuhrOffset: 30, asrOffset: 30, maghribOffset: 30, ishaOffset: 30, countryCode: 'IN' },
  { id: 'mumbai', nameBengali: 'মুম্বাই', nameEnglish: 'Mumbai', divisionId: 'india', divisionBengali: 'মহারাষ্ট্র', lat: 19.0760, lng: 72.8777, fajrOffset: 38, dhuhrOffset: 30, asrOffset: 30, maghribOffset: 30, ishaOffset: 30, countryCode: 'IN' },

  // মালয়েশিয়া (Malaysia)
  { id: 'kualalumpur', nameBengali: 'কুয়ালালামপুর', nameEnglish: 'Kuala Lumpur', divisionId: 'malaysia', divisionBengali: 'ফেডারেল টেরিটরি', lat: 3.1390, lng: 101.6869, fajrOffset: 120, dhuhrOffset: 120, asrOffset: 120, maghribOffset: 120, ishaOffset: 120, countryCode: 'MY' }
];

export const COUNTRIES: Country[] = [
  {
    code: 'BD',
    nameBengali: 'বাংলাদেশ (৬৪ জেলা)',
    nameEnglish: 'Bangladesh',
    flag: '🇧🇩',
    divisions: BANGLADESH_DIVISIONS,
    districts: BANGLADESH_64_DISTRICTS
  },
  {
    code: 'SA',
    nameBengali: 'সৌদি আরব (মক্কা, মদীনা, রিয়াদ)',
    nameEnglish: 'Saudi Arabia',
    flag: '🇸🇦',
    divisions: [
      { id: 'saudi', nameBengali: 'সৌদি আরব প্রদেশসমূহ', nameEnglish: 'Saudi Provinces' }
    ],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'SA')
  },
  {
    code: 'AE',
    nameBengali: 'সংযুক্ত আরব আমিরাত (দুবাই, আবুধাবি)',
    nameEnglish: 'United Arab Emirates',
    flag: '🇦🇪',
    divisions: [
      { id: 'uae', nameBengali: 'আমিরাত অঞ্চল', nameEnglish: 'Emirates' }
    ],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'AE')
  },
  {
    code: 'QA',
    nameBengali: 'কাতার (দোহা)',
    nameEnglish: 'Qatar',
    flag: '🇶🇦',
    divisions: [{ id: 'qatar', nameBengali: 'কাতার মিউনিসিপ্যালিটি', nameEnglish: 'Qatar Municipalities' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'QA')
  },
  {
    code: 'KW',
    nameBengali: 'কুয়েত (কুয়েত সিটি)',
    nameEnglish: 'Kuwait',
    flag: '🇰🇼',
    divisions: [{ id: 'kuwait', nameBengali: 'কুয়েত অঞ্চল', nameEnglish: 'Kuwait Regions' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'KW')
  },
  {
    code: 'OM',
    nameBengali: 'ওমান (মাস্কাট)',
    nameEnglish: 'Oman',
    flag: '🇴🇲',
    divisions: [{ id: 'oman', nameBengali: 'ওমান গভর্নেট', nameEnglish: 'Oman Governorates' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'OM')
  },
  {
    code: 'GB',
    nameBengali: 'যুক্তরাজ্য (লন্ডন, বার্মিংহাম)',
    nameEnglish: 'United Kingdom',
    flag: '🇬🇧',
    divisions: [{ id: 'uk', nameBengali: 'যুক্তরাজ্য অঞ্চল', nameEnglish: 'UK Regions' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'GB')
  },
  {
    code: 'US',
    nameBengali: 'যুক্তরাষ্ট্র (নিউ ইয়র্ক)',
    nameEnglish: 'United States',
    flag: '🇺🇸',
    divisions: [{ id: 'usa', nameBengali: 'ইউএস স্টেট', nameEnglish: 'US States' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'US')
  },
  {
    code: 'IN',
    nameBengali: 'ভারত (কলকাতা, দিল্লি, মুম্বাই)',
    nameEnglish: 'India',
    flag: '🇮🇳',
    divisions: [{ id: 'india', nameBengali: 'ভারতীয় রাজ্যসমূহ', nameEnglish: 'Indian States' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'IN')
  },
  {
    code: 'MY',
    nameBengali: 'মালয়েশিয়া (কুয়ালালামপুর)',
    nameEnglish: 'Malaysia',
    flag: '🇲🇾',
    divisions: [{ id: 'malaysia', nameBengali: 'মালয়েশিয়া প্রদেশ', nameEnglish: 'Malaysia States' }],
    districts: INTERNATIONAL_LOCATIONS.filter(l => l.countryCode === 'MY')
  }
];

// Helper to retrieve any location district by ID
export const ALL_LOCATIONS_MAP: Record<string, LocationDistrict> = [
  ...BANGLADESH_64_DISTRICTS,
  ...INTERNATIONAL_LOCATIONS
].reduce((acc, loc) => {
  acc[loc.id] = loc;
  return acc;
}, {} as Record<string, LocationDistrict>);

export const getLocationById = (id: string): LocationDistrict => {
  return ALL_LOCATIONS_MAP[id] || ALL_LOCATIONS_MAP['dhaka'];
};
