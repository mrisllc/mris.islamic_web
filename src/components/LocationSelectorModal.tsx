import React, { useState, useMemo } from 'react';
import { 
  X, 
  MapPin, 
  Search, 
  Globe, 
  Check, 
  Building2, 
  Navigation,
  Info
} from 'lucide-react';
import { COUNTRIES, LocationDistrict, ALL_LOCATIONS_MAP, BANGLADESH_64_DISTRICTS } from '../data/locationData';

interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity: string;
  onSelectCity: (cityId: string) => void;
  darkMode: boolean;
}

export const LocationSelectorModal: React.FC<LocationSelectorModalProps> = ({
  isOpen,
  onClose,
  selectedCity,
  onSelectCity,
  darkMode
}) => {
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(() => {
    const currentLoc = ALL_LOCATIONS_MAP[selectedCity];
    return currentLoc ? currentLoc.countryCode : 'BD';
  });

  const [selectedDivisionId, setSelectedDivisionId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'bd' | 'global'>('bd');
  const [gpsError, setGpsError] = useState<string | null>(null);

  const activeCountry = useMemo(() => {
    return COUNTRIES.find(c => c.code === selectedCountryCode) || COUNTRIES[0];
  }, [selectedCountryCode]);

  // Current active selected district
  const currentDistrict = ALL_LOCATIONS_MAP[selectedCity] || ALL_LOCATIONS_MAP['dhaka'];

  // Filtered districts list
  const filteredDistricts = useMemo(() => {
    let list: LocationDistrict[] = [];

    if (activeTab === 'bd') {
      list = BANGLADESH_64_DISTRICTS;
      if (selectedDivisionId !== 'all') {
        list = list.filter(d => d.divisionId === selectedDivisionId);
      }
    } else {
      // Global tab
      list = activeCountry.districts;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      // If searching, search across all available locations
      const pool = activeTab === 'bd' ? BANGLADESH_64_DISTRICTS : Object.values(ALL_LOCATIONS_MAP);
      return pool.filter(d => 
        d.nameBengali.toLowerCase().includes(q) ||
        d.nameEnglish.toLowerCase().includes(q) ||
        d.divisionBengali.toLowerCase().includes(q)
      );
    }

    return list;
  }, [activeTab, selectedDivisionId, activeCountry, searchQuery]);

  if (!isOpen) return null;

  const handleSelect = (dist: LocationDistrict) => {
    onSelectCity(dist.id);
    onClose();
  };

  // Quick auto-locate by browser geolocation (finding closest district)
  const handleAutoLocate = () => {
    setGpsError(null);
    if (!navigator.geolocation) {
      setGpsError('আপনার ব্রাউজারে লোকেশন সাপোর্ট নেই');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const userLat = pos.coords.latitude;
        const userLng = pos.coords.longitude;

        let closestDist = BANGLADESH_64_DISTRICTS[0];
        let minDistance = Infinity;

        // Compare against all locations
        Object.values(ALL_LOCATIONS_MAP).forEach((dist) => {
          const dLat = dist.lat - userLat;
          const dLng = dist.lng - userLng;
          const distSq = dLat * dLat + dLng * dLng;
          if (distSq < minDistance) {
            minDistance = distSq;
            closestDist = dist;
          }
        });

        onSelectCity(closestDist.id);
        onClose();
      },
      () => {
        setGpsError('লোকেশন অনুমতি পাওয়া যায়নি। তালিকা থেকে আপনার জেলা নির্বাচন করুন।');
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[92vh] transition-colors ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
        }`}
      >
        {/* Top Header */}
        <div className={`p-4 sm:p-5 border-b flex items-center justify-between ${
          darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-emerald-800 text-white border-emerald-700'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
              <Globe className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold flex items-center gap-2">
                দেশ, বিভাগ ও জেলা নির্বাচন
              </h3>
              <p className="text-xs text-emerald-200/90">
                সঠিক ভৌগোলিক অবস্থান ও নিখুঁত নামাজের ওয়াক্ত
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active Location Banner */}
        <div className={`p-3.5 px-5 text-xs flex flex-wrap items-center justify-between gap-2 border-b ${
          darkMode ? 'bg-emerald-950/40 border-slate-800 text-emerald-300' : 'bg-emerald-50 border-emerald-100 text-emerald-900'
        }`}>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              বর্তমান নির্বাচিত অবস্থান: <strong className="text-emerald-700 dark:text-emerald-300 font-bold">{currentDistrict.nameBengali}</strong> ({currentDistrict.divisionBengali})
            </span>
          </div>

          <button
            onClick={handleAutoLocate}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all cursor-pointer text-[11px] shadow-xs"
          >
            <Navigation className="w-3 h-3" />
            <span>অটো-লোকেশন</span>
          </button>
        </div>

        {gpsError && (
          <div className="px-5 py-2 text-xs bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-b border-rose-200 dark:border-rose-900">
            {gpsError}
          </div>
        )}

        {/* Search Bar */}
        <div className="p-4 border-b space-y-3 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="জেলা, বিভাগ বা দেশের নাম লিখে দ্রুত খুঁজুন (যেমন: কুমিল্লা, সিলেট, মক্কা, দুবাই)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs sm:text-sm border focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Main Tab Toggle (বাংলাদেশ ৬৪ জেলা vs আন্তর্জাতিক) */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                setActiveTab('bd');
                setSelectedCountryCode('BD');
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
                activeTab === 'bd'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <span>🇧🇩 বাংলাদেশ (৮ বিভাগ ও ৬৪ জেলা)</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('global');
                if (selectedCountryCode === 'BD') setSelectedCountryCode('SA');
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
                activeTab === 'global'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>আন্তর্জাতিক ও প্রবাসী শহর</span>
            </button>
          </div>

          {/* Sub Filter: Division Pills for Bangladesh OR Country Selector for International */}
          {activeTab === 'bd' ? (
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={() => setSelectedDivisionId('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
                  selectedDivisionId === 'all'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                সকল বিভাগ (৬৪ জেলা)
              </button>
              {COUNTRIES[0].divisions.map((div) => (
                <button
                  key={div.id}
                  onClick={() => setSelectedDivisionId(div.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
                    selectedDivisionId === div.id
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  {div.nameBengali}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {COUNTRIES.filter(c => c.code !== 'BD').map((country) => (
                <button
                  key={country.code}
                  onClick={() => setSelectedCountryCode(country.code)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer flex items-center gap-1.5 ${
                    selectedCountryCode === country.code
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <span>{country.flag}</span>
                  <span>{country.nameBengali.split(' (')[0]}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Districts Grid List */}
        <div className="p-4 overflow-y-auto flex-1 max-h-[50vh] space-y-2">
          {filteredDistricts.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <Building2 className="w-8 h-8 mx-auto text-slate-500 opacity-50" />
              <p className="text-sm font-medium">কোনো জেলা বা শহর পাওয়া যায়নি</p>
              <p className="text-xs">বানান সঠিক করে পুনরায় অনুসন্ধান করুন</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredDistricts.map((dist) => {
                const isSelected = selectedCity === dist.id;
                const offsetText = dist.fajrOffset === 0 
                  ? 'মানক সময় (০ মি.)' 
                  : dist.fajrOffset > 0 
                    ? `+${dist.fajrOffset} মি.` 
                    : `${dist.fajrOffset} মি.`;

                return (
                  <button
                    key={dist.id}
                    id={`district-btn-${dist.id}`}
                    onClick={() => handleSelect(dist)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/60 ring-2 ring-emerald-500/20 shadow-xs'
                        : darkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-slate-50 border-slate-200 hover:border-emerald-300 hover:bg-white'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${
                          isSelected 
                            ? 'text-emerald-700 dark:text-emerald-300' 
                            : darkMode ? 'text-slate-100' : 'text-slate-800'
                        }`}>
                          {dist.nameBengali}
                        </span>
                        <span className="text-[11px] text-slate-400">({dist.nameEnglish})</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>{dist.divisionBengali}</span>
                        <span>•</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">অফসেট: {offsetText}</span>
                      </div>
                    </div>

                    <div className="shrink-0 pl-2">
                      {isSelected ? (
                        <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400">
                          নির্বাচন
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className={`p-3.5 px-5 border-t text-[11px] flex items-center justify-between text-slate-400 ${
          darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'
        }`}>
          <span className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-emerald-600" />
            ইসলামিক ফাউন্ডেশন ও আন্তর্জাতিক অ্যাস্ট্রোনমিক্যাল ফর্মুলা অনুসারে ওয়াক্তের সময় সমন্বয় করা হয়।
          </span>
          <button
            onClick={onClose}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
