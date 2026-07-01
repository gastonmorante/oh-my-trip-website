import React, { useState } from 'react';
import type { Tour } from '../types';
import { ChevronDown, ArrowRight, ShieldCheck, Star } from 'lucide-react';

interface TourCardProps {
  tour: Tour;
  onBook: (tourId: string) => void;
  index: number;
  t: (key: string) => string;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, onBook, index, t }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Setup dynamic mock images for cards based on category or id
  const getTourImage = (tourId: string, category: string): string => {
    const id = tourId.toLowerCase();
    const cat = category.toLowerCase();
    
    if (id === 'czm' || (id.includes('cozumel') && id.includes('cielo'))) return 'images/cozumel.webp';
    if (id === 'xct' || id.includes('xcaret')) return 'images/xcaret.webp';
    if (id === 'dive' || id.includes('buceo')) return 'images/buceo.webp';
    if (id === 'fidi' || id.includes('dining') || id.includes('cena')) return 'images/cenas.webp';
    if (id === 'imj' || id.includes('mujeres')) return 'images/isla mujeres.webp';
    if (id === 'golf') return 'images/golf.webp';
    if (id === 'boss' || id.includes('pido') || id.includes('quiero')) return 'images/yo lo pido.webp';
    if (id === 'fsh' || id.includes('pesca')) return 'images/pesca.webp';
    if (id === 'sfo' || id.includes('yate') || id.includes('catamaran')) return 'images/yates.webp';
    if (id === 'life' || id.includes('vida') || id.includes('nocturna') || id.includes('bongo') || cat.includes('nocturna')) return 'images/vida nocturna.webp';
    if (id === 'cen' || id.includes('cenote')) return 'images/cenotes.webp';
    if (id === 'arq' || id.includes('ruinas') || id.includes('tulum') || id.includes('coba') || id.includes('chichen')) return 'images/ruinas.webp';
    
    // Category fallbacks
    if (cat.includes('agua') || cat.includes('aventura')) return 'images/cozumel.webp';
    if (cat.includes('cultura') || cat.includes('historia')) return 'images/ruinas.webp';
    if (cat.includes('naturaleza')) return 'images/cenotes.webp';
    if (cat.includes('parque')) return 'images/xcaret.webp';
    if (cat.includes('exclusivo')) return 'images/yates.webp';
    
    return 'images/hero.webp'; // final fallback
  };

  const imageFile = getTourImage(tour.id, tour.category);

  // Bento spacing classes based on index
  const isLargeCard = index === 0 || index === 5 || index === 9 || index === 14;

  // Translate tour name and description dynamically using translations file keys
  const nameKey = `tour_${tour.id.replace(/-/g, '_')}_name`;
  const descKey = `tour_${tour.id.replace(/-/g, '_')}_desc`;
  const translatedName = t(nameKey) || tour.name;
  const translatedDesc = t(descKey) || tour.description;

  return (
    <div className={`flex flex-col bg-[#FDFBF7] border border-stone-200/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group ${
      isLargeCard ? 'md:col-span-2' : 'col-span-1'
    }`}>
      {/* Photo Header with smooth hover scale */}
      <div className="relative h-64 overflow-hidden border-b border-stone-200/60">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(10, 46, 43, 0.02), rgba(10, 46, 43, 0.45)), url('${imageFile}')` 
          }}
        />
        
        {/* Category tag - gold letter-spaced uppercase text */}
        <span className="absolute top-4 left-4 font-sans uppercase tracking-[0.18em] font-bold text-[9px] text-[#0A2E2B] bg-[#C5A880] px-3 py-1.5 rounded-md shadow-sm">
          {tour.category}
        </span>

        {/* Private indicator badge */}
        {tour.intrinsicallyPrivate && (
          <span className="absolute top-4 right-4 flex items-center gap-1 font-sans uppercase tracking-[0.18em] font-bold text-[9px] text-[#FDFBF7] bg-[#0A2E2B] px-3 py-1.5 rounded-md shadow-sm border border-[#C5A880]/30">
            <ShieldCheck className="w-3 h-3 text-[#C5A880]" />
            {t('badge_private')}
          </span>
        )}

        {/* Unique experience highlight badge */}
        {tour.id === 'boss' && (
          <span className="absolute top-4 right-4 flex items-center gap-1.5 font-sans uppercase tracking-[0.18em] font-bold text-[9px] text-[#0A2E2B] bg-[#C5A880] px-3 py-1.5 rounded-md shadow-sm border border-[#C5A880]/40 animate-pulse">
            <Star className="w-3.5 h-3.5 fill-[#0A2E2B] text-[#0A2E2B]" />
            {t('badge_unique_experience')}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="font-sans text-xl font-medium tracking-tight text-[#0A2E2B] mb-2">
          {translatedName}
        </h3>
        
        <span className="font-mono text-[10px] tracking-widest text-[#AC8A60] uppercase mb-4 block">
          ⏱️ {tour.duration}
        </span>
        
        <p className="font-body text-xs text-stone-600 leading-relaxed mb-6 flex-grow">
          {translatedDesc}
        </p>

        {/* Inclusions Accordion */}
        <div className="border-t border-stone-200/60 pt-4 mb-6">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex justify-between items-center text-left font-sans text-xs tracking-wider text-[#2A2725]/75 hover:text-[#0A2E2B] transition-colors"
          >
            <span>{t('details_inclusions')}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-[#C5A880] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-60 mt-3 opacity-100' : 'max-h-0 opacity-0'}`}>
            <p className="font-body text-[11px] text-stone-600 leading-relaxed mb-2 bg-[#FDFBF7] p-3 rounded-lg border border-[#E5DFD5]">
              {tour.inclusions}
            </p>
            <span className="block font-sans text-[10px] text-[#AC8A60] tracking-wider font-semibold">
              🛡️ {tour.cancelationPolicy}
            </span>
          </div>
        </div>

        {/* Booking Button with chevron hover animation */}
        {tour.id === 'boss' ? (
          <a
            href="#custom-itinerary-section"
            className="group w-full flex items-center justify-between bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-xs tracking-widest font-semibold py-3.5 px-6 rounded-xl border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer text-center no-underline"
          >
            <span>{t('btn_design')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>
        ) : (
          <button
            onClick={() => onBook(tour.id)}
            className="group w-full flex items-center justify-between bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-xs tracking-widest font-semibold py-3.5 px-6 rounded-xl border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer"
          >
            <span>{t('btn_inquire')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        )}
      </div>
    </div>
  );
};
