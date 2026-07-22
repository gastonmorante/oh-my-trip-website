import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Sparkles } from 'lucide-react';
import type { Language } from '../translations';

interface ChatMessage {
  sender: 'user' | 'ohmie';
  text: string;
}

interface SupportChatProps {
  isOpen: boolean;
  onClose: () => void;
  t: (key: string) => string;
  language: Language;
}

export const SupportChat: React.FC<SupportChatProps> = ({ isOpen, onClose, t, language }) => {
  const [prevLanguage, setPrevLanguage] = useState(language);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { sender: 'ohmie', text: t('chat_intro') }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle message history translation on language change during render
  if (language !== prevLanguage) {
    setPrevLanguage(language);
    setMessages(prev => {
      if (prev.length <= 1) {
        return [{ sender: 'ohmie', text: t('chat_intro') }];
      }
      if (prev.length > 1 && prev[0].sender === 'ohmie') {
        const updated = [...prev];
        updated[0] = { sender: 'ohmie', text: t('chat_intro') };
        return updated;
      }
      return prev;
    });
  }

  if (!isOpen) return null;

  // Send message
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const newMsg: ChatMessage = { sender: 'user', text };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map(m => ({ sender: m.sender, text: m.text })),
          userMessage: text
        })
      });

      const data = await response.json();
      setIsTyping(false);
      
      if (response.ok && data.response) {
        setMessages(prev => [...prev, { sender: 'ohmie', text: data.response }]);
      } else {
        throw new Error(data.error || 'Ohmie tuvo un breve mareo caribeño.');
      }
    } catch {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        sender: 'ohmie',
        text: language === 'en' 
          ? "Oops! The signal cut out on my reef. 🐠 But don't worry, you can book securely with Stripe on our tours page or download your .ICS file at any time. Would you like to try again?"
          : language === 'fr'
          ? "Oups! Le signal a été coupé sur mon récif. 🐠 Mais ne vous inquiétez pas, vous pouvez réserver en toute sécurité avec Stripe sur notre page de circuits ou télécharger votre fichier .ICS à tout moment. Voulez-vous réessayer?"
          : language === 'pt'
          ? "Ops! O sinal caiu no meu recife. 🐠 Mas não se preocupe, você pode reservar com segurança usando Stripe na nossa página de passeios ou baixar o arquivo .ICS a qualquer momento. Gostaria de tentar novamente?"
          : language === 'it'
          ? "Oops! Si è interrotto il segnale sulla mia barriera corallina. 🐠 Ma non preoccuparti, puoi prenotare in sicurezza con Stripe nella nostra pagina dei tour o scaricare il tuo file .ICS in qualsiasi momento. Vuoi riprovare?"
          : "¡Ay caray! Se cortó la señal en mi arrecife. 🐠 Pero no te preocupes, puedes reservar de forma segura con Stripe en nuestra página de tours o descargar tu archivo .ICS en cualquier momento. ¿Deseas intentarlo de nuevo?"
      }]);
    }
  };

  // Get localized suggestions chips
  const getSuggestions = () => {
    switch (language) {
      case 'en':
        return [
          { display: "🌴 Popular Excursions", send: "Popular Excursions" },
          { display: "💳 Is Stripe secure?", send: "Is Stripe secure?" },
          { display: "📅 Download .ICS file", send: "Download .ICS file" }
        ];
      case 'fr':
        return [
          { display: "🌴 Excursions populaires", send: "Excursions populaires" },
          { display: "💳 Stripe est-il sécurisé?", send: "Stripe est-il sécurisé?" },
          { display: "📅 Télécharger le fichier .ICS", send: "Télécharger le fichier .ICS" }
        ];
      case 'pt':
        return [
          { display: "🌴 Passeios populares", send: "Passeios populares" },
          { display: "💳 O Stripe é seguro?", send: "O Stripe é seguro?" },
          { display: "📅 Baixar arquivo .ICS", send: "Baixar arquivo .ICS" }
        ];
      case 'it':
        return [
          { display: "🌴 Escursioni popolari", send: "Escursioni popolari" },
          { display: "💳 Stripe è sicuro?", send: "Stripe è sicuro?" },
          { display: "📅 Scarica il file .ICS", send: "Scarica il file .ICS" }
        ];
      default:
        return [
          { display: "🌴 Excursiones populares", send: "Excursiones populares" },
          { display: "💳 ¿Es seguro Stripe?", send: "¿Es seguro Stripe?" },
          { display: "📅 Descargar archivo .ICS", send: "Descargar archivo .ICS" }
        ];
    }
  };

  return (
    <div className="fixed bottom-0 right-0 md:bottom-6 md:right-6 w-full md:w-[380px] h-full md:h-[550px] bg-[#FDFBF7] border border-[#C5A880]/30 rounded-t-2xl md:rounded-2xl shadow-2xl z-100 flex flex-col overflow-hidden animate-slide-in">
      
      {/* Chat Header in deep emerald #0A2E2B with gold trims */}
      <div className="bg-[#0A2E2B] border-b border-[#C5A880] p-4 flex justify-between items-center text-[#FDFBF7]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src="images/ohmie.webp" 
              alt="Ohmie Avatar" 
              className="w-10 h-10 rounded-full border border-[#C5A880] bg-[#FDFBF7]"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-[#0A2E2B] rounded-full"></span>
          </div>
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.15em] font-semibold text-[#C5A880]">
              Ohmie AI Concierge
            </h4>
            <span className="block text-[9px] text-[#FDFBF7]/60 tracking-wider">
              Resort Guest Services 🌴 Online
            </span>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Human Concierge WhatsApp Banner */}
      <div className="bg-[#C5A880]/15 border-b border-[#C5A880]/30 px-4 py-2.5 flex items-center justify-between gap-2 text-[10px] font-sans">
        <span className="text-[#0A2E2B] font-semibold tracking-wider uppercase">
          {t('chat_banner_question')}
        </span>
        <a 
          href="https://wa.me/529843336000?text=Hola%20Danna!%20Estoy%20chateando%20con%20Ohmie%20y%20me%20gustar%C3%ADa%20que%20me%20ayudes%20personalmente.%20%F0%9F%8C%B4"
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-2.5 py-1 rounded font-bold tracking-widest uppercase transition-all flex items-center gap-1 shadow-sm shrink-0 hover:scale-105"
        >
          {t('chat_banner_btn')}
        </a>
      </div>

      {/* Messages Dialogue Area */}
      <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-glow-radial bg-[#FDFBF7]">
        {messages.map((m, idx) => (
          <div 
            key={idx}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed shadow-sm ${
              m.sender === 'user'
                ? 'bg-[#C5A880]/20 text-[#2A2725] border border-[#C5A880]/30 rounded-tr-none'
                : 'bg-[#0A2E2B] text-[#FDFBF7] border border-[#C5A880]/40 rounded-tl-none space-y-1'
            }`}>
              {m.sender === 'ohmie' && (
                <div className="flex items-center gap-1 text-[8px] font-sans tracking-widest text-[#C5A880] uppercase font-bold mb-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  {t('chat_bubble_avatar_label')}
                </div>
              )}
              <p className="whitespace-pre-line font-body font-light">
                {m.text}
              </p>
            </div>
          </div>
        ))}
        
        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="max-w-[85%] bg-[#0A2E2B] text-[#FDFBF7] border border-[#C5A880]/40 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#C5A880] rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-[#C5A880] rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-[#C5A880] rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions Chips */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto border-t border-stone-100 bg-[#FDFBF7] no-scrollbar">
        {getSuggestions().map((chip, i) => (
          <button 
            key={i}
            onClick={() => handleSendMessage(chip.send)}
            className="flex-shrink-0 font-sans text-[10px] text-[#0A2E2B] border border-[#C5A880] hover:bg-[#C5A880]/20 rounded-full px-3 py-1 cursor-pointer transition-colors"
          >
            {chip.display}
          </button>
        ))}
      </div>

      {/* Chat Form Input */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
        className="p-3 border-t border-[#E5DFD5] bg-[#FDFBF7] flex gap-2"
      >
        <input 
          type="text"
          placeholder={t('chat_placeholder')}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          required
          className="flex-grow h-10 border border-stone-300 rounded-xl px-4 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
        />
        <button 
          type="submit"
          className="w-10 h-10 rounded-xl bg-[#0A2E2B] text-[#FDFBF7] hover:bg-[#C5A880] hover:text-[#0A2E2B] flex items-center justify-center transition-colors border border-[#0A2E2B] hover:border-[#C5A880] cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
      
    </div>
  );
};
