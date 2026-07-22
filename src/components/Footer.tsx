import React, { useState } from 'react';
import { X } from 'lucide-react';

interface FooterProps {
  t: (key: string) => string;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'cancellation' | null>(null);

  // Cleaned paragraphs for Privacy Policy (Aviso de Privacidad)
  const privacyContent = [
    "Aviso de Privacidad de Oh My Tripp",
    "En Oh My Tripp (en adelante, 'la Agencia'), con sede en Playa del Carmen, Quintana Roo, México, estamos comprometidos con la protección y privacidad de tus datos personales.",
    "1. Datos que recopilamos: Para brindarte nuestros servicios, recopilamos los siguientes datos personales: nombre completo, correo electrónico, número de teléfono/WhatsApp, país de origen y detalles de tu viaje (fechas y número de acompañantes).",
    "2. Finalidad del uso de datos: Tus datos serán utilizados exclusivamente para los siguientes fines: procesar reservas y cotizaciones de tours, excursiones y servicios de transporte; contactarte en relación con cambios, confirmaciones o logística de tu viaje; y enviar promociones, boletines informativos y ofertas exclusivas (solo si has dado tu consentimiento previo).",
    "3. Protección de tus datos: Implementamos medidas de seguridad administrativas y técnicas para proteger tus datos personales contra daño, pérdida, alteración, destrucción o el uso no autorizado.",
    "4. Derechos ARCO: Tienes derecho a conocer qué datos personales tenemos de ti, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es tu derecho solicitar la corrección de tu información personal (Rectificación); que la eliminemos de nuestros registros (Cancelación); así como oponerte al uso de tus datos para fines específicos (Oposición). Para ejercer estos derechos, envía un correo a hola@ohmytripp.com.",
    "5. Cambios al Aviso de Privacidad: Nos reservamos el derecho de efectuar en cualquier momento modificaciones a este aviso. Estas modificaciones estarán disponibles al público a través de nuestra página web."
  ];

  // Cleaned paragraphs for Terms & Conditions (Términos y Condiciones)
  const termsContent = [
    "Términos y Condiciones de Servicio - Oh My Tripp",
    "Al reservar un tour o servicio con Oh My Tripp, aceptas los siguientes términos y condiciones:",
    "1. Reservas y Pagos: Todas las reservas están sujetas a disponibilidad. Para confirmar un tour, se requiere el pago de un anticipo o la validación con tarjeta. El saldo restante deberá liquidarse al momento de abordar el transporte o 24 horas antes del tour según la indicación del concierge. Los precios están expresados en USD y pueden estar sujetos a cambios sin previo aviso antes de la confirmación formal.",
    "2. Políticas de Cancelación y Reembolsos: Las cancelaciones y reembolsos se rigen por nuestras políticas detalladas en la sección correspondiente. Te invitamos a leerlas detenidamente.",
    "3. Responsabilidad y Reglas durante los Tours:",
    "• Puntualidad: Es responsabilidad del cliente estar en el punto de encuentro u hotel a la hora acordada. Los tiempos de espera máximos son de 10 minutos.",
    "• Cuidado de la naturaleza: Está estrictamente prohibido el uso de protectores solares o repelentes que no sean biodegradables antes de ingresar a cenotes o arrecifes. Tampoco se permite tocar la fauna marina (como estrellas de mar en El Cielo) ni extraer elementos naturales.",
    "• Salud y seguridad: El cliente debe informar sobre cualquier condición médica relevante antes del tour. La Agencia no se hace responsable por accidentes derivados del incumplimiento de las instrucciones de los guías.",
    "4. Jurisdicción: Para la interpretación y cumplimiento de estos términos, las partes se someten a las leyes y tribunales competentes en el Estado de Quintana Roo, México."
  ];

  // Cleaned paragraphs for Cancellation Policy (Política de Cancelación)
  const cancellationContent = [
    "Política de Cancelación y Reembolsos - Oh My Tripp",
    "Al reservar con Oh My Tripp, aceptas las siguientes políticas de cancelación y reembolso para garantizar una gestión de servicios justa:",
    "1. Cancelaciones por parte del cliente:",
    "• Reembolso Completo: Las cancelaciones realizadas con más de 48 horas de anticipación a la fecha programada del tour tendrán un reembolso del 100% de cualquier anticipo realizado.",
    "• Cargos por Cancelación Tardía: Las cancelaciones realizadas con menos de 48 horas de anticipación, así como el no presentarse al lugar de salida a la hora acordada (No Show), se considerarán canceladas sin posibilidad de reembolso.",
    "2. Cancelaciones por Clima o Fuerza Mayor:",
    "• Reprogramación flexible: Si las autoridades de protección civil o la capitanía de puerto en Quintana Roo cancelan la navegación o las actividades debido al mal clima (huracanes, tormentas, vientos fuertes), Oh My Tripp te ofrecerá la reprogramación inmediata de la actividad.",
    "• Reembolso de Contingencia: En caso de que la reprogramación no sea factible debido a tus fechas de estadía o itinerarios de vuelo, se realizará un reembolso íntegro del 100% del anticipo pagado.",
    "3. Políticas de Reprogramación y Cambios:",
    "• Puedes solicitar cambios de fecha o modificaciones en tu itinerario de forma gratuita hasta 24 horas antes del tour, sujeto siempre a la disponibilidad del operador y a que el clima lo permita."
  ];

