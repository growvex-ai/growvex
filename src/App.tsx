/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language, PageId } from './types';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { PlatformPortalView } from './components/portal/PlatformPortalView';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { AiAutomationPage } from './pages/AiAutomationPage';
import { AiAssistantsPage } from './pages/AiAssistantsPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { RestaurantSystemsPage } from './pages/RestaurantSystemsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { Store } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('growvex_lang');
    return (saved === 'ar' || saved === 'en') ? saved : 'en';
  });
  const [deploymentGuideOpen, setDeploymentGuideOpen] = useState(false);
  const [inPortal, setInPortal] = useState(false);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('growvex_lang', lang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} language={language} />;
      case 'solutions':
        return <SolutionsPage setCurrentPage={setCurrentPage} language={language} />;
      case 'ai-automation':
        return <AiAutomationPage setCurrentPage={setCurrentPage} language={language} />;
      case 'ai-assistants':
        return <AiAssistantsPage setCurrentPage={setCurrentPage} language={language} />;
      case 'web-development':
        return <WebDevelopmentPage setCurrentPage={setCurrentPage} language={language} />;
      case 'restaurant-systems':
        return <RestaurantSystemsPage setCurrentPage={setCurrentPage} language={language} />;
      case 'about':
        return <AboutPage setCurrentPage={setCurrentPage} language={language} />;
      case 'contact':
        return <ContactPage language={language} />;
      case 'privacy':
        return <PrivacyPage language={language} />;
      case 'terms':
        return <TermsPage language={language} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} language={language} />;
    }
  };

  return (
    <AuthProvider>
      {inPortal ? (
        <PlatformPortalView
          language={language}
          setLanguage={setLanguage}
          onReturnToMarketing={() => setInPortal(false)}
        />
      ) : (
        <div className="min-h-screen bg-[#101722] text-gray-100 font-sans selection:bg-[#D6B36A]/30 selection:text-white flex flex-col justify-between">
          <div className="bg-[#161F2E] border-b border-[#252D38] px-4 py-2 text-xs flex items-center justify-between">
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
              <span className="text-gray-300">
                {language === 'ar' ? 'نظام المطاعم والمقاهي • السعودية (SaaS Platform)' : 'Growvex Restaurant Systems Production SaaS Platform'}
              </span>
              <button
                onClick={() => setInPortal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#D6B36A] text-[#101722] font-semibold hover:brightness-105 transition-all"
              >
                <Store className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'بوابة إدارة المطاعم (SaaS Portal)' : 'Restaurant SaaS Portal'}</span>
              </button>
            </div>
          </div>

          <Navbar
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            language={language}
            setLanguage={setLanguage}
            onOpenDeploymentGuide={() => setDeploymentGuideOpen(true)}
          />

          <main className="flex-grow">
            {renderPage()}
          </main>

          <Footer
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            language={language}
            setLanguage={setLanguage}
          />

          <DeploymentGuideModal
            isOpen={deploymentGuideOpen}
            onClose={() => setDeploymentGuideOpen(false)}
            language={language}
          />
        </div>
      )}
    </AuthProvider>
  );
}
