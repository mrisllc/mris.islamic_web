import { LocationDistrict, ALL_LOCATIONS_MAP, getLocationById } from '../data/locationData';

export type AsrMethod = 'hanafi' | 'shafi';

export interface CityConfig {
  name: string;
  nameBengali: string;
  lat: number;
  lng: number;
  fajrOffset: number;
  dhuhrOffset: number;
  asrOffset: number;
  maghribOffset: number;
  ishaOffset: number;
}

export const SUPPORTED_CITIES: Record<string, CityConfig> = Object.entries(ALL_LOCATIONS_MAP).reduce((acc, [key, loc]) => {
  acc[key] = {
    name: loc.nameEnglish,
    nameBengali: loc.nameBengali,
    lat: loc.lat,
    lng: loc.lng,
    fajrOffset: loc.fajrOffset,
    dhuhrOffset: loc.dhuhrOffset,
    asrOffset: loc.asrOffset,
    maghribOffset: loc.maghribOffset,
    ishaOffset: loc.ishaOffset
  };
  return acc;
}, {} as Record<string, CityConfig>);

const COUNTRY_TIMEZONES: Record<string, { tz: string; defaultOffsetHours: number }> = {
  BD: { tz: 'Asia/Dhaka', defaultOffsetHours: 6 },
  SA: { tz: 'Asia/Riyadh', defaultOffsetHours: 3 },
  AE: { tz: 'Asia/Dubai', defaultOffsetHours: 4 },
  QA: { tz: 'Asia/Qatar', defaultOffsetHours: 3 },
  KW: { tz: 'Asia/Kuwait', defaultOffsetHours: 3 },
  OM: { tz: 'Asia/Muscat', defaultOffsetHours: 4 },
  GB: { tz: 'Europe/London', defaultOffsetHours: 0 },
  US: { tz: 'America/New_York', defaultOffsetHours: -5 },
  IN: { tz: 'Asia/Kolkata', defaultOffsetHours: 5.5 },
  MY: { tz: 'Asia/Kuala_Lumpur', defaultOffsetHours: 8 }
};

export const toBengaliDigits = (numStr: string | number): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(numStr).replace(/[0-9]/g, (w) => bnDigits[+w]);
};

const HIJRI_MONTHS_BN = [
  'মুহাররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি',
  'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান',
  'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ্জ'
];

export const getHijriDate = (): string => {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    }).formatToParts(new Date());

    const dayVal = Number(parts.find((p) => p.type === 'day')?.value || 1);
    const monthVal = Number(parts.find((p) => p.type === 'month')?.value || 1);
    const yearVal = Number(parts.find((p) => p.type === 'year')?.value || 1448);

    const monthName = HIJRI_MONTHS_BN[(monthVal - 1 + 12) % 12] || HIJRI_MONTHS_BN[0];
    return `${toBengaliDigits(dayVal)} ${monthName}, ${toBengaliDigits(yearVal)} হিজরি`;
  } catch {
    return `${toBengaliDigits(1)} রজব, ${toBengaliDigits(1448)} হিজরি`;
  }
};

const getZonedDateParts = (date: Date, timeZone: string, fallbackOffsetHours: number) => {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(date);

    const year = Number(parts.find((p) => p.type === 'year')?.value);
    const month = Number(parts.find((p) => p.type === 'month')?.value);
    const day = Number(parts.find((p) => p.type === 'day')?.value);
    let hour = Number(parts.find((p) => p.type === 'hour')?.value);
    if (hour === 24) hour = 0;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value);

    const utcMs = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes());
    const localAsUtcMs = Date.UTC(year, month - 1, day, hour, minute);
    const tzOffsetHours = Math.round(((localAsUtcMs - utcMs) / 3600000) * 4) / 4;

    return { year, month, day, currentMinutes: hour * 60 + minute, tzOffsetHours };
  } catch {
    const localMs = date.getTime() + fallbackOffsetHours * 3600000;
    const d = new Date(localMs);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      currentMinutes: d.getUTCHours() * 60 + d.getUTCMinutes(),
      tzOffsetHours: fallbackOffsetHours
    };
  }
};

