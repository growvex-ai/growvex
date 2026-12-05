import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../i18n/translations';
import { UtensilsCrossed, Check, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface RestaurantSystemsPageProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export const RestaurantSystemsPage: React.FC<RestaurantSystemsPageProps> = ({ setCurrentPage, language }) => {
  const t = translations[language].restaurantSystemsPage;
  const isAr = language === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#D6B36A]" />
          <span>{isAr ? 'أنظمة المطاعم والضيافة' : 'Restaurant Technology Systems'}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          {t.title}
        </h1>
        <p className="text-gray-300 text-base sm:text-lg">
          {t.subtitle}
        </p>
      </div>

      {/* Overview Description & Note with Editorial Restaurant Interior Image */}
      <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="p-8 sm:p-12 space-y-6 flex flex-col justify-center">
            <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-normal">
              {t.desc}
            </p>
            <div className="bg-[#101722] border border-[#252D38] rounded-xl p-5 text-xs text-[#D6B36A] font-medium">
              {t.note}
            </div>
          </div>
          <div className="relative min-h-[280px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#252D38] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80" 
              alt="Contemporary Upscale Restaurant Interior Architecture" 
              className="w-full h-full object-cover grayscale contrast-125 opacity-80 hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>

      {/* Problems & What We Build */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Problems Solved */}
        <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 space-y-6">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            <span>{translations[language].solutionsPage.problemsTitle}</span>
          </h3>
          <ul className="space-y-4">
            {t.problems.map((prob, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                <span>{prob}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What Growvex Builds */}
        <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 space-y-6">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <Check className="w-5 h-5 text-[#D6B36A]" />
            <span>{translations[language].solutionsPage.whatWeBuild}</span>
          </h3>
          <ul className="space-y-4">
            {t.builds.map((build, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-200">
                <Check className="w-4 h-4 text-[#D6B36A] mt-1 shrink-0" />
                <span>{build}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Use Cases */}
      <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 sm:p-12 space-y-8">
        <h3 className="text-2xl font-semibold text-white">
          {translations[language].solutionsPage.useCases}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.useCasesList.map((uc, i) => (
            <div key={i} className="bg-[#101722] border border-[#252D38] rounded-xl p-6 flex items-start gap-4">
              <div className="w-7 h-7 rounded-md bg-[#252D38] flex items-center justify-center text-[#D6B36A] font-semibold text-xs shrink-0">
                0{i + 1}
              </div>
              <p className="text-sm text-gray-300">{uc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#161F2E] border border-[#D6B36A]/40 rounded-2xl p-10 text-white text-center space-y-4">
        <h3 className="text-2xl sm:text-3xl font-bold">{t.ctaTitle}</h3>
        <div>
          <button
            onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-7 py-3.5 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-sm hover:brightness-105 transition-all inline-flex items-center gap-2"
          >
            <span>{t.ctaBtn}</span>
            {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>

    </div>
  );
};
