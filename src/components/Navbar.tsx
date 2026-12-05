import React, { useState } from 'react';
import { Language, PageId } from '../types';
import { translations } from '../i18n/translations';
import { BRAND_CONFIG } from '../config/brand';
import { Menu, X, Globe, ChevronDown, ArrowRight, ArrowLeft } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenDeploymentGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  language,
  setLanguage,
  onOpenDeploymentGuide,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const t = translations[language].nav;
  const isAr = language === 'ar';

  const handleNavClick = (page: PageId) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#101722]/95 backdrop-blur-md border-b border-[#252D38]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#252D38] bg-[#252D38] group-hover:border-[#D6B36A] transition-all">
            <img 
              src={BRAND_CONFIG.logoPath} 
              alt="Growvex Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-wider text-white group-hover:text-[#D6B36A] transition-colors">
              GROWVEX
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-medium">
              {isAr ? 'تقنية وذكاء اصطناعي' : 'Tech & AI Solutions'}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              currentPage === 'home'
                ? 'text-[#D6B36A] bg-[#252D38]/60'
                : 'text-gray-300 hover:text-white hover:bg-[#252D38]/30'
            }`}
          >
            {t.home}
          </button>

          {/* Solutions Dropdown */}
          <div className="relative" onMouseLeave={() => setSolutionsDropdownOpen(false)}>
            <button
              onMouseEnter={() => setSolutionsDropdownOpen(true)}
              onClick={() => handleNavClick('solutions')}
              className={`px-3.5 py-2 rounded-md text-sm font-medium flex items-center gap-1.5 transition-colors ${
                ['solutions', 'ai-automation', 'ai-assistants', 'web-development', 'restaurant-systems'].includes(currentPage)
                  ? 'text-[#D6B36A] bg-[#252D38]/60'
                  : 'text-gray-300 hover:text-white hover:bg-[#252D38]/30'
              }`}
            >
              {t.solutions}
              <ChevronDown className="w-3.5 h-3.5 text-[#D6B36A]" />
            </button>

            {solutionsDropdownOpen && (
              <div className="absolute top-full left-0 w-72 pt-2 z-50">
                <div className="bg-[#101722] border border-[#252D38] rounded-xl shadow-xl p-2 space-y-1">
                  <button
                    onClick={() => handleNavClick('solutions')}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-[#D6B36A] uppercase tracking-wider rounded-md hover:bg-[#252D38]/50"
                  >
                    {isAr ? 'عرض جميع الحلول' : 'All Solutions Overview'}
                  </button>
                  <button
                    onClick={() => handleNavClick('ai-automation')}
                    className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-[#252D38]/50 rounded-md transition-colors flex items-center justify-between group"
                  >
                    <span>{t.aiAutomation}</span>
                    {isAr ? <ArrowLeft className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" /> : <ArrowRight className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </button>
                  <button
                    onClick={() => handleNavClick('ai-assistants')}
                    className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-[#252D38]/50 rounded-md transition-colors flex items-center justify-between group"
                  >
                    <span>{t.aiAssistants}</span>
                    {isAr ? <ArrowLeft className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" /> : <ArrowRight className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </button>
                  <button
                    onClick={() => handleNavClick('web-development')}
                    className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-[#252D38]/50 rounded-md transition-colors flex items-center justify-between group"
                  >
                    <span>{t.webDev}</span>
                    {isAr ? <ArrowLeft className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" /> : <ArrowRight className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </button>
                  <button
                    onClick={() => handleNavClick('restaurant-systems')}
                    className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:text-white hover:bg-[#252D38]/50 rounded-md transition-colors flex items-center justify-between group"
                  >
                    <span>{t.restaurantSystems}</span>
                    {isAr ? <ArrowLeft className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" /> : <ArrowRight className="w-3.5 h-3.5 text-[#D6B36A] opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('about')}
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              currentPage === 'about'
                ? 'text-[#D6B36A] bg-[#252D38]/60'
                : 'text-gray-300 hover:text-white hover:bg-[#252D38]/30'
            }`}
          >
            {t.about}
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              currentPage === 'contact'
                ? 'text-[#D6B36A] bg-[#252D38]/60'
                : 'text-gray-300 hover:text-white hover:bg-[#252D38]/30'
            }`}
          >
            {t.contact}
          </button>
        </nav>

        {/* Right Actions: Language Switcher & CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenDeploymentGuide}
            className="text-xs px-3 py-1.5 rounded-md border border-[#252D38] text-gray-300 hover:text-white hover:border-[#D6B36A] transition-colors font-medium bg-[#252D38]/30"
          >
            {t.deploymentGuide}
          </button>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#252D38]/50 border border-[#252D38] text-gray-200 hover:text-[#D6B36A] hover:border-[#D6B36A]/50 transition-all text-xs font-medium"
            title="Switch Language / تغيير اللغة"
          >
            <Globe className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>{language === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="bg-[#D6B36A] text-[#101722] font-semibold px-4 py-2 rounded-md text-sm hover:brightness-105 active:scale-98 transition-all"
          >
            {t.getStarted}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#252D38] text-gray-200 text-xs font-medium"
          >
            <Globe className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>{language === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-[#252D38] focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#D6B36A]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#101722] border-b border-[#252D38] px-4 pt-2 pb-6 space-y-2">
          <button
            onClick={() => handleNavClick('home')}
            className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-gray-200 hover:bg-[#252D38]"
          >
            {t.home}
          </button>
          <button
            onClick={() => handleNavClick('solutions')}
            className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-gray-200 hover:bg-[#252D38]"
          >
            {t.solutions}
          </button>
          <div className="pl-4 space-y-1 border-l border-[#252D38] ml-2">
            <button
              onClick={() => handleNavClick('ai-automation')}
              className="w-full text-left px-3 py-2 rounded-md text-xs text-gray-300 hover:text-[#D6B36A]"
            >
              • {t.aiAutomation}
            </button>
            <button
              onClick={() => handleNavClick('ai-assistants')}
              className="w-full text-left px-3 py-2 rounded-md text-xs text-gray-300 hover:text-[#D6B36A]"
            >
              • {t.aiAssistants}
            </button>
            <button
              onClick={() => handleNavClick('web-development')}
              className="w-full text-left px-3 py-2 rounded-md text-xs text-gray-300 hover:text-[#D6B36A]"
            >
              • {t.webDev}
            </button>
            <button
              onClick={() => handleNavClick('restaurant-systems')}
              className="w-full text-left px-3 py-2 rounded-md text-xs text-gray-300 hover:text-[#D6B36A]"
            >
              • {t.restaurantSystems}
            </button>
          </div>
          <button
            onClick={() => handleNavClick('about')}
            className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-gray-200 hover:bg-[#252D38]"
          >
            {t.about}
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-gray-200 hover:bg-[#252D38]"
          >
            {t.contact}
          </button>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenDeploymentGuide(); }}
              className="w-full py-2.5 rounded-md border border-[#252D38] text-gray-300 text-xs font-medium bg-[#252D38]/50"
            >
              {t.deploymentGuide}
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-sm text-center"
            >
              {t.getStarted}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
