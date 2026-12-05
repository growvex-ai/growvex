import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../i18n/translations';
import { Sparkles, Shield, Target, Users, Globe2, ArrowRight, ArrowLeft } from 'lucide-react';

interface AboutPageProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentPage, language }) => {
  const t = translations[language].aboutPage;
  const isAr = language === 'ar';

  const valueIcons = [
    <Target className="w-5 h-5 text-[#D6B36A]" />,
    <Shield className="w-5 h-5 text-[#D6B36A]" />,
    <Users className="w-5 h-5 text-[#D6B36A]" />,
    <Globe2 className="w-5 h-5 text-[#D6B36A]" />,
  ];

  const valuesList = [
    { title: t.value1Title, desc: t.value1Desc },
    { title: t.value2Title, desc: t.value2Desc },
    { title: t.value3Title, desc: t.value3Desc },
    { title: t.value4Title, desc: t.value4Desc },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
          <span>{isAr ? 'عن شركة جروبكس' : 'About Growvex Technologies'}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          {t.title}
        </h1>
        <p className="text-gray-300 text-base sm:text-lg">
          {t.subtitle}
        </p>
      </div>

      {/* Mission & Philosophy with Editorial Architecture Image */}
      <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="p-8 sm:p-14 space-y-6 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {t.missionTitle}
            </h2>
            <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-normal">
              {t.missionText}
            </p>
          </div>
          <div className="relative min-h-[300px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#252D38] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" 
              alt="Modern Architectural Corporate Office Interior" 
              className="w-full h-full object-cover grayscale contrast-125 opacity-80 hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>

      {/* Core Principles */}
      <div className="space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            {t.valuesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {valuesList.map((val, idx) => (
            <div key={idx} className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 space-y-4 hover:border-[#D6B36A] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#252D38] border border-[#374151] flex items-center justify-center">
                {valueIcons[idx] || <Sparkles className="w-5 h-5 text-[#D6B36A]" />}
              </div>
              <h3 className="text-xl font-semibold text-white">{val.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{val.desc}</p>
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