  return (
    <footer className="bg-[#0A2E2B] text-[#FDFBF7]/80 border-t border-[#C5A880]/30 py-8 text-center text-xs space-y-2 relative z-30 font-sans">
      <div className="flex justify-center mb-3">
        <img 
          src="images/logo.png" 
          alt="OH¡ MY TRIP Logo" 
          className="h-14 w-auto object-contain brightness-0 invert opacity-80" 
        />
      </div>
      <p className="tracking-wide">
        &copy; 2026 <span className="text-[#C5A880] font-bold tracking-widest">OH¡ MY TRIP</span>. {t('footer_rights')}
      </p>
      <p className="font-body font-light text-[10px] text-[#FDFBF7]/60 max-w-lg mx-auto leading-relaxed">
        {t('footer_badges')}
      </p>
      
      {/* React Legal Links */}
      <div className="flex justify-center flex-wrap gap-4 md:gap-6 pt-2 text-[10px] tracking-widest uppercase text-[#FDFBF7]/40">
        <button 
          onClick={() => setActiveTab('privacy')} 
          className="hover:text-[#C5A880] transition-colors cursor-pointer"
        >
          {t('footer_privacy')}
        </button>
        <span>|</span>
        <button 
          onClick={() => setActiveTab('terms')} 
          className="hover:text-[#C5A880] transition-colors cursor-pointer"
        >
          {t('footer_terms')}
        </button>
        <span>|</span>
        <button 
          onClick={() => setActiveTab('cancellation')} 
          className="hover:text-[#C5A880] transition-colors cursor-pointer"
        >
          {t('footer_cancel')}
        </button>
      </div>

      {/* Legal Modal Overlay (React State Controlled) */}
      {activeTab !== null && (
        <div className="fixed inset-0 bg-[#2A2725]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in text-left">
          <div className="relative w-full max-w-2xl bg-[#FDFBF7] border border-[#C5A880]/40 rounded-3xl p-6 md:p-8 shadow-2xl max-h-[85vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-[#E5DFD5] pb-4 mb-4">
              <h3 className="font-sans text-sm font-bold text-[#0A2E2B] uppercase tracking-wider">
                {activeTab === 'privacy' && t('footer_privacy')}
                {activeTab === 'terms' && t('footer_terms')}
                {activeTab === 'cancellation' && t('footer_cancel')}
              </h3>
              <button 
                onClick={() => setActiveTab(null)}
                className="w-8 h-8 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-500 hover:text-[#0A2E2B] hover:bg-stone-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="flex-grow overflow-y-auto pr-2 space-y-4 font-body text-xs text-[#2A2725]/90 leading-relaxed scrollbar-thin">
              {activeTab === 'privacy' && 
                privacyContent.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "font-sans font-bold text-xs text-[#0A2E2B] mb-2 uppercase tracking-wider" : ""}>
                    {paragraph}
                  </p>
                ))
              }
              {activeTab === 'terms' && 
                termsContent.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "font-sans font-bold text-xs text-[#0A2E2B] mb-2 uppercase tracking-wider" : ""}>
                    {paragraph}
                  </p>
                ))
              }
              {activeTab === 'cancellation' && 
                cancellationContent.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "font-sans font-bold text-xs text-[#0A2E2B] mb-2 uppercase tracking-wider" : ""}>
                    {paragraph}
                  </p>
                ))
              }
            </div>

            {/* Modal Footer */}
            <div className="border-t border-[#E5DFD5] pt-4 mt-4 flex justify-end">
              <button 
                onClick={() => setActiveTab(null)}
                className="bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-[10px] tracking-widest font-semibold py-2.5 px-6 rounded-lg transition-all duration-300 cursor-pointer border border-[#0A2E2B] hover:border-[#C5A880]"
              >
                {t('footer_close')}
              </button>
            </div>

          </div>
        </div>
      )}
    </footer>
  );
};
