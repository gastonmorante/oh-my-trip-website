import React, { useState } from 'react';
import type { Tour, Booking } from '../types';
import { X, Calendar, Download, RefreshCw, Sparkles, Send } from 'lucide-react';

interface BookingWidgetProps {
  tour: Tour;
  onClose: () => void;
  onBookingSuccess: () => void;
  t: (key: string) => string;
}

export const BookingWidget: React.FC<BookingWidgetProps> = ({ 
  tour, 
  onClose, 
  onBookingSuccess,
  t
}) => {
  // Wizard Steps: 1 = Options, 2 = Contact, 3 = Payment, 4 = Success
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [size, setSize] = useState(2);
  const [prevTourId, setPrevTourId] = useState(tour.id);
  const [isPrivate, setIsPrivate] = useState(!!tour.intrinsicallyPrivate);

  if (tour.id !== prevTourId) {
    setPrevTourId(tour.id);
    setIsPrivate(!!tour.intrinsicallyPrivate);
  }

  // Contact Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Confirmed Booking details
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [isSyncingGcal, setIsSyncingGcal] = useState(false);
  const [gcalSynced, setGcalSynced] = useState(false);

  const tourNameKey = `tour_${tour.id.replace(/-/g, '_')}_name`;
  const translatedTourName = t(tourNameKey) || tour.name;

  // Pricing math in real-time
  const groupSize = size || 1;
  const isPrivateBooking = isPrivate || !!tour.intrinsicallyPrivate;
  




  // Handle passenger size circular counter
  const incrementSize = () => {
    if (size < 20) setSize(size + 1);
  };
  const decrementSize = () => {
    if (size > 1) setSize(size - 1);
  };



  // Submit checkout via WhatsApp redirect
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsProcessing(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tourId: tour.id,
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          date,
          size: groupSize,
          isPrivate: isPrivateBooking,
          creditCardNumber: "4000 1234 5678 9010",
          cardExpiry: "12/29",
          cardCVC: "123",
          couponCode: null
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || t('booking_err_process') || 'La solicitud no pudo procesarse.');
      }

      setConfirmedBooking(data.booking);
      onBookingSuccess();

      // Format WhatsApp Reservation message
      const nameKey = `tour_${tour.id.replace(/-/g, '_')}_name`;
      const translatedTourName = t(nameKey) || tour.name;

      const whatsappMessage = `🌴 *OH¡ MY TRIP - ${t('wa_title')}* 🌴\n` +
        `----------------------------------\n` +
        `🎟️ *${t('wa_booking_id')}:* ${data.booking.id}\n` +
        `👤 *${t('wa_client')}:* ${name}\n` +
        `📧 *Email:* ${email}\n` +
        `📱 *WhatsApp:* ${phone}\n\n` +
        `🗓️ *${t('wa_excursion')}:* ${translatedTourName}\n` +
        `📅 *${t('wa_date')}:* ${date}\n` +
        `👥 *${t('wa_group')}:* ${groupSize} ${t('booking_label_summary_pax')}\n` +
        `🛡️ *${t('wa_service')}:* ${isPrivateBooking ? t('booking_label_summary_private') : t('booking_label_summary_shared')}\n` +
        `----------------------------------\n` +
        `*${t('wa_footer')}* 🐠☀️`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/529841234567?text=${encodedMessage}`;

      // Open WhatsApp chat in a new tab
      window.open(whatsappUrl, '_blank');

      setStep(4);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setIsProcessing(false);
    }
  };

  // Google Calendar mock sync
  const syncGoogleCalendar = () => {
    setIsSyncingGcal(true);
    setTimeout(() => {
      setIsSyncingGcal(false);
      setGcalSynced(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-[#0A2E2B]/80 backdrop-blur-sm z-1000 flex items-center justify-center animate-fade-in p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#FDFBF7] border border-[#C5A880]/30 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-[#0A2E2B] transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Wizard Progress Bar */}
        <div className="flex justify-between items-center border-b border-stone-200 pb-4 mb-6">
          {[
            { s: 1, label: t('booking_step_options') },
            { s: 2, label: t('booking_step_contact') },
            { s: 3, label: t('booking_step_form') },
            { s: 4, label: t('booking_step_ready') }
          ].map(p => (
            <div 
              key={p.s}
              className={`font-sans text-[10px] tracking-widest uppercase font-bold transition-colors duration-300 flex items-center gap-0.5 ${
                step >= p.s ? 'text-[#0A2E2B]' : 'text-stone-400'
              }`}
            >
              <span>{p.s}.</span>
              <span className={step === p.s ? "inline" : "hidden sm:inline"}>{p.label}</span>
            </div>
          ))}
        </div>

        {/* STEP 1: Tour Setup */}
        {step === 1 && (
          <div className="flex flex-col flex-grow animate-fade-in">
            <div className="inline-flex items-center gap-1 bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#AC8A60] px-3 py-1 rounded-full text-[10px] font-sans tracking-widest font-bold self-start mb-3">
              <Sparkles className="w-3 h-3" />
              {t('booking_tagline')}
            </div>
            
            <h3 className="font-sans text-2xl font-medium tracking-tight text-[#0A2E2B] mb-1">
              {t('booking_title')}
            </h3>
            <p className="font-serif text-lg italic text-[#AC8A60] mb-6">
              {translatedTourName}
            </p>

            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-5 flex-grow flex flex-col">
              <div className="space-y-1.5">
                <label className="block font-sans text-xs tracking-wider text-[#2A2725]/80 uppercase font-semibold">
                  {t('booking_label_date')}
                </label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full h-11 border border-stone-300 rounded-xl px-4 font-body text-sm bg-white focus:outline-none focus:border-[#C5A880] transition-colors"
                />
              </div>

              {/* Passenger circular counter */}
              <div className="space-y-1.5">
                <label className="block font-sans text-xs tracking-wider text-[#2A2725]/80 uppercase font-semibold">
                  {t('booking_label_travelers')}
                </label>
                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={decrementSize}
                    className="w-10 h-10 rounded-full border border-[#C5A880] text-[#0A2E2B] flex items-center justify-center font-sans font-bold text-lg hover:bg-[#C5A880]/10 transition-colors cursor-pointer select-none"
                  >
                    -
                  </button>
                  {/* Number bubble styled like a wax seal tag */}
                  <div className="w-12 h-10 border border-[#C5A880] bg-[#C5A880]/10 text-[#0A2E2B] font-mono text-sm font-semibold rounded-xl flex items-center justify-center">
                    {size}
                  </div>
                  <button 
                    type="button"
                    onClick={incrementSize}
                    className="w-10 h-10 rounded-full border border-[#C5A880] text-[#0A2E2B] flex items-center justify-center font-sans font-bold text-lg hover:bg-[#C5A880]/10 transition-colors cursor-pointer select-none"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Private Checkbox / Forced indicator */}
              <div className="bg-[#FDFBF7] border border-stone-200/80 rounded-xl p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="booking-private"
                    checked={isPrivate}
                    disabled={!!tour.intrinsicallyPrivate}
                    onChange={(e) => setIsPrivate(e.target.checked)}
                    className="mt-1 h-4.5 w-4.5 accent-[#0A2E2B] rounded border-stone-300 cursor-pointer"
                  />
                  <div className="space-y-0.5">
                    <label htmlFor="booking-private" className="block font-sans text-xs font-semibold text-[#0A2E2B] cursor-pointer">
                      {t('booking_label_private')}
                    </label>
                    <span className="block text-[10px] text-stone-500 font-body">
                      {tour.intrinsicallyPrivate 
                        ? t('booking_private_locked')
                        : t('booking_private_desc')
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  type="submit"
                  className="bg-[#0A2E2B] text-[#FDFBF7] font-sans uppercase text-xs tracking-widest font-semibold px-8 py-3.5 rounded-xl hover:bg-[#C5A880] hover:text-[#0A2E2B] border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer"
                >
                  {t('booking_btn_continue')}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: Customer Contact Info */}
        {step === 2 && (
          <div className="flex flex-col flex-grow animate-fade-in">
            <h3 className="font-sans text-xl font-medium tracking-tight text-[#0A2E2B] mb-2">
              {t('booking_contact_title')}
            </h3>
            <p className="font-body text-xs text-stone-500 mb-6">
              {t('booking_contact_desc')}
            </p>

            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-5 flex-grow flex flex-col">
              <div className="space-y-1.5">
                <label className="block font-sans text-xs tracking-wider text-[#2A2725]/80 uppercase font-semibold">
                  {t('booking_label_name')}
                </label>
                <input 
                  type="text" 
                  placeholder={t('booking_placeholder_name')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full h-11 border border-stone-300 rounded-xl px-4 font-body text-sm bg-white focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-sans text-xs tracking-wider text-[#2A2725]/80 uppercase font-semibold">
                  {t('booking_label_email')}
                </label>
                <input 
                  type="email" 
                  placeholder={t('booking_placeholder_email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 border border-stone-300 rounded-xl px-4 font-body text-sm bg-white focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-sans text-xs tracking-wider text-[#2A2725]/80 uppercase font-semibold">
                  {t('booking_label_phone')}
                </label>
                <input 
                  type="tel" 
                  placeholder={t('booking_placeholder_phone')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full h-11 border border-stone-300 rounded-xl px-4 font-body text-sm bg-white focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <div className="flex justify-between pt-6 mt-auto">
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="bg-transparent text-stone-500 font-sans uppercase text-xs tracking-widest font-semibold px-6 py-3.5 rounded-xl border border-stone-300 hover:bg-stone-50 transition-all duration-300 cursor-pointer"
                >
                  {t('booking_btn_back')}
                </button>
                <button 
                  type="submit"
                  className="bg-[#0A2E2B] text-[#FDFBF7] font-sans uppercase text-xs tracking-widest font-semibold px-8 py-3.5 rounded-xl hover:bg-[#C5A880] hover:text-[#0A2E2B] border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer"
                >
                  {t('booking_btn_view')}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: Ficha de Reserva (WhatsApp Summary) */}
        {step === 3 && (
          <div className="flex flex-col flex-grow animate-fade-in">
            <div className="bg-green-50 border border-green-200 p-3 rounded-lg text-center text-xs text-green-700 mb-4 font-sans font-semibold">
              {t('booking_whatsapp_banner')}
            </div>
            
            <h3 className="font-sans text-xl font-medium tracking-tight text-[#0A2E2B] mb-1">
              {t('booking_summary_title')}
            </h3>
            <p className="font-body text-xs text-stone-500 mb-6">
              {t('booking_summary_desc')}
            </p>

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 flex-grow flex flex-col">
              {/* Ticket Card Details */}
              <div className="bg-[#0A2E2B]/5 border border-[#C5A880]/30 rounded-2xl p-5 space-y-4">
                <div className="border-b border-[#C5A880]/20 pb-3">
                  <span className="font-sans text-[10px] tracking-widest text-stone-500 uppercase font-semibold">{t('booking_label_excursion')}</span>
                  <h4 className="font-sans text-base font-bold text-[#0A2E2B]">{translatedTourName}</h4>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-body">
                  <div>
                    <span className="text-stone-400 block">{t('booking_label_summary_date')}</span>
                    <span className="font-semibold text-stone-700">{date}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">{t('booking_label_summary_group')}</span>
                    <span className="font-semibold text-stone-700">{groupSize} {t('booking_label_summary_pax')} {isPrivateBooking ? `(${t('booking_label_summary_private')})` : `(${t('booking_label_summary_shared')})`}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-body border-t border-[#C5A880]/10 pt-3">
                  <div>
                    <span className="text-stone-400 block">{t('booking_label_summary_name')}</span>
                    <span className="font-semibold text-stone-700">{name}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">{t('booking_label_summary_phone')}</span>
                    <span className="font-semibold text-stone-700">{phone}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-6 mt-auto">
                <button 
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={isProcessing}
                  className="bg-transparent text-stone-500 font-sans uppercase text-xs tracking-widest font-semibold px-6 py-3.5 rounded-xl border border-stone-300 hover:bg-stone-50 transition-all duration-300 cursor-pointer disabled:opacity-50"
                >
                  {t('booking_btn_back')}
                </button>
                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="bg-green-600 hover:bg-[#0A2E2B] text-white font-sans uppercase text-xs tracking-widest font-semibold px-8 py-3.5 rounded-xl border border-green-600 hover:border-[#0A2E2B] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      {t('booking_btn_processing')}
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      {t('booking_btn_confirm')}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 4: Success confirmation & Calendar Sync options */}
        {step === 4 && confirmedBooking && (
          <div className="flex flex-col flex-grow animate-fade-in text-center">
            <div className="w-14 h-14 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              ✓
            </div>
            
            <h3 className="font-sans text-2xl font-semibold text-green-700 tracking-tight mb-2">
              {t('booking_success_title')}
            </h3>
            <p className="font-body text-xs text-stone-500 mb-6 max-w-sm mx-auto">
              {t('booking_success_desc')}
            </p>

            {/* Receipt Box */}
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 text-left text-xs space-y-2.5 max-w-md mx-auto w-full mb-6">
              <div className="flex justify-between">
                <span className="text-stone-500">{t('booking_label_id')}</span>
                <span className="font-mono font-bold text-glow text-[#0A2E2B]">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">{t('booking_label_excursion')}:</span>
                <span className="font-semibold">{t(`tour_${confirmedBooking.tourId.replace(/-/g, '_')}_name`) || confirmedBooking.tourName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">{t('booking_label_summary_date')}:</span>
                <span className="font-semibold">{confirmedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">{t('booking_label_summary_group')}:</span>
                <span className="font-semibold">{confirmedBooking.size} {t('booking_label_summary_pax')} {confirmedBooking.isPrivate ? `(${t('booking_label_summary_private')})` : ''}</span>
              </div>
            </div>

            {/* Calendar Integration Box */}
            <div className="bg-[#0A2E2B]/5 border border-[#C5A880]/30 rounded-2xl p-5 text-left max-w-md mx-auto w-full mb-6">
              <h4 className="font-sans text-sm font-semibold text-[#0A2E2B] flex items-center gap-1.5 mb-1.5">
                <Calendar className="w-4 h-4 text-[#C5A880]" />
                {t('booking_label_calendar_title')}
              </h4>
              <p className="font-body text-[11px] text-stone-600 mb-4 leading-normal">
                {t('booking_label_calendar_desc')}
              </p>

              <div className="flex flex-col gap-2.5">
                <button 
                  onClick={syncGoogleCalendar}
                  disabled={gcalSynced}
                  className="w-full flex items-center justify-center gap-2 bg-white hover:bg-stone-50 text-stone-700 font-sans uppercase text-[10px] tracking-wider font-semibold py-2.5 px-4 rounded-lg border border-stone-300 transition-colors cursor-pointer"
                >
                  {isSyncingGcal ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      {t('booking_btn_syncing')}
                    </>
                  ) : gcalSynced ? (
                    t('booking_btn_synced')
                  ) : (
                    t('booking_btn_sync')
                  )}
                </button>
                <a 
                  href={`/api/calendar/download?bookingId=${confirmedBooking.id}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-[10px] tracking-wider font-semibold py-2.5 px-4 rounded-lg border border-[#0A2E2B] hover:border-[#C5A880] transition-colors text-center no-underline cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t('booking_btn_download')}
                </a>
              </div>
              
              {gcalSynced && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded-lg text-[10px] mt-3 text-center font-medium">
                  {t('booking_success_sync')}
                </div>
              )}
            </div>

            <div className="flex justify-center mt-4">
              <button 
                type="button"
                onClick={onClose}
                className="bg-[#0A2E2B] text-[#FDFBF7] font-sans uppercase text-xs tracking-widest font-semibold px-8 py-3.5 rounded-xl hover:bg-[#C5A880] hover:text-[#0A2E2B] border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer"
              >
                {t('booking_btn_home')}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
