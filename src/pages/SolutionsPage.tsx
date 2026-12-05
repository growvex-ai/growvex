import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../i18n/translations';
import { Cpu, Bot, Globe, UtensilsCrossed, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface SolutionsPageProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ setCurrentPage, language }) => {
  const t = translations[language].solutionsPage;
  const solT = translations[language].solutionsOverview;
  const isAr = language === 'ar';

  const iconsMap = [
    <Cpu className="w-6 h-6 text-[#D6B36A]" />,
    <Bot className="w-6 h-6 text-[#D6B36A]" />,
    <Globe className="w-6 h-6 text-[#D6B36A]" />,
    <UtensilsCrossed className="w-6 h-6 text-[#D6B36A]" />,
    <Sparkles className="w-6 h-6 text-[#D6B36A]" />,
  ];

  const pageTargets: PageId[] = [
    'ai-automation',
    'ai-assistants',
    'web-development',
    'restaurant-systems',
    'contact',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
          {isAr ? 'حلولنا الشاملة' : 'Growvex Portfolio'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          {t.title}
        </h1>
        <p className="text-gray-300 text-base sm:text-lg">
          {t.subtitle}
        </p>
      </div>

      {/* Solutions Detailed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {solT.services.map((service, index) => {
          const target = pageTargets[index] || 'contact';

          return (
            <div
              key={service.id}
              className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#D6B36A] transition-all group"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-lg bg-[#252D38] border border-[#374151] flex items-center justify-center">
                  {iconsMap[index]}
                </div>
                <h3 className="text-2xl font-semibold text-white group-hover:text-[#D6B36A] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="pt-8 border-t border-[#252D38] flex items-center justify-between">
                <button
                  onClick={() => { setCurrentPage(target); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="px-5 py-2.5 rounded-md bg-[#252D38] border border-[#374151] text-[#D6B36A] font-medium text-sm hover:bg-[#1F2937] transition-colors flex items-center gap-2 group/btn"
                >
                  <span>{t.cta}</span>
                  {isAr ? <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" /> : <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
