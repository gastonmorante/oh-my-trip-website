import React, { useState } from 'react';
import { Calendar, User, BookOpen, X, ArrowRight } from 'lucide-react';

interface VlogSectionProps {
  t: (key: string) => string;
}

interface Article {
  id: string;
  image: string;
  dateKey: string;
  titleKey: string;
  summaryKey: string;
  p1Key: string;
  p2Key: string;
  p3Key: string;
  author: string;
  readTime: string;
}

export const VlogSection: React.FC<VlogSectionProps> = ({ t }) => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const articles: Article[] = [
    {
      id: "cozumel-el-cielo",
      image: "images/cozumel.webp",
      dateKey: "vlog_cozumel_date",
      titleKey: "vlog_cozumel_title",
      summaryKey: "vlog_cozumel_summary",
      p1Key: "vlog_cozumel_p1",
      p2Key: "vlog_cozumel_p2",
      p3Key: "vlog_cozumel_p3",
      author: "Danna Concierge",
      readTime: "4 min read"
    }
  ];

  return (
    <section id="vlog" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest text-[#C5A880] uppercase block mb-3 font-body">
            {t('vlog_tag')}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#0A2E2B] mb-4">
            {t('vlog_title')}
          </h2>
          <div className="w-16 h-1 bg-[#C5A880] mx-auto mb-6"></div>
          <p className="text-stone-500 max-w-xl mx-auto font-body">
            {t('vlog_desc')}
          </p>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {articles.map((article) => (
            <div 
              key={article.id}
              className="bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={t(article.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#0A2E2B] text-white text-2xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full font-body">
                  Eco-Travel
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Meta details */}
                <div className="flex items-center gap-4 text-stone-400 text-xs mb-4 font-body">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {t(article.dateKey)}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {article.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif font-bold text-stone-800 mb-3 group-hover:text-[#C5A880] transition-colors line-clamp-2">
                  {t(article.titleKey)}
                </h3>

                {/* Summary */}
                <p className="text-stone-500 text-sm font-body leading-relaxed mb-6 flex-grow line-clamp-3">
                  {t(article.summaryKey)}
                </p>

                {/* Read Button */}
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="flex items-center gap-2 text-[#0A2E2B] font-bold text-sm hover:text-[#C5A880] transition-colors self-start font-body cursor-pointer"
                >
                  {t('vlog_read_more')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Immersive Modal View */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative border border-stone-100 flex flex-col">
              
              {/* Header Banner */}
              <div className="relative h-64 sm:h-72 overflow-hidden flex-shrink-0">
                <img 
                  src={selectedArticle.image} 
                  alt={t(selectedArticle.titleKey)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-all border border-white/20 cursor-pointer"
                  aria-label={t('vlog_close')}
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Article Header Details */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-semibold tracking-wider bg-[#C5A880] px-2.5 py-1 rounded-full uppercase mb-3 inline-block font-body">
                    Eco-Conservation
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white mb-2 leading-tight">
                    {t(selectedArticle.titleKey)}
                  </h3>
                  <div className="flex items-center gap-4 text-white/80 text-xs font-body mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {t(selectedArticle.dateKey)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {selectedArticle.author}
                    </span>
                    <span>•</span>
                    <span>{selectedArticle.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-stone-600 font-body text-base leading-relaxed flex-grow">
                {/* Section 1 - Intro */}
                <p className="font-serif text-lg text-stone-700 italic border-l-4 border-amber-200 pl-4 bg-amber-50/20 py-2 rounded-r-xl">
                  {t(selectedArticle.p1Key)}
                </p>

                {/* Section 2 - Arrival & Eco-Travel */}
                <div className="prose max-w-none text-stone-600">
                  <p className="whitespace-pre-line">
                    {t(selectedArticle.p2Key)}
                  </p>
                </div>

                {/* Section 3 - Conservation Guidelines */}
                <div className="bg-[#0A2E2B]/5 rounded-2xl p-5 sm:p-6 border border-[#0A2E2B]/10">
                  <h4 className="font-serif font-bold text-[#0A2E2B] text-lg mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#C5A880]" />
                    Consejos del Operador Local
                  </h4>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-stone-700 font-body">
                    {t(selectedArticle.p3Key)}
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end flex-shrink-0 rounded-b-3xl">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-[#0A2E2B] text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-[#C5A880] transition-colors font-body cursor-pointer"
                >
                  {t('vlog_close')}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
