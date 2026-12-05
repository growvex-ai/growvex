import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../i18n/translations';
import { 
  Cpu, 
  Bot, 
  Globe, 
  UtensilsCrossed, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Shield, 
  Zap, 
  Layers, 
  Building2, 
  Store, 
  Briefcase 
} from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export const HomePage: React.FC<HomePageProps> = ({ setCurrentPage, language }) => {
  const t = translations[language].hero;
  const trustT = translations[language].trust;
  const solT = translations[language].solutionsOverview;
  const whyT = translations[language].whyGrowvex;
  const indT = translations[language].industries;
  const ctaT = translations[language].ctaBanner;
  const isAr = language === 'ar';

  const iconsMap = [
    <Cpu className="w-6 h-6 text-[#D6B36A]" />,
    <Bot className="w-6 h-6 text-[#D6B36A]" />,
    <Globe className="w-6 h-6 text-[#D6B36A]" />,
    <UtensilsCrossed className="w-6 h-6 text-[#D6B36A]" />,
    <Sparkles className="w-6 h-6 text-[#D6B36A]" />,
  ];

  const industryIcons = [
    <UtensilsCrossed className="w-5 h-5 text-[#D6B36A]" />,
    <Store className="w-5 h-5 text-[#D6B36A]" />,
    <Briefcase className="w-5 h-5 text-[#D6B36A]" />,
    <Building2 className="w-5 h-5 text-[#D6B36A]" />,
    <Zap className="w-5 h-5 text-[#D6B36A]" />,
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      
      {/* Hero Section with Editorial Technology Architecture Image */}
      <section className="relative pt-24 pb-32 bg-[#101722] border-b border-[#252D38] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80" 
            alt="Modern Server and Technology Infrastructure" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-8">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#252D38] border border-[#374151] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
              <span>{t.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]">
              {isAr ? (
                <>تقنية تدفع أعمالك <span className="text-[#D6B36A]">نحو الأمام.</span></>
              ) : (
                <>Technology That Moves Your Business <span className="text-[#D6B36A]">Forward.</span></>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed font-normal">
              {t.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => { setCurrentPage('solutions'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-7 py-3.5 bg-[#D6B36A] text-[#101722] font-semibold text-sm rounded-md hover:brightness-105 transition-all flex items-center justify-center gap-2 group"
              >
                <span>{t.primaryCta}</span>
                {isAr ? <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> : <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>

              <button
                onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-7 py-3.5 bg-[#252D38] text-white font-medium text-sm rounded-md border border-[#374151] hover:border-[#D6B36A] hover:bg-[#1F2937] transition-all"
              >
                {t.secondaryCta}
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl border-t border-[#252D38] mt-16">
              <div className="bg-[#161F2E]/90 backdrop-blur-sm border border-[#252D38] rounded-xl p-5">
                <div className="text-2xl sm:text-3xl font-bold text-[#D6B36A]">{t.stat1Val}</div>
                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{t.stat1Label}</div>
              </div>
              <div className="bg-[#161F2E]/90 backdrop-blur-sm border border-[#252D38] rounded-xl p-5">
                <div className="text-2xl sm:text-3xl font-bold text-[#D6B36A]">{t.stat2Val}</div>
                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{t.stat2Label}</div>
              </div>
              <div className="bg-[#161F2E]/90 backdrop-blur-sm border border-[#252D38] rounded-xl p-5">
                <div className="text-2xl sm:text-3xl font-bold text-[#D6B36A]">{t.stat3Val}</div>
                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{t.stat3Label}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Positioning Section with Editorial Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
            
            <div className="p-8 sm:p-14 space-y-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider w-fit">
                <Shield className="w-3.5 h-3.5 text-[#D6B36A]" />
                <span>{isAr ? 'التميز الهندسي' : 'Strategic Engineering'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {trustT.heading}
              </h2>
              <p className="text-gray-300 text-base leading-relaxed font-normal">
                {trustT.description}
              </p>
              <div className="pt-2 flex flex-col space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-200">
                  <Check className="w-4 h-4 text-[#D6B36A] shrink-0" />
                  <span>{trustT.point1Title}: {trustT.point1Desc}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-200">
                  <Check className="w-4 h-4 text-[#D6B36A] shrink-0" />
                  <span>{trustT.point2Title}: {trustT.point2Desc}</span>
                </div>
              </div>
            </div>

            <div className="relative min-h-[320px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#252D38] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80" 
                alt="Advanced Hardware and Microchip Architecture" 
                className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161F2E] via-transparent to-transparent lg:hidden" />
            </div>

          </div>
        </div>
      </section>

      {/* Solutions Overview Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
            {solT.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {solT.heading}
          </h2>
          <p className="text-gray-300 text-base">
            {solT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solT.services.map((service, index) => {
            const pageTargetMap: Record<string, PageId> = {
              'ai-automation': 'ai-automation',
              'ai-assistants': 'ai-assistants',
              'web-development': 'web-development',
              'restaurant-systems': 'restaurant-systems',
              'custom-ai': 'solutions',
            };
            const target = pageTargetMap[service.id] || 'solutions';

            return (
              <div 
                key={service.id}
                onClick={() => { setCurrentPage(target); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-[#161F2E] border border-[#252D38] rounded-xl p-8 hover:border-[#D6B36A] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-md bg-[#252D38] border border-[#374151] flex items-center justify-center">
                    {iconsMap[index] || <Sparkles className="w-5 h-5 text-[#D6B36A]" />}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-[#D6B36A] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-[#D6B36A] group-hover:gap-3 transition-all">
                  <span>{solT.learnMore}</span>
                  {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Growvex Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 sm:p-14">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
              {whyT.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {whyT.heading}
            </h2>
            <p className="text-gray-300 text-base">
              {whyT.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyT.items.map((item, idx) => (
              <div key={idx} className="bg-[#101722] border border-[#252D38] rounded-xl p-6 space-y-3">
                <div className="w-7 h-7 rounded-md bg-[#252D38] flex items-center justify-center text-[#D6B36A] font-semibold text-xs">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
            {indT.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {indT.heading}
          </h2>
          <p className="text-gray-300 text-base">
            {indT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {indT.list.map((ind, idx) => (
            <div key={idx} className="bg-[#161F2E] border border-[#252D38] rounded-xl p-6 flex items-start gap-4 hover:border-[#D6B36A] transition-colors">
              <div className="p-3 rounded-md bg-[#252D38] shrink-0">
                {industryIcons[idx] || <Sparkles className="w-4 h-4 text-[#D6B36A]" />}
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-white">{ind.name}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#161F2E] border border-[#D6B36A]/40 rounded-2xl p-10 sm:p-14 text-white text-center space-y-6">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {ctaT.heading}
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto">
              {ctaT.description}
            </p>
            <div className="pt-4">
              <button
                onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-7 py-3.5 bg-[#D6B36A] text-[#101722] font-semibold text-sm rounded-md hover:brightness-105 transition-all"
              >
                {ctaT.button}
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
