import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../i18n/translations';
import { BRAND_CONFIG } from '../config/brand';
import { Mail, MapPin, Globe } from 'lucide-react';

interface FooterProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentPage,
  setCurrentPage,
  language,
  setLanguage,
}) => {
  const t = translations[language].footer;
  const navT = translations[language].nav;
  const isAr = language === 'ar';

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101722] border-t border-[#252D38] text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => navigate('home')}
              className="flex items-center gap-3 cursor-pointer group inline-flex"
            >
              <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#252D38] bg-[#252D38]">
                <img 
                  src={BRAND_CONFIG.logoPath} 
                  alt="Growvex Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg font-bold tracking-wider text-white group-hover:text-[#D6B36A] transition-colors">
                GROWVEX
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              {t.desc}
            </p>
            <div className="pt-2 flex flex-col space-y-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D6B36A]" />
                <span>{BRAND_CONFIG.primaryRegion}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D6B36A]" />
                <span>{BRAND_CONFIG.contactEmail}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase border-b border-[#252D38] pb-2">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => navigate('home')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.home}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('solutions')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.solutions}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('about')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.about}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('contact')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase border-b border-[#252D38] pb-2">
              {t.solutionsLinks}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => navigate('ai-automation')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.aiAutomation}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('ai-assistants')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.aiAssistants}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('web-development')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.webDev}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('restaurant-systems')} className="hover:text-[#D6B36A] transition-colors">
                  {navT.restaurantSystems}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase border-b border-[#252D38] pb-2">
              {t.legalLinks}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => navigate('privacy')} className="hover:text-[#D6B36A] transition-colors">
                  {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('terms')} className="hover:text-[#D6B36A] transition-colors">
                  {isAr ? 'الشروط والأحكام' : 'Terms and Conditions'}
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#252D38] border border-[#252D38] text-xs text-gray-300 hover:text-[#D6B36A] transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[#D6B36A]" />
                  <span>{language === 'en' ? 'العربية (Arabic)' : 'English'}</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#252D38] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>{t.copyright}</div>
          <div className="text-gray-400">{t.tag}</div>
        </div>
      </div>
    </footer>
  );
};
