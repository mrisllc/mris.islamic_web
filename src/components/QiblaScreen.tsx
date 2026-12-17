import React, { useState, useEffect } from 'react';
import { Compass, MapPin, Info } from 'lucide-react';
import { getLocationById } from '../data/locationData';
import { getQiblaDirection, toBengaliDigits } from '../utils/prayerCalculator';
import { LocationSelectorModal } from './LocationSelectorModal';

interface QiblaScreenProps {
  darkMode: boolean;
  selectedCity: string;
  onSelectCity?: (city: string) => void;
}

export const QiblaScreen: React.FC<QiblaScreenProps> = ({
  darkMode,
  selectedCity,
  onSelectCity
}) => {
  const [locationModalOpen, setLocationModalOpen] = useState<boolean>(false);
  const location = getLocationById(selectedCity);
  const qiblaAngle = getQiblaDirection(location.lat, location.lng);

  const [deviceHeading, setDeviceHeading] = useState<number>(0);
  const [hasCompassSupport, setHasCompassSupport] = useState<boolean>(false);
  const [needsPermission, setNeedsPermission] = useState<boolean>(false);
  const [permissionDenied, setPermissionDenied] = useState<boolean>(false);

  useEffect(() => {
    const DeviceOrientationCtor = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    if (typeof DeviceOrientationCtor?.requestPermission === 'function') {
      setNeedsPermission(true);
      return;
    }

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const webkitHeading = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof webkitHeading === 'number' && !Number.isNaN(webkitHeading)) {
        setHasCompassSupport(true);
        setDeviceHeading(webkitHeading);
      } else if (e.alpha !== null) {
        setHasCompassSupport(true);
        const heading = e.absolute ? (360 - e.alpha) % 360 : e.alpha;
        setDeviceHeading(heading);
      }
    };

    window.addEventListener('deviceorientationabsolute' as keyof WindowEventMap, handleOrientation as EventListener);
    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientationabsolute' as keyof WindowEventMap, handleOrientation as EventListener);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const handleRequestCompassPermission = async () => {
    try {
      const DeviceOrientationCtor = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof DeviceOrientationCtor?.requestPermission === 'function') {
        const res = await DeviceOrientationCtor.requestPermission();
        if (res === 'granted') {
          setNeedsPermission(false);
          setPermissionDenied(false);
          const handleOrientation = (e: DeviceOrientationEvent) => {
            const webkitHeading = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
            if (typeof webkitHeading === 'number' && !Number.isNaN(webkitHeading)) {
              setHasCompassSupport(true);
              setDeviceHeading(webkitHeading);
            } else if (e.alpha !== null) {
              setHasCompassSupport(true);
              setDeviceHeading((360 - e.alpha) % 360);
            }
          };
          window.addEventListener('deviceorientation', handleOrientation);
        } else {
          setPermissionDenied(true);
        }
      }
    } catch {
      setPermissionDenied(true);
    }
  };

  const relativeQibla = (qiblaAngle - deviceHeading + 360) % 360;
  const activeAngle = hasCompassSupport ? relativeQibla : qiblaAngle;

  return (
    <div id="qibla-screen" className="space-y-6 pb-16 max-w-md mx-auto text-center">
      <div className={`p-4 sm:p-5 rounded-3xl border shadow-xs flex items-center justify-between gap-2 ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        <div className="text-left min-w-0">
          <h3 className={`text-base font-bold truncate ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
            কিবলা কম্পাস ({location.nameBengali})
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            কা'বা শরীফের সঠিক দিক: <strong>{toBengaliDigits(qiblaAngle)}°</strong> ({location.divisionBengali})
          </p>
        </div>

        <button
          onClick={() => setLocationModalOpen(true)}
          className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold flex items-center gap-1 cursor-pointer shrink-0"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>পরিবর্তন</span>
        </button>
      </div>

      {/* Visual Compass Graphic */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col items-center justify-center relative overflow-hidden transition-colors ${
        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
      }`}>
        {/* Dial Circle */}
        <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full border-4 border-emerald-600/30 dark:border-emerald-400/30 relative flex items-center justify-center bg-radial from-emerald-500/10 to-transparent shadow-inner">
          
          {/* Compass Rose Markings */}
          <div className="absolute top-2 font-bold text-xs text-rose-500">উত্তর (N)</div>
          <div className="absolute bottom-2 font-bold text-xs text-slate-400">দক্ষিণ (S)</div>
          <div className="absolute right-2 font-bold text-xs text-slate-400">পূর্ব (E)</div>
          <div className="absolute left-2 font-bold text-xs text-emerald-600 dark:text-emerald-400">পশ্চিম (W)</div>

          {/* Kaaba Direction Needle */}
          <div 
            className="w-full h-full absolute inset-0 flex items-center justify-center transition-transform duration-300 pointer-events-none"
            style={{ transform: `rotate(${activeAngle}deg)` }}
          >
            <div className="flex flex-col items-center h-full justify-between py-6">
              {/* Kaaba Target Icon Indicator */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-amber-400 text-amber-300 flex items-center justify-center shadow-lg font-bold text-xs">
                  🕋
                </div>
                <div className="w-1.5 h-14 bg-gradient-to-t from-transparent via-emerald-400 to-emerald-500 rounded-full mt-1" />
              </div>
              <div className="w-2 h-2 rounded-full bg-slate-300" />
            </div>
          </div>

          {/* Center Hub */}
          <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md border-2 border-white dark:border-slate-800 z-10">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
            কা’বা শরীফের সঠিক দিক: {toBengaliDigits(qiblaAngle)}°
          </p>
          <p className="text-xs text-slate-400">
            {hasCompassSupport
              ? `লাইভ কম্পাস সেন্সর সক্রিয় (${toBengaliDigits(Math.round(deviceHeading))}°)`
              : `${location.nameBengali} থেকে মক্কা মুকাররমার অভিমুখে মুখ করুন`}
          </p>
          {needsPermission && !hasCompassSupport && (
            <button
              onClick={handleRequestCompassPermission}
              className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              লাইভ কম্পাস চালু করুন
            </button>
          )}
          {permissionDenied && (
            <p className="text-[11px] text-rose-500 font-medium">
              কম্পাস সেন্সর অনুমতি পাওয়া যায়নি; উপরে প্রদর্শিত স্থির কোণ ({toBengaliDigits(qiblaAngle)}°) অনুসরণ করুন।
            </p>
          )}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 text-xs text-slate-600 dark:text-slate-300 text-left flex items-start gap-2">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p>
          গ্লোবাল জিওগ্রাফিক্যাল কো-অর্ডিনেট (Latitude: {location.lat.toFixed(2)}, Longitude: {location.lng.toFixed(2)}) এর ভিত্তিতে আপনার বর্তমান অবস্থানের কিবলা কোণ স্বয়ংক্রিয়ভাবে গণনা করা হয়েছে।
        </p>
      </div>

      {/* Location Modal */}
      <LocationSelectorModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        selectedCity={selectedCity}
        onSelectCity={(c) => {
          if (onSelectCity) onSelectCity(c);
        }}
        darkMode={darkMode}
      />
    </div>
  );
};
