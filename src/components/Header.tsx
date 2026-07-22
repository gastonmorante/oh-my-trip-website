import React, { useState, useEffect } from 'react';
import { Compass, MessageSquare, Mail, Sparkles, ChevronDown, Menu, X } from 'lucide-react';
import { LANGUAGES } from '../translations';
import type { Language } from '../translations';

interface HeaderProps {
  onOpenChat: () => void;
  currentLanguage: Language;
  onChangeLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenChat, 
  currentLanguage, 
  onChangeLanguage, 
  t 
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeLang = LANGUAGES.find(l => l.id === currentLanguage) || LANGUAGES[0];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-300 flex items-center ${
      scrolled 
        ? 'h-16 bg-[#FDFBF7]/95 shadow-md border-amber-100/30' 
        : 'h-20 bg-[#FDFBF7]/90 border-[#E5DFD5]'
    }`}>
      <div className="w-11/12 max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="flex items-center shrink-0">
          <img 
            src="images/logo.png" 
            alt="OH¡ MY TRIP" 
            className={`transition-all duration-300 ${scrolled ? 'h-10' : 'h-14'} w-auto object-contain`} 
          />
        </a>
        
        {/* Desktop Navigation Link row */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          <a href="#tours-section" className="flex items-center gap-1.5 font-sans uppercase text-[10px] md:text-xs tracking-widest font-semibold text-[#2A2725]/75 hover:text-[#0A2E2B] hover:bg-[#C5A880]/10 px-2.5 md:px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap">
            <Compass className="w-3.5 h-3.5 text-[#AC8A60] hidden sm:inline" />
            {t('nav_excursions')}
          </a>
          <a href="#custom-itinerary-section" className="flex items-center gap-1.5 font-sans uppercase text-[10px] md:text-xs tracking-widest font-semibold text-[#2A2725]/75 hover:text-[#0A2E2B] hover:bg-[#C5A880]/10 px-2.5 md:px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-[#AC8A60] hidden sm:inline" />
            {t('nav_custom')}
          </a>
          <a href="#contact-section" className="flex items-center gap-1.5 font-sans uppercase text-[10px] md:text-xs tracking-widest font-semibold text-[#2A2725]/75 hover:text-[#0A2E2B] hover:bg-[#C5A880]/10 px-2.5 md:px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap">
            <Mail className="w-3.5 h-3.5 text-[#AC8A60] hidden sm:inline" />
            {t('nav_contact')}
          </a>
          <button 
            onClick={onOpenChat}
            className="flex items-center gap-1.5 font-sans uppercase text-[10px] md:text-xs tracking-widest font-semibold text-[#2A2725]/75 hover:text-[#0A2E2B] hover:bg-[#C5A880]/10 px-2.5 md:px-4 py-2 rounded-full cursor-pointer transition-all duration-300 whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#AC8A60] hidden sm:inline" />
            {t('nav_chat')}
          </button>

          {/* Multilingual Flag Dropdown */}
          <div className="relative ml-2">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 font-sans text-xs uppercase tracking-wider font-semibold text-[#0A2E2B] bg-[#C5A880]/15 hover:bg-[#C5A880]/30 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer border border-[#C5A880]/20"
            >
              <span className="text-sm leading-none">{activeLang.flag}</span>
              <span className="font-sans text-[9px] tracking-widest font-bold hidden xs:inline">{activeLang.id.toUpperCase()}</span>
              <ChevronDown className={`w-2.5 h-2.5 text-[#AC8A60] transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-32 bg-[#FDFBF7] border border-[#C5A880]/30 rounded-2xl shadow-xl z-50 overflow-hidden animate-fade-in p-1">
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        onChangeLanguage(lang.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-left font-sans text-xs font-semibold hover:bg-[#0A2E2B]/5 cursor-pointer transition-colors ${
                        currentLanguage === lang.id ? 'text-[#AC8A60] bg-[#C5A880]/10' : 'text-[#0A2E2B]'
                      }`}
                    >
                      <span className="text-base leading-none">{lang.flag}</span>
                      <span className="text-[10px] tracking-wide">{lang.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Mobile Navigation Toggle Button */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Language Button */}
          <div className="relative">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 font-sans text-xs uppercase tracking-wider font-semibold text-[#0A2E2B] bg-[#C5A880]/15 hover:bg-[#C5A880]/30 px-2.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer border border-[#C5A880]/20"
            >
              <span className="text-xs leading-none">{activeLang.flag}</span>
              <span className="font-sans text-[8px] tracking-widest font-bold">{activeLang.id.toUpperCase()}</span>
              <ChevronDown className="w-2 h-2 text-[#AC8A60]" />
            </button>
            
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-32 bg-[#FDFBF7] border border-[#C5A880]/30 rounded-2xl shadow-xl z-50 overflow-hidden animate-fade-in p-1">
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        onChangeLanguage(lang.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-left font-sans text-xs font-semibold hover:bg-[#0A2E2B]/5 cursor-pointer transition-colors ${
                        currentLanguage === lang.id ? 'text-[#AC8A60] bg-[#C5A880]/10' : 'text-[#0A2E2B]'
                      }`}
                    >
                      <span className="text-base leading-none">{lang.flag}</span>
                      <span className="text-[10px] tracking-wide">{lang.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Hamburger Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#0A2E2B] hover:bg-[#C5A880]/10 rounded-xl transition-colors cursor-pointer border border-[#E5DFD5] bg-white flex items-center justify-center"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu Drawer */}
      {mobileMenuOpen && (
        <>
          <div className={`fixed inset-0 bg-[#2A2725]/30 backdrop-blur-2xs z-40 md:hidden transition-all duration-300 ${scrolled ? 'top-16' : 'top-20'}`} onClick={() => setMobileMenuOpen(false)} />
          <div className={`absolute left-0 w-full bg-[#FDFBF7] border-b border-[#E5DFD5] shadow-lg p-5 z-45 md:hidden flex flex-col gap-3 animate-fade-in transition-all duration-300 ${scrolled ? 'top-16' : 'top-20'}`}>
            <a 
              href="#tours-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 font-sans uppercase text-[11px] tracking-widest font-bold text-[#0A2E2B] bg-[#0A2E2B]/5 hover:bg-[#C5A880]/10 px-4 py-3 rounded-xl transition-all duration-300 no-underline"
            >
              <Compass className="w-4 h-4 text-[#AC8A60]" />
              {t('nav_excursions')}
            </a>
            <a 
              href="#custom-itinerary-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 font-sans uppercase text-[11px] tracking-widest font-bold text-[#0A2E2B] bg-[#0A2E2B]/5 hover:bg-[#C5A880]/10 px-4 py-3 rounded-xl transition-all duration-300 no-underline"
            >
              <Sparkles className="w-4 h-4 text-[#AC8A60]" />
              {t('nav_custom')}
            </a>
            <a 
              href="#contact-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 font-sans uppercase text-[11px] tracking-widest font-bold text-[#0A2E2B] bg-[#0A2E2B]/5 hover:bg-[#C5A880]/10 px-4 py-3 rounded-xl transition-all duration-300 no-underline"
            >
              <Mail className="w-4 h-4 text-[#AC8A60]" />
              {t('nav_contact')}
            </a>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenChat(); }}
              className="flex items-center gap-3 font-sans uppercase text-[11px] tracking-widest font-bold text-[#0A2E2B] bg-[#0A2E2B]/5 hover:bg-[#C5A880]/10 px-4 py-3 rounded-xl transition-all duration-300 text-left cursor-pointer border-none"
            >
              <MessageSquare className="w-4 h-4 text-[#AC8A60]" />
              {t('nav_chat')}
            </button>
          </div>
        </>
      )}
    </header>
  );
};
