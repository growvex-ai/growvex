/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language, PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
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

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('growvex_lang');
    return (saved === 'ar' || saved === 'en') ? saved : 'en';
  });
  const [deploymentGuideOpen, setDeploymentGuideOpen] = useState(false);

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
    <div className="min-h-screen bg-[#070A10] text-gray-100 font-sans selection:bg-[#D4AF37]/30 selection:text-white flex flex-col justify-between">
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
  );
}
