import React, { useState } from 'react';
import { Star, ShieldCheck, SquareArrowOutUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../translations';

interface GoogleReviewsProps {
  t: (key: string) => string;
  language: Language;
}

interface Testimonial {
  name: string;
  avatar: string;
  location: string;
  flag: string;
  rating: number;
  date: string;
  text: Record<Language, string>;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({ t, language }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
      location: "Boston, USA",
      flag: "🇺🇸",
      rating: 5,
      date: "14 Jun, 2026",
      text: {
        es: "¡Servicio increíble! Danna organizó un chárter privado en yate a El Cielo y Palancar para mi familia. El snorkel fue espectacular y la comida a bordo deliciosa. ¡Atención premium!",
        en: "Amazing service! Danna organized a private yacht charter to El Cielo and Palancar for my family. The snorkeling was spectacular and food on board was delicious. Premium service!",
        fr: "Service incroyable ! Danna a organisé une location de yacht privé pour El Cielo et Palancar pour ma famille. Le snorkeling était spectaculaire et la nourriture à bord délicieuse. Service premium !",
        pt: "Serviço incrível! Danna organizou um fretamento de iate privado para El Cielo e Palancar para minha família. O snorkel foi espetacular e a comida a bordo deliciosa. Serviço premium!",
        it: "Servizio incredibile! Danna ha organizzato un charter di yacht privato per El Cielo e Palancar per la mia famiglia. Lo snorkeling è stato spettacolare e il cibo a bordo delizioso. Servizio di lusso!"
      }
    },
    {
      name: "Jean-Pierre Blanc",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
      location: "Lyon, France",
      flag: "🇫🇷",
      rating: 5,
      date: "02 Jun, 2026",
      text: {
        es: "El tour privado a las ruinas mayas y el cenote sagrado fue insuperable. El transporte de lujo tenía aire acondicionado perfecto y bebidas frías. Guía muy culto.",
        en: "The private tour to the Mayan ruins and the sacred cenote was second to none. The luxury transport had perfect air conditioning and cold drinks. Highly knowledgeable guide.",
        fr: "La visite privée des ruines mayas et du cénote sacré était inégalée. Le transport de luxe disposait d'une climatisation parfaite et de boissons fraîches. Guide très cultivé.",
        pt: "O passeio privado pelas ruínas maias e pelo cenote sagrado foi insuperável. O transporte de luxo tinha ar condicionado perfeito e bebidas frias. Guia muito culto.",
        it: "Il tour privato delle rovine maya e del cenote sacro non ha avuto rivali. Il trasporto di lusso aveva un'aria condizionata perfetta e bevande fredde. Guida molto colta."
      }
    },
    {
      name: "Mariana Souza",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80",
      location: "São Paulo, Brasil",
      flag: "🇧🇷",
      rating: 5,
      date: "28 May, 2026",
      text: {
        es: "Experiencia espectacular de buceo. Ohmie (IA) me ayudó a pre-reservar y Danna coordinó todo por WhatsApp. Muy seguro para viajar en familia.",
        en: "Spectacular diving experience. Ohmie (AI) helped me pre-book and Danna coordinated everything on WhatsApp. Extremely safe for family travel.",
        fr: "Expérience de plongée spectaculaire. Ohmie (IA) m'a aidé à pré-réserver et Danna a tout coordonné sur WhatsApp. Très sûr pour les voyages en famille.",
        pt: "Experiência espetacular de mergulho. Ohmie (IA) me ajudou a pré-reservar e Danna coordenou tudo pelo WhatsApp. Muito seguro para viajar em família.",
        it: "Esperienza di immersione spettacolare. Ohmie (IA) mi ha aiutato a pre-prenotare e Danna ha coordinato tutto su WhatsApp. Molto sicuro per viaggiare in famiglia."
      }
    },
    {
      name: "Alessandro Rossi",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
      location: "Milano, Italia",
      flag: "🇮🇹",
      rating: 5,
      date: "12 May, 2026",
      text: {
        es: "Tours de boutique muy bien diseñados. Reservamos la combinación de Cenotes y fue mágica. Nada de aglomeraciones, servicio al cliente impecable.",
        en: "Beautifully designed boutique tours. We booked the Cenotes combo and it was magical. No crowds, impeccable customer service.",
        fr: "Excursions boutique magnifiquement conçues. Nous avons réservé le combiné Cénotes et c'était magique. Pas de foule, service client impeccable.",
        pt: "Passeios de boutique lindamente desenhados. Reservamos o combo Cenotes e foi mágico. Sem multidões, atendimento ao cliente impecável.",
        it: "Tour boutique progettati magnificamente. Abbiamo prenotato la combinazione Cenotes ed è stato magico. Niente folla, servizio clienti impeccabile."
      }
    }
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="reviews" className="py-20 bg-glow-radial border-t border-amber-100/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-sm font-semibold tracking-widest text-[#C5A880] uppercase block mb-2 font-body">
              Google Maps Local Pack
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#0A2E2B] mb-3">
              {t('reviews_title')}
            </h2>
            <p className="text-stone-500 max-w-xl font-body">
              {t('reviews_subtitle')}
            </p>
          </div>
          
          {/* Global Google Rating Widget */}
          <div className="mt-6 md:mt-0 flex items-center bg-white p-4 rounded-2xl border border-stone-100 shadow-sm">
            <div className="mr-4">
              <div className="flex items-center gap-1 text-amber-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-xs font-semibold text-stone-500 font-body">
                {t('reviews_rating')}
              </p>
            </div>
            <div className="h-10 w-[1px] bg-stone-200 mr-4"></div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-[#0A2E2B] font-bold hover:text-[#C5A880] transition-colors font-body"
            >
              Google Maps
              <SquareArrowOutUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Carousel Layout for Reviews */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation buttons */}
          <button 
            onClick={prevReview}
            className="absolute left-[-10px] sm:left-[-50px] top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white border border-stone-200 text-stone-600 hover:bg-[#0A2E2B] hover:text-white transition-all shadow-sm cursor-pointer"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button 
            onClick={nextReview}
            className="absolute right-[-10px] sm:right-[-50px] top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white border border-stone-200 text-stone-600 hover:bg-[#0A2E2B] hover:text-white transition-all shadow-sm cursor-pointer"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-100 shadow-md transition-all duration-500 hover:shadow-xl relative overflow-hidden">
            
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0A2E2B] via-[#C5A880] to-[#0A2E2B]"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <img 
                  src={testimonials[currentIndex].avatar} 
                  alt={testimonials[currentIndex].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-100"
                />
                <div>
                  <h4 className="font-bold text-stone-800 text-lg flex items-center gap-1.5 font-body">
                    {testimonials[currentIndex].name}
                    <span className="text-sm font-normal text-stone-400">({testimonials[currentIndex].flag} {testimonials[currentIndex].location})</span>
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-2xs text-[#C5A880] bg-amber-50 px-2 py-0.5 rounded-md font-semibold tracking-wider flex items-center gap-1 uppercase font-body">
                      <ShieldCheck className="w-3 h-3 text-[#C5A880]" />
                      {t('reviews_verified')}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex sm:flex-col items-start sm:items-end gap-2 sm:gap-1 font-body">
                <span className="text-xs text-stone-400">{testimonials[currentIndex].date}</span>
                <span className="text-2xs font-semibold bg-stone-100 text-stone-500 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {t('reviews_local_guide')}
                </span>
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="text-stone-600 text-base sm:text-lg italic font-serif leading-relaxed pl-2 border-l-2 border-amber-200">
              "{testimonials[currentIndex].text[language]}"
            </p>

            {/* Google review micro badge */}
            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400 font-body">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-stone-400 fill-current" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-6.887 4.114-4.636 0-8.4-3.764-8.4-8.4s3.764-8.4 8.4-8.4c2.25 0 4.3.85 5.85 2.4l3.1-3.1C18.15 1.15 15.35 0 12.24 0 5.58 0 0 5.58 0 12.24s5.58 12.24 12.24 12.24c6.85 0 12.24-4.8 12.24-12.24 0-.85-.1-1.45-.24-1.955H12.24z"/>
                </svg>
                Google Verified Reviewer
              </span>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#0A2E2B] font-bold hover:underline flex items-center gap-1"
              >
                {t('reviews_write')}
                <SquareArrowOutUpRight className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-6 bg-[#0A2E2B]' : 'bg-stone-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