const degToRad = (d: number) => (d * Math.PI) / 180;
const radToDeg = (r: number) => (r * 180) / Math.PI;

const computeSolarTimes = (year: number, month: number, day: number, lat: number, lng: number, tzOffsetHours: number, hanafiAsr: boolean) => {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;

  const d = jd - 2451545.0;
  const g = (357.529 + 0.98560028 * d) % 360;
  const q = (280.459 + 0.98564736 * d) % 360;
  const L = (q + 1.915 * Math.sin(degToRad(g)) + 0.020 * Math.sin(degToRad(2 * g))) % 360;
  const e = 23.439 - 0.00000036 * d;

  const ra = radToDeg(Math.atan2(Math.cos(degToRad(e)) * Math.sin(degToRad(L)), Math.cos(degToRad(L)))) / 15;
  const decl = radToDeg(Math.asin(Math.sin(degToRad(e)) * Math.sin(degToRad(L))));
  const eqt = q / 15 - ((ra + 24) % 24);
  const eqtFixed = eqt > 12 ? eqt - 24 : eqt < -12 ? eqt + 24 : eqt;

  const solarNoon = 12 + tzOffsetHours - lng / 15 - eqtFixed;

  const hourAngleForAngle = (angle: number) => {
    const cosH =
      (Math.sin(degToRad(angle)) - Math.sin(degToRad(lat)) * Math.sin(degToRad(decl))) /
      (Math.cos(degToRad(lat)) * Math.cos(degToRad(decl)));
    const clamped = Math.max(-0.999, Math.min(0.999, cosH));
    return radToDeg(Math.acos(clamped)) / 15;
  };

  const fajrAngle = -18;
  const ishaAngle = -18;
  const sunHorizon = -0.833;
  const shadowFactor = hanafiAsr ? 2 : 1;
  const asrAlt = radToDeg(Math.atan(1 / (shadowFactor + Math.tan(Math.abs(degToRad(lat - decl))))));

  const fajrHours = solarNoon - hourAngleForAngle(fajrAngle);
  const sunriseHours = solarNoon - hourAngleForAngle(sunHorizon);
  const dhuhrHours = solarNoon + 2 / 60;
  const asrHours = solarNoon + hourAngleForAngle(asrAlt);
  const maghribHours = solarNoon + hourAngleForAngle(sunHorizon) + 1 / 60;
  const ishaHours = solarNoon + hourAngleForAngle(ishaAngle);

  const toMinutes = (hrs: number) => {
    let mins = Math.round(hrs * 60);
    mins = ((mins % 1440) + 1440) % 1440;
    return mins;
  };

  return {
    fajr: toMinutes(fajrHours),
    sunrise: toMinutes(sunriseHours),
    dhuhr: toMinutes(dhuhrHours),
    asr: toMinutes(asrHours),
    maghrib: toMinutes(maghribHours),
    isha: toMinutes(ishaHours)
  };
};

export const formatMinutesBn = (totalMinutes: number): string => {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const displayM = m < 10 ? `0${m}` : `${m}`;
  return `${toBengaliDigits(displayH)}:${toBengaliDigits(displayM)} ${period}`;
};

