import React, { useState, useEffect } from 'react';
import { Sparkles, X, Heart } from 'lucide-react';

interface FomoWidgetProps {
  t: (key: string) => string;
}

interface FomoNotification {
  name: string;
  country: string;
  flag: string;
  tourKey: string;
  timeAgo: number; // in minutes
  type: 'booking' | 'design';
}

export const FomoWidget: React.FC<FomoWidgetProps> = ({ t }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentNotif, setCurrentNotif] = useState<FomoNotification | null>(null);
  const [notifIndex, setNotifIndex] = useState(0);

  const mockNotifications: FomoNotification[] = [
    {
      name: "Sarah",
      country: "USA",
      flag: "🇺🇸",
      tourKey: "fomo_tour_dive",
      timeAgo: 8,
      type: "booking"
    },
    {
      name: "Marc",
      country: "France",
      flag: "🇫🇷",
      tourKey: "fomo_tour_yacht",
      timeAgo: 14,
      type: "booking"
    },
    {
      name: "John",
      country: "Canada",
      flag: "🇨🇦",
      tourKey: "fomo_tour_custom",
      timeAgo: 3,
      type: "design"
    },
    {
      name: "Sofia",
      country: "Brasil",
      flag: "🇧🇷",
      tourKey: "fomo_tour_cielo",
      timeAgo: 10,
      type: "booking"
    },
    {
      name: "Mateo",
      country: "Italia",
      flag: "🇮🇹",
      tourKey: "fomo_tour_chichen",
      timeAgo: 20,
      type: "booking"
    }
  ];

  useEffect(() => {
    // Start with a delayed show after 8 seconds
    const initialShowTimer = setTimeout(() => {
      showNextNotification();
    }, 8000);

    // Set interval to cycle notifications every 42 seconds
    const intervalTimer = setInterval(() => {
      showNextNotification();
    }, 42000);

    return () => {
      clearTimeout(initialShowTimer);
      clearInterval(intervalTimer);
    };
  }, [notifIndex]);

  const showNextNotification = () => {
    setCurrentNotif(mockNotifications[notifIndex]);
    setIsVisible(true);

    // Auto-dismiss after 8 seconds
    const dismissTimer = setTimeout(() => {
      setIsVisible(false);
    }, 8000);

    // Increment index
    setNotifIndex((prev) => (prev === mockNotifications.length - 1 ? 0 : prev + 1));

    return () => clearTimeout(dismissTimer);
  };

  if (!currentNotif || !isVisible) return null;

  // Render localized time ago
  const formattedTime = t('fomo_ago').replace('{time}', currentNotif.timeAgo.toString());

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-sm w-[90%] sm:w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_10px_30px_rgba(10,46,43,0.15)] border border-amber-100/50 p-4 animate-slide-in relative overflow-hidden">
      
      {/* Top golden progress bar simulating time left */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#C5A880]/15">
        <div className="h-full bg-gradient-to-r from-[#0A2E2B] to-[#C5A880] w-full animate-[pulse_8s_linear_infinite]"></div>
      </div>

      <div className="flex items-start gap-3 mt-1">
        {/* Left icon wrapper */}
        <div className="bg-[#0A2E2B]/5 p-2 rounded-xl flex-shrink-0 flex items-center justify-center text-[#C5A880] border border-amber-100/20">
          {currentNotif.type === 'booking' ? (
            <Sparkles className="w-5 h-5 text-[#C5A880]" />
          ) : (
            <Heart className="w-5 h-5 text-[#C5A880] fill-current" />
          )}
        </div>

        {/* Text Area */}
        <div className="flex-grow">
          <span className="text-2xs font-semibold text-[#C5A880] tracking-wider uppercase block mb-0.5 font-body">
            {currentNotif.type === 'booking' ? t('fomo_confirmed') : t('fomo_new')}
          </span>
          <p className="text-xs text-stone-700 leading-normal font-body">
            <strong className="text-stone-900 font-semibold">{currentNotif.name}</strong> ({currentNotif.flag}) {currentNotif.type === 'booking' ? 'reservó' : 'diseñou'} <strong>{t(currentNotif.tourKey)}</strong>
          </p>
          <span className="text-3xs text-stone-400 font-medium block mt-1.5 font-body">
            {formattedTime}
          </span>
        </div>

        {/* Close Button */}
        <button 
          onClick={() => setIsVisible(false)}
          className="text-stone-400 hover:text-stone-600 p-0.5 rounded-full transition-colors flex-shrink-0 cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
