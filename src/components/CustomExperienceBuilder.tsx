import React, { useState } from 'react';
import { CheckCircle2, Plus, Calendar, Users, Car } from 'lucide-react';
import type { Tour } from '../types';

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

interface CustomExperienceBuilderProps {
  tours: Tour[];
  t: (key: string) => string;
}

export const CustomExperienceBuilder: React.FC<CustomExperienceBuilderProps> = ({ 
  tours, 
  t 
}) => {
  const [selectedTours, setSelectedTours] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [groupSize, setGroupSize] = useState('2');
  const [transportType, setTransportType] = useState('Privado');
  const [extraNotes, setExtraNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleTourSelection = (tourId: string) => {
    if (selectedTours.includes(tourId)) {
      setSelectedTours(selectedTours.filter(id => id !== tourId));
    } else {
      setSelectedTours([...selectedTours, tourId]);
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTours.length === 0) {
      alert("Por favor selecciona al menos una excursión para armar tu experiencia.");
      return;
    }

    const selectedTourNames = selectedTours.map(id => {
      const tour = tours.find(t => t.id === id);
      if (!tour) return '';
      const nameKey = `tour_${tour.id.replace(/-/g, '_')}_name`;
      return `• ${t(nameKey) || tour.name}`;
    }).filter(Boolean);

    // Format the WhatsApp message beautifully
    const whatsappMessage = `🌴 *OH¡ MY TRIP - ITINERARIO A MEDIDA* 🌴\n` +
      `----------------------------------\n` +
      `👤 *Cliente:* ${name}\n` +
      `📱 *WhatsApp:* ${phone}\n` +
      `📅 *Fecha de Llegada:* ${arrivalDate}\n` +
      `👥 *Viajeros:* ${groupSize} personas\n` +
      `🚗 *Transporte:* ${transportType}\n\n` +
      `🎒 *Aventuras de Interés:*\n${selectedTourNames.join('\n')}\n` +
      (extraNotes ? `\n📝 *Notas:* ${extraNotes}\n` : '') +
      `----------------------------------\n` +
      `*Hola Concierge, armé este itinerario personalizado y me gustaría cotizarlo con los mejores precios. ¡Espero tu respuesta!* 🐠☀️`;

    // Target phone number: +52 984 123 4567 (represented as 529841234567)
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/529841234567?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  const resetBuilder = () => {
    setSelectedTours([]);
    setName('');
    setPhone('');
    setArrivalDate('');
    setGroupSize('2');
    setTransportType('Privado');
    setExtraNotes('');
    setSubmitted(false);
  };

  return (
    <section id="custom-itinerary-section" className="py-16 md:py-24 border-t border-[#E5DFD5] bg-transparent">
      <div className="w-11/12 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-2xs uppercase tracking-[0.15em] text-[#AC8A60] block mb-1">
            {t('builder_tag')}
          </span>
          <h2 className="font-sans text-3xl md:text-4.5xl font-black tracking-tight text-[#0A2E2B] leading-none uppercase">
            {t('builder_title')}
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C5A880] mx-auto my-4"></div>
          <p className="font-body text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
            {t('builder_desc')}
          </p>
        </div>

        {submitted ? (
          <div className="max-w-xl mx-auto bg-[#FDFBF7] border border-[#C5A880]/30 rounded-3xl p-8 md:p-12 shadow-sm text-center space-y-5 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-[#0A2E2B]/5 border border-[#C5A880]/20 flex items-center justify-center text-green-600 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-sans text-xl font-bold text-[#0A2E2B] uppercase tracking-wider">
              {t('builder_success_title')}
            </h3>
            <p className="font-body text-xs text-stone-500 leading-relaxed max-w-sm mx-auto">
              {t('builder_success_desc')}
            </p>
            <button 
              onClick={resetBuilder}
              className="mt-4 bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-xs tracking-widest font-semibold py-3 px-8 rounded-xl border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer"
            >
              {t('builder_success_btn')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendWhatsApp} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Step 1: Select Tours */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-sans text-sm font-semibold text-[#0A2E2B] uppercase tracking-widest border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#0A2E2B] text-[#FDFBF7] flex items-center justify-center font-mono text-[10px] font-bold">1</span>
                {t('builder_step_1')}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-2">
                {tours.map(tour => {
                  const isSelected = selectedTours.includes(tour.id);
                  const nameKey = `tour_${tour.id.replace(/-/g, '_')}_name`;
                  const descKey = `tour_${tour.id.replace(/-/g, '_')}_desc`;
                  const translatedName = t(nameKey) || tour.name;
                  const translatedDesc = t(descKey) || tour.description;
                  
                  return (
                    <div 
                      key={tour.id}
                      onClick={() => toggleTourSelection(tour.id)}
                      className={`relative border p-4 rounded-2xl flex flex-col justify-between cursor-pointer transition-all duration-500 select-none overflow-hidden group ${
                        isSelected 
                          ? 'border-[#0A2E2B] bg-[#0A2E2B]/5 shadow-sm scale-[1.01]' 
                          : 'border-stone-200 hover:border-[#C5A880]/60 bg-white'
                      }`}
                    >
                      {/* Low-opacity background image (default 13.5% opacity) */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-all duration-500 pointer-events-none group-hover:scale-105"
                        style={{ 
                          backgroundImage: `url('${getTourImage(tour.id, tour.category)}')`,
                          opacity: 0.135
                        }}
                      />

                      {/* Content positioned relative z-10 */}
                      <div className="relative z-10 flex flex-col justify-between h-full w-full">
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-1">
                            <h4 className="font-sans text-xs font-bold text-[#0A2E2B] leading-tight">
                              {translatedName}
                            </h4>
                          </div>
                          <p className="font-body text-[10px] text-[#2A2725]/85 line-clamp-2 leading-relaxed">
                            {translatedDesc}
                          </p>
                        </div>
                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-stone-100/60">
                          <span className="font-sans text-[9px] tracking-wider text-stone-500 uppercase font-semibold">
                            {tour.category}
                          </span>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            isSelected 
                              ? 'border-[#0A2E2B] bg-[#0A2E2B] text-[#FDFBF7]' 
                              : 'border-stone-300 bg-white'
                          }`}>
                            {isSelected ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3 text-stone-400" />}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Trip & Contact Info */}
            <div className="lg:col-span-5 bg-white border border-[#C5A880]/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
              <h3 className="font-sans text-sm font-semibold text-[#0A2E2B] uppercase tracking-widest border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#0A2E2B] text-[#FDFBF7] flex items-center justify-center font-mono text-[10px] font-bold">2</span>
                {t('builder_step_2')}
              </h3>

              {/* Passenger Inputs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold">
                    <Calendar className="w-3.5 h-3.5 text-[#AC8A60]" />
                    {t('builder_label_arrival')}
                  </label>
                  <input 
                    type="date"
                    value={arrivalDate}
                    onChange={(e) => setArrivalDate(e.target.value)}
                    required
                    className="w-full h-11 border border-stone-300 rounded-xl px-3 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold">
                    <Users className="w-3.5 h-3.5 text-[#AC8A60]" />
                    {t('builder_label_travelers')}
                  </label>
                  <input 
                    type="number"
                    min="1"
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    required
                    className="w-full h-11 border border-stone-300 rounded-xl px-3 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                  />
                </div>
              </div>

              {/* Transportation selection */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold">
                  <Car className="w-3.5 h-3.5 text-[#AC8A60]" />
                  {t('builder_label_transport')}
                </label>
                <select 
                  value={transportType}
                  onChange={(e) => setTransportType(e.target.value)}
                  className="w-full h-11 border border-stone-300 rounded-xl px-3 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                >
                  <option value="Privado">{t('builder_transport_private')}</option>
                  <option value="Compartido">{t('builder_transport_shared')}</option>
                </select>
              </div>

              {/* Contact Inputs */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold block">
                    {t('builder_label_name')}
                  </label>
                  <input 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    required
                    className="w-full h-11 border border-stone-300 rounded-xl px-3 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold block">
                    {t('builder_label_phone')}
                  </label>
                  <input 
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +1 555-0199"
                    required
                    className="w-full h-11 border border-stone-300 rounded-xl px-3 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold block">
                    {t('builder_label_notes')}
                  </label>
                  <textarea 
                    value={extraNotes}
                    onChange={(e) => setExtraNotes(e.target.value)}
                    placeholder="..."
                    rows={3}
                    className="w-full border border-stone-300 rounded-xl p-3 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-xs tracking-widest font-semibold py-4 rounded-xl border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 shadow-sm cursor-pointer hover:scale-[1.01] block text-center hover-gold-glow"
              >
                {t('builder_btn_send')}
              </button>
            </div>

          </form>
        )}
      </div>
    </section>
  );
};