export const getPrayerTimes = (cityKey: string = 'dhaka', asrMethod: AsrMethod = 'hanafi') => {
  const location: LocationDistrict = getLocationById(cityKey);
  const tzInfo = COUNTRY_TIMEZONES[location.countryCode] || COUNTRY_TIMEZONES.BD;
  const now = new Date();
  const { year, month, day, currentMinutes, tzOffsetHours } = getZonedDateParts(
    now,
    tzInfo.tz,
    tzInfo.defaultOffsetHours
  );

  const hanafiAsr = asrMethod === 'hanafi';
  const solar = computeSolarTimes(year, month, day, location.lat, location.lng, tzOffsetHours, hanafiAsr);

  const baseTimes = [
    { key: 'fajr', name: 'ফজর', totalMinutes: solar.fajr },
    { key: 'sunrise', name: 'সূর্যোদয়', totalMinutes: solar.sunrise },
    { key: 'dhuhr', name: 'যোহর', totalMinutes: solar.dhuhr },
    { key: 'asr', name: 'আসর', totalMinutes: solar.asr },
    { key: 'maghrib', name: 'মাগরিব', totalMinutes: solar.maghrib },
    { key: 'isha', name: 'এশা', totalMinutes: solar.isha }
  ];

  const formattedTimes = baseTimes.map((item) => ({
    key: item.key,
    name: item.name,
    totalMinutes: item.totalMinutes,
    formatted: formatMinutesBn(item.totalMinutes),
    isPassed: item.totalMinutes <= currentMinutes
  }));

  const prayersOnly = formattedTimes.filter((t) => t.key !== 'sunrise');
  let nextPrayer = prayersOnly.find((t) => t.totalMinutes > currentMinutes);

  let minutesRemaining = 0;
  if (nextPrayer) {
    minutesRemaining = nextPrayer.totalMinutes - currentMinutes;
  } else {
    nextPrayer = prayersOnly[0];
    minutesRemaining = 1440 - currentMinutes + nextPrayer.totalMinutes;
  }

  const remainingH = Math.floor(minutesRemaining / 60);
  const remainingM = minutesRemaining % 60;
  const countdown =
    remainingH > 0
      ? `${toBengaliDigits(remainingH)} ঘণ্টা ${toBengaliDigits(remainingM)} মিনিট`
      : `${toBengaliDigits(remainingM)} মিনিট`;

  const sehriTotal = (solar.fajr - 5 + 1440) % 1440;
  const nightDuration = (solar.fajr + 1440 - solar.maghrib) % 1440;
  const tahajjudStart = (solar.fajr - Math.round(nightDuration / 3) + 1440) % 1440;
  const ishraqStart = (solar.sunrise + 15) % 1440;
  const zawalStart = (solar.dhuhr - 10 + 1440) % 1440;
  const sunsetProhibitedStart = (solar.maghrib - 15 + 1440) % 1440;

  return {
    cityName: location.nameBengali,
    cityNameEnglish: location.nameEnglish,
    divisionName: location.divisionBengali,
    countryCode: location.countryCode,
    times: formattedTimes,
    nextPrayer,
    countdown,
    sehriTime: formatMinutesBn(sehriTotal),
    iftarTime: formatMinutesBn(solar.maghrib),
    naflTimes: {
      tahajjud: `${formatMinutesBn(tahajjudStart)} – ${formatMinutesBn(sehriTotal)}`,
      ishraq: `${formatMinutesBn(ishraqStart)} – ${formatMinutesBn(zawalStart)}`
    },
    prohibitedTimes: [
      { label: 'সূর্যোদয়কালীন', range: `${formatMinutesBn(solar.sunrise)} – ${formatMinutesBn(ishraqStart)}` },
      { label: 'মধ্যদুপুর (জাওয়াল)', range: `${formatMinutesBn(zawalStart)} – ${formatMinutesBn(solar.dhuhr)}` },
      { label: 'সূর্যাস্তকালীন', range: `${formatMinutesBn(sunsetProhibitedStart)} – ${formatMinutesBn(solar.maghrib)}` }
    ],
    lat: location.lat,
    lng: location.lng
  };
};

export const shiftTimeStringBn = (timeStrBn: string, offsetMinutes: number): string => {
  if (!offsetMinutes) return timeStrBn;
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const enStr = timeStrBn.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));
  const match = enStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return timeStrBn;

  let h = Number(match[1]);
  const m = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;

  return formatMinutesBn(h * 60 + m + offsetMinutes);
};

export const getQiblaDirection = (lat: number = 23.8103, lng: number = 90.4125): number => {
  const kaabaLat = 21.4225 * (Math.PI / 180);
  const kaabaLng = 39.8262 * (Math.PI / 180);

  const userLat = lat * (Math.PI / 180);
  const userLng = lng * (Math.PI / 180);

  const deltaLng = kaabaLng - userLng;

  const y = Math.sin(deltaLng);
  const x = Math.cos(userLat) * Math.tan(kaabaLat) - Math.sin(userLat) * Math.cos(deltaLng);

  let qiblaAngle = Math.atan2(y, x) * (180 / Math.PI);
  qiblaAngle = (qiblaAngle + 360) % 360;

  return Math.round(qiblaAngle);
};
