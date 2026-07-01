import React from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';

interface HeroProps {
  t: (key: string) => string;
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section className="relative pt-32 pb-20 md:py-40 bg-transparent overflow-hidden">
      <div className="w-11/12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Custom Spaced Typography & Gold Lines */}
        <div className="lg:col-span-5 flex flex-col justify-center animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#C5A880]" />
            <span className="font-sans uppercase text-[10px] tracking-[0.2em] font-semibold text-[#AC8A60]">
              {t('hero_tag')}
            </span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#0A2E2B] leading-[1.05] mb-6">
            {t('hero_title_1')} <br />
            <span className="italic font-normal text-[#C5A880]">{t('hero_title_2')}</span>
          </h1>
          
          {/* Thin, elegant gold dividing line */}
          <div className="w-24 h-[1px] bg-[#C5A880] my-6"></div>
          
          <p className="font-body text-base text-[#2A2725]/85 leading-relaxed mb-8 max-w-md">
            {t('hero_desc')}
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <a 
              href="#tours-section" 
              className="group flex items-center gap-2 bg-[#0A2E2B] text-[#FDFBF7] font-sans uppercase text-xs tracking-widest font-semibold px-8 py-4 rounded-xl border border-[#0A2E2B] hover:bg-transparent hover:text-[#0A2E2B] transition-all duration-300 h-14 hover-gold-glow animate-gold-glow"
            >
              {t('hero_btn_explore')}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://wa.me/529841234567?text=Hola%20Danna!%20Vi%20tu%20sitio%20web%20y%20me%20gustar%C3%ADa%20que%20me%20ayudes%20a%20planear%20mi%20viaje.%20%F0%9F%8C%B4"
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 bg-white border border-[#C5A880]/30 hover:border-[#C5A880]/70 p-2 px-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer hover:scale-[1.02] h-14 animate-float hover-gold-glow"
            >
              {/* Avatar circle with gold border & status dot */}
              <div className="relative shrink-0">
                <img 
                  src="images/dana.webp" 
                  alt="Danna Concierge" 
                  className="w-10 h-10 rounded-full border border-[#C5A880] object-cover shadow-sm bg-[#FDFBF7]"
                />
                <span className="absolute bottom-0 right-0 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366] border border-white"></span>
                </span>
              </div>
              <div className="text-left">
                <h4 className="font-sans text-[11px] uppercase tracking-wider font-bold text-[#0A2E2B] group-hover:text-[#AC8A60] transition-colors leading-tight">
                  {t('hero_btn_chat')}
                </h4>
                <p className="text-[9px] text-stone-400 font-sans tracking-wide leading-none mt-0.5">
                  {t('hero_subtitle_danna')}
                </p>
              </div>
            </a>
          </div>
        </div>
        
        {/* Right Column: Asymmetrical Cover Photo with Zoom Hover */}
        <div className="lg:col-span-7 relative h-[350px] md:h-[500px] w-full overflow-hidden rounded-2xl border border-[#E5DFD5] shadow-xl group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(10, 46, 43, 0.05), rgba(10, 46, 43, 0.4)), url('images/hero.webp')` 
            }}
            role="img"
            aria-label="Bahía espectacular en la Riviera Maya"
          />
          {/* Decorative Corner Borders in Gold */}
          <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-[#C5A880] pointer-events-none"></div>
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-[#C5A880] pointer-events-none"></div>
          
          <div className="absolute bottom-8 left-8 text-[#FDFBF7] max-w-sm">
            <span className="font-mono text-2xs uppercase tracking-widest text-[#C5A880] block mb-1">
              {t('hero_img_desc_label')}
            </span>
            <p className="font-serif text-2xl font-light tracking-wide italic">
              {t('hero_img_desc_val')}
            </p>
          </div>
        </div>
        
      </div>
    </section>
  );
};
