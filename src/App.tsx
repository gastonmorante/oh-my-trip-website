import { useState, useEffect } from 'react';
import type { Tour, Analytics, CalendarSync } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TourCard } from './components/TourCard';
import { BookingWidget } from './components/BookingWidget';
import { SupportChat } from './components/SupportChat';
import { Dashboard } from './components/Dashboard';
import { ContactSection } from './components/ContactSection';
import { CustomExperienceBuilder } from './components/CustomExperienceBuilder';
import { GoogleReviews } from './components/GoogleReviews';
import { VlogSection } from './components/VlogSection';
import { FomoWidget } from './components/FomoWidget';
import { Footer } from './components/Footer';
import { TRANSLATIONS } from './translations';
import type { Language } from './translations';
import { RefreshCw, MessageCircle, Lock, X } from 'lucide-react';

function App() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loadingTours, setLoadingTours] = useState(true);
  const [selectedTourForBooking, setSelectedTourForBooking] = useState<Tour | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [calendarSync, setCalendarSync] = useState<CalendarSync | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  
  // Multilingual state
  const [language, setLanguage] = useState<Language>('es');

  const categories = ['Todas', ...Array.from(new Set(tours.map(t => t.category)))];

  const filteredTours = selectedCategory === 'Todas'
    ? tours
    : tours.filter(t => t.category === selectedCategory);

  const getCategoryCount = (category: string) => {
    if (category === 'Todas') return tours.length;
    return tours.filter(t => t.category === category).length;
  };

  // Translation helper
  const t = (key: string): string => {
    return (TRANSLATIONS[language] as Record<string, string>)[key] || (TRANSLATIONS['es'] as Record<string, string>)[key] || key;
  };

  // Translate category labels on the fly
  const getCategoryLabel = (category: string) => {
    if (category === 'Todas') return t('tab_all');
    
    const categoryMaps: Record<string, Record<Language, string>> = {
      "Agua y Aventura": { es: "Agua y Aventura", en: "Water & Adventure", fr: "Eau & Aventure", pt: "Água e Aventura", it: "Acqua e Avventura" },
      "Parques Temáticos": { es: "Parques Temáticos", en: "Theme Parks", fr: "Parcs à Thème", pt: "Parques Temáticos", it: "Parchi a Tema" },
      "Cenas": { es: "Cenas", en: "Dinings", fr: "Dîners", pt: "Jantares", it: "Cene" },
      "Golf": { es: "Golf", en: "Golf", fr: "Golf", pt: "Golfe", it: "Golf" },
      "Pesca": { es: "Pesca", en: "Fishing", fr: "Pêche", pt: "Pesca", it: "Pesca" },
      "Exclusivo": { es: "Exclusivo", en: "Exclusive", fr: "Exclusif", pt: "Exclusivo", it: "Esclusivo" },
      "Vida Nocturna": { es: "Vida Nocturna", en: "Nightlife", fr: "Vie Nocturne", pt: "Vida Noturna", it: "Vita Notturna" },
      "Naturaleza": { es: "Naturaleza", en: "Nature", fr: "Nature", pt: "Natureza", it: "Natura" },
      "Cultura e Historia": { es: "Cultura e Historia", en: "Culture & History", fr: "Culture & Histoire", pt: "Cultura e História", it: "Cultura e Storia" },
      "Personalizado": { es: "Personalizado", en: "Bespoke", fr: "Sur Mesure", pt: "Personalizado", it: "Personalizzato" }
    };
    
    return categoryMaps[category]?.[language] || category;
  };

  // Fetch Public Tours Catalog on mount
  useEffect(() => {
    const fetchTours = async () => {
      try {
        const res = await fetch('/api/tours');
        const data = await res.json();
        setTours(data);
      } catch (error) {
        console.error("Error fetching tours:", error);
      } finally {
        setLoadingTours(false);
      }
    };
    fetchTours();
  }, []);

  // Fetch Private Analytics/Sync Data only when Authenticated
  useEffect(() => {
    const fetchPrivateData = async () => {
      if (!isAuthenticated) return;
      try {
        const analyticsRes = await fetch('/api/analytics');
        const analyticsData = await analyticsRes.json();
        setAnalytics(analyticsData);

        const calRes = await fetch('/api/calendar/sync');
        const calData = await calRes.json();
        setCalendarSync(calData);
      } catch (error) {
        console.error("Error fetching private operations metrics:", error);
      }
    };
    fetchPrivateData();
  }, [isAuthenticated]);

  // Callback on booking success to refresh dashboard metrics if admin is logged in
  const handleBookingSuccess = async () => {
    if (!isAuthenticated) return;
    try {
      const analyticsRes = await fetch('/api/analytics');
      const analyticsData = await analyticsRes.json();
      setAnalytics(analyticsData);
    } catch (error) {
      console.error("Error refreshing operational metrics:", error);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAnalytics(null);
    setCalendarSync(null);
  };

  return (
    <div className="min-h-screen text-[#2A2725] flex flex-col font-body bg-main-image">
      
      {/* Premium Header */}
      <Header 
        onOpenChat={() => setIsChatOpen(true)} 
        currentLanguage={language}
        onChangeLanguage={setLanguage}
        t={t}
      />

      {/* Hero Section */}
      <Hero t={t} />

      {/* Main Container */}
      <main className="flex-grow w-11/12 max-w-7xl mx-auto pb-16">
        
        {/* Tours Section */}
        <section id="tours-section" className="py-16 md:py-20">
          <div className="text-center mb-12">
            <span className="font-mono text-2xs uppercase tracking-widest text-[#AC8A60] block mb-1">
              {t('section_excursions_tag')}
            </span>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-[#0A2E2B] uppercase">
              {t('section_excursions_title')}
            </h2>
            <div className="w-16 h-[1px] bg-[#C5A880] mx-auto my-4"></div>
            <p className="font-body text-xs text-stone-500 max-w-md mx-auto">
              {t('section_excursions_desc')}
            </p>
          </div>

          {/* Category Filter Tabs */}
          {!loadingTours && (
            <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto px-4">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                const count = getCategoryCount(category);
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`font-sans text-xs uppercase tracking-wider font-semibold py-2 px-4 rounded-full border transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#0A2E2B] text-[#FDFBF7] border-[#0A2E2B] shadow-sm'
                        : 'bg-white text-[#0A2E2B] border-stone-200/80 hover:border-[#C5A880]/60 hover:text-[#C5A880]'
                    }`}
                  >
                    <span>{getCategoryLabel(category)}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive 
                        ? 'bg-[#C5A880] text-[#0A2E2B] font-bold' 
                        : 'bg-stone-100 text-stone-500 font-medium'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Loader */}
          {loadingTours ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] gap-4">
              <RefreshCw className="w-8 h-8 text-[#C5A880] animate-spin" />
              <p className="font-sans text-xs uppercase tracking-wider text-[#AC8A60]">
                {t('loading_tours')}
              </p>
            </div>
          ) : (
            /* Bento Grid staggered catalog container */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTours.map((tour, index) => (
                <TourCard 
                  key={tour.id}
                  tour={tour}
                  index={index}
                  onBook={(tourId) => {
                    const selected = tours.find(t => t.id === tourId);
                    if (selected) setSelectedTourForBooking(selected);
                  }}
                  t={t}
                />
              ))}
            </div>
          )}
        </section>

        {/* Custom Experience Builder Section */}
        <CustomExperienceBuilder tours={tours} t={t} />

        {/* Vlog Section */}
        <VlogSection t={t} />

        {/* Google Reviews Section */}
        <GoogleReviews t={t} language={language} />

        {/* Contact / Custom Quote Section */}
        <ContactSection t={t} />

      </main>

      {/* Floating WhatsApp CTA Trigger (Bottom Right, above Chatbot) */}
      <div className="fixed bottom-24 right-6 z-40 animate-fade-in">
        <a 
          href="https://wa.me/529843336000?text=Hola%20Concierge!%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20las%20excursiones%20premium.%20%F0%9F%8C%B4"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#20ba5a] transition-all duration-300 hover:scale-105 cursor-pointer relative group border border-[#FDFBF7]"
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.739-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.02-5.11-2.88-6.973C16.63 1.91 14.153.885 11.52.885c-5.446 0-9.87 4.421-9.874 9.86-.001 1.716.452 3.393 1.31 4.887L1.87 20.894l5.321-1.396-.544-.344zm11.134-7.467c-.29-.145-1.716-.848-1.982-.945-.266-.096-.46-.145-.653.145-.193.29-.75.945-.919 1.138-.17.193-.338.217-.628.072-2.836-1.417-3.87-2.03-5.45-4.739-.172-.294-.03-.23.11-.37.126-.127.29-.338.435-.507.145-.17.193-.29.29-.483.097-.193.048-.361-.024-.507-.072-.145-.653-1.57-.895-2.15-.236-.569-.475-.491-.653-.5-.17-.008-.362-.01-.555-.01-.193 0-.507.072-.773.362-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.802 1.183 2.995.145.193 2.043 3.12 4.95 4.373.692.298 1.233.475 1.654.61.696.22 1.33.19 1.83.115.557-.083 1.716-.701 1.958-1.377.242-.676.242-1.256.17-1.377-.072-.121-.266-.193-.556-.338z" />
          </svg>
          
          {/* Tooltip */}
          <div className="absolute right-16 bg-[#0A2E2B] text-[#FDFBF7] text-[10px] uppercase tracking-widest font-sans font-semibold py-1.5 px-3 rounded-lg border border-[#C5A880]/30 shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {t('chat_tooltip_danna')}
          </div>
        </a>
      </div>

      {/* Floating Ohmie AI Chat Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          onClick={() => setIsChatOpen(true)}
          className="w-14 h-14 bg-[#0A2E2B] text-[#FDFBF7] rounded-full border border-[#C5A880] flex items-center justify-center shadow-lg hover:bg-[#C5A880] hover:text-[#0A2E2B] transition-all duration-300 hover:scale-105 cursor-pointer relative group"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-[#FDFBF7] rounded-full"></span>
          
          {/* Tooltip */}
          <div className="absolute right-16 bg-[#0A2E2B] text-[#FDFBF7] text-[10px] uppercase tracking-widest font-sans font-semibold py-1.5 px-3 rounded-lg border border-[#C5A880]/30 shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {t('chat_tooltip')}
          </div>
        </button>
      </div>

      {/* Support Chat Concierge Drawer */}
      <SupportChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        t={t}
        language={language}
      />

      {/* Booking Widget Modal */}
      {selectedTourForBooking && (
        <BookingWidget 
          tour={selectedTourForBooking}
          onClose={() => setSelectedTourForBooking(null)}
          onBookingSuccess={handleBookingSuccess}
          t={t}
        />
      )}

      {/* Floating Agent Dashboard Trigger (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40">
        <button 
          onClick={() => setIsDashboardOpen(true)}
          className="w-14 h-14 bg-[#0A2E2B] text-[#FDFBF7] rounded-full border border-[#C5A880] flex items-center justify-center shadow-lg hover:bg-[#C5A880] hover:text-[#0A2E2B] transition-all duration-300 hover:scale-105 cursor-pointer relative group"
        >
          <Lock className="w-5 h-5" />
          
          {/* Tooltip */}
          <div className="absolute left-16 bg-[#0A2E2B] text-[#FDFBF7] text-[10px] uppercase tracking-widest font-sans font-semibold py-1.5 px-3 rounded-lg border border-[#C5A880]/30 shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {t('chat_console_tooltip')}
          </div>
        </button>
      </div>

      {/* Agent Dashboard Modal Overlay */}
      {isDashboardOpen && (
        <div className="fixed inset-0 bg-[#2A2725]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-6xl bg-[#FDFBF7] border border-[#C5A880]/40 rounded-3xl p-6 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button 
              onClick={() => setIsDashboardOpen(false)}
              className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-500 hover:text-stone-800 hover:bg-stone-200 transition-colors cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <Dashboard 
              analytics={analytics} 
              calendarSync={calendarSync} 
              isAuthenticated={isAuthenticated}
              onLogin={() => setIsAuthenticated(true)}
              onLogout={handleLogout}
            />
          </div>
        </div>
      )}

      {/* FOMO social proof widget */}
      <FomoWidget t={t} />

      {/* Footer */}
      <Footer t={t} />

    </div>
  );
}

export default App;
