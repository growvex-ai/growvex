import React from 'react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { Shield } from 'lucide-react';

interface PrivacyPageProps {
  language: Language;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ language }) => {
  const t = translations[language].privacyPage;
  const isAr = language === 'ar';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
          <Shield className="w-3.5 h-3.5 text-[#D6B36A]" />
          <span>{isAr ? 'سياسة الخصوصية' : 'Legal & Privacy'}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          {t.title}
        </h1>
        <p className="text-gray-400 text-sm">
          {t.subtitle}
        </p>
      </div>

      <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 sm:p-12 space-y-8">
        {t.content.map((sec, i) => (
          <div key={i} className="space-y-3 border-b border-[#252D38] pb-8 last:border-b-0 last:pb-0">
            <h3 className="text-xl font-semibold text-white">
              {sec.heading}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {sec.text}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};
