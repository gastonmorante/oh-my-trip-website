import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Search, 
  Copy, 
  Check, 
  Shield,
  Stethoscope,
  Building,
  Navigation
} from 'lucide-react';

interface ContactDirectoryItem {
  id: string;
  category: 'security' | 'health' | 'consulate' | 'travel';
  title: string;
  number: string;
  description: string;
}

interface ContactSectionProps {
  t: (key: string) => string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ t }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'security' | 'health' | 'consulate' | 'travel'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const contacts: ContactDirectoryItem[] = [
    // 1. Seguridad
    {
      id: "911",
      category: "security",
      title: "Emergencias General",
      number: "911",
      description: "Línea única de emergencias nacional para policía, ambulancias y bomberos."
    },
    {
      id: "pol-tur-pdc",
      category: "security",
      title: "Policía Turística Playa del Carmen",
      number: "+52 984 877 3340",
      description: "Asistencia directa y seguridad a visitantes en la zona turística y Quinta Avenida."
    },
    {
      id: "pol-tur-tulum",
      category: "security",
      title: "Policía Turística Tulum",
      number: "+52 984 871 2000",
      description: "Asistencia y patrullaje de seguridad para turistas en la zona costera y centro de Tulum."
    },
    {
      id: "guardia-nacional",
      category: "security",
      title: "Guardia Nacional Playa del Carmen",
      number: "+52 984 873 0084",
      description: "Cuerpo de seguridad federal para carreteras y zonas de jurisdicción nacional."
    },
    {
      id: "bomberos-pdc",
      category: "security",
      title: "Bomberos Playa del Carmen",
      number: "+52 984 879 3670",
      description: "Estación de bomberos local para control de siniestros y rescates."
    },
    // 2. Salud
    {
      id: "cruz-roja-pdc",
      category: "health",
      title: "Cruz Roja Playa del Carmen",
      number: "+52 984 873 1233",
      description: "Servicio de paramédicos, ambulancias y atención médica de urgencias básicas."
    },
    {
      id: "hosp-gen-pdc",
      category: "health",
      title: "Hospital General Playa del Carmen",
      number: "+52 984 206 1700",
      description: "Hospital público principal para atención médica general y urgencias hospitalarias."
    },
    {
      id: "hospiten-rm",
      category: "health",
      title: "Hospiten Riviera Maya",
      number: "+52 984 803 1002",
      description: "Hospital privado premium con atención médica especializada y de urgencias 24 horas."
    },
    {
      id: "costamed-pdc",
      category: "health",
      title: "Hospital CostaMed Playa del Carmen",
      number: "+52 984 803 7777",
      description: "Red de hospitales privados con servicios médicos y laboratorio clínico de urgencia."
    },
    // 3. Consulados
    {
      id: "cons-usa",
      category: "consulate",
      title: "Consulado de EE. UU. (Playa del Carmen)",
      number: "+52 998 883 0245",
      description: "Agencia consular oficial para asistencia legal y trámites de ciudadanos estadounidenses."
    },
    {
      id: "cons-canada",
      category: "consulate",
      title: "Consulado de Canadá (Playa del Carmen)",
      number: "+52 984 803 2416",
      description: "Agencia consular oficial para asistencia consular a ciudadanos canadienses."
    },
    {
      id: "cons-italia",
      category: "consulate",
      title: "Consulado de Italia (Playa del Carmen)",
      number: "+52 984 147 6223",
      description: "Oficina de representación consular para ciudadanos italianos en Quintana Roo."
    },
    {
      id: "cons-uk",
      category: "consulate",
      title: "Consulado del Reino Unido (Cancún)",
      number: "+52 998 881 0100",
      description: "Asistencia consular y servicios consulares para ciudadanos británicos."
    },
    {
      id: "cons-francia",
      category: "consulate",
      title: "Consulado de Francia (Cancún)",
      number: "+52 998 214 7421",
      description: "Agencia consular oficial francesa para asistencia y salvoconductos."
    },
    // 4. Transporte
    {
      id: "ado-pdc",
      category: "travel",
      title: "ADO Terminal Playa del Carmen",
      number: "+52 984 873 0109",
      description: "Estación de autobuses principal para traslados terrestres interurbanos y al aeropuerto."
    },
    {
      id: "aeropuerto-cun",
      category: "travel",
      title: "Aeropuerto Internacional de Cancún",
      number: "+52 998 848 7200",
      description: "Línea de información de vuelos, aerolíneas y asistencia en terminales del aeropuerto."
    },
    {
      id: "ferry-cozumel",
      category: "travel",
      title: "Cozumel Ferry - Ultramar",
      number: "+52 998 293 9024",
      description: "Terminal marítima y venta de boletos para cruce de pasajeros Playa del Carmen - Cozumel."
    }
  ];

  const handleCopy = (id: string, num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter logic
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.number.includes(searchTerm);
      
    const matchesCategory = selectedCategory === 'all' || contact.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security': return <Shield className="w-4 h-4 text-red-600" />;
      case 'health': return <Stethoscope className="w-4 h-4 text-emerald-600" />;
      case 'consulate': return <Building className="w-4 h-4 text-blue-600" />;
      case 'travel': return <Navigation className="w-4 h-4 text-[#AC8A60]" />;
      default: return <Phone className="w-4 h-4 text-stone-600" />;
    }
  };

  const categoriesList = [
    { id: 'all', label: t('contact_tab_all'), count: contacts.length },
    { id: 'security', label: t('contact_tab_security'), count: contacts.filter(c => c.category === 'security').length },
    { id: 'health', label: t('contact_tab_health'), count: contacts.filter(c => c.category === 'health').length },
    { id: 'consulate', label: t('contact_tab_consulate'), count: contacts.filter(c => c.category === 'consulate').length },
    { id: 'travel', label: t('contact_tab_travel'), count: contacts.filter(c => c.category === 'travel').length }
  ] as const;

  return (
    <section id="contact-section" className="py-16 md:py-24 border-t border-[#E5DFD5] bg-transparent">
      <div className="w-11/12 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-2xs uppercase tracking-[0.15em] text-[#AC8A60] block mb-1">
            {t('contact_tag')}
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-black tracking-tight text-[#0A2E2B] leading-none uppercase">
            {t('contact_title')}
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C5A880] mx-auto my-4"></div>
          <p className="font-body text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
            {t('contact_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Company Card & WhatsApp with Danna */}
          <div className="lg:col-span-5 bg-white border border-[#C5A880]/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="font-sans text-sm font-semibold text-[#0A2E2B] uppercase tracking-widest border-b border-[#E5DFD5] pb-2">
              {t('contact_agency')}
            </h3>
            
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <img 
                  src="images/dana.webp" 
                  alt="Danna Concierge" 
                  className="w-16 h-16 rounded-full border-2 border-[#C5A880] object-cover shadow-sm bg-[#FDFBF7]"
                />
                <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#25D366] border border-white"></span>
                </span>
              </div>
              <div>
                <h4 className="font-sans text-xs uppercase tracking-wider font-bold text-[#0A2E2B]">
                  {t('contact_danna_title')}
                </h4>
                <p className="text-[10px] text-stone-400 font-sans tracking-wide">
                  {t('contact_danna_subtitle')}
                </p>
              </div>
            </div>

            <p className="font-body text-xs text-stone-600 leading-relaxed">
              {t('contact_danna_desc')}
            </p>

            <a 
              href="https://wa.me/529843336000?text=Hola%20Danna!%20Me%20gustar%C3%ADa%20que%20me%20ayudes%20a%20coordinar%20mi%20viaje%20a%20la%20Riviera%20Maya.%20%F0%9F%8C%B4"
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans uppercase text-xs tracking-widest font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm cursor-pointer hover:scale-[1.02] hover-gold-glow"
            >
              <Phone className="w-4 h-4" />
              {t('contact_danna_btn')}
            </a>

            <div className="space-y-3 pt-4 border-t border-stone-100 text-xs font-body text-[#2A2725]/85">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#AC8A60]" />
                <span className="font-mono text-[11px] text-[#0A2E2B]">contacto@ohmytrip.mx</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#AC8A60]" />
                <span className="font-mono text-[11px] text-[#0A2E2B]">+52 984 333 6000</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#AC8A60]" />
                <span className="font-sans text-[11px] text-[#0A2E2B]">Playa del Carmen, Quintana Roo, México</span>
              </div>
            </div>
          </div>

          {/* Right Column: Emergency & Assistance Directory Grid */}
          <div className="lg:col-span-7 bg-white border border-stone-200/60 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-col gap-4 border-b border-[#E5DFD5] pb-2">
              <h3 className="font-sans text-sm font-semibold text-[#0A2E2B] uppercase tracking-widest">
                {t('contact_directory')}
              </h3>
              
              {/* Search input with premium styling */}
              <div className="relative">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                <input 
                  type="text"
                  placeholder={t('contact_search_placeholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 border border-stone-200 rounded-xl font-body text-xs focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880]/30 transition-all bg-[#FDFBF7]"
                />
              </div>
            </div>

            {/* Categories filter tabs */}
            <div className="flex flex-wrap gap-1.5">
              {categoriesList.map(cat => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`font-sans text-[10px] uppercase tracking-wider font-semibold py-1.5 px-3.5 rounded-full border transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                      isActive 
                        ? 'bg-[#0A2E2B] text-[#FDFBF7] border-[#0A2E2B]' 
                        : 'bg-white text-stone-600 border-stone-200 hover:border-[#C5A880] hover:text-[#0A2E2B]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-[#C5A880] text-[#0A2E2B] font-bold' : 'bg-stone-100 text-stone-500 font-medium'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Contacts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
              {filteredContacts.length > 0 ? (
                filteredContacts.map(contact => (
                  <div key={contact.id} className="border border-stone-100 hover:border-[#C5A880]/30 rounded-2xl p-4 bg-[#FDFBF7] flex flex-col justify-between gap-3 transition-colors duration-300">
                    <div className="flex gap-2.5 items-start">
                      <div className="shrink-0 mt-0.5 p-1.5 bg-white border border-stone-200/50 rounded-lg shadow-2sm">
                        {getCategoryIcon(contact.category)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-sans text-xs font-bold text-[#0A2E2B] leading-tight">
                          {contact.title}
                        </h4>
                        <p className="font-body text-[10px] text-stone-500 leading-relaxed">
                          {contact.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Action buttons at bottom of card */}
                    <div className="flex items-center justify-between pt-2 border-t border-stone-200/30 mt-1">
                      <a 
                        href={`tel:${contact.number.replace(/\s+/g, '')}`}
                        className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#0A2E2B] hover:text-[#C5A880] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>{contact.number}</span>
                      </a>
                      
                      <button
                        onClick={() => handleCopy(contact.id, contact.number)}
                        className="p-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 transition-colors text-stone-500 hover:text-[#0A2E2B] cursor-pointer flex items-center justify-center"
                        title="Copiar número"
                      >
                        {copiedId === contact.id ? (
                          <Check className="w-3.5 h-3.5 text-green-600 animate-pulse" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-stone-400 font-body text-xs">
                  {t('contact_no_results')}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
