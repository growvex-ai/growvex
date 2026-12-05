import React from 'react';
import { X, Copy, Check, Terminal, Globe, Github } from 'lucide-react';
import { Language } from '../types';

interface DeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const DeploymentGuideModal: React.FC<DeploymentGuideModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);
  const isAr = language === 'ar';

  if (!isOpen) return null;

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#101722] border border-[#252D38] w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#252D38] bg-[#161F2E]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#252D38] text-[#D6B36A]">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {isAr ? 'دليل نشر موقع جروبكس على Cloudflare Pages' : 'Cloudflare Pages Deployment Guide'}
              </h3>
              <p className="text-xs text-gray-400">
                {isAr ? 'تعليمات النشر المجاني بالكامل (Zero-Budget Static Deployment)' : 'Complete Zero-Budget Static Hosting Instructions'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#252D38] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-gray-300">
          
          {/* Step 1: GitHub */}
          <div className="space-y-2">
            <h4 className="flex items-center gap-2 font-semibold text-white text-sm">
              <Github className="w-4 h-4 text-[#D6B36A]" />
              <span>1. {isAr ? 'رفع المشروع إلى GitHub' : 'Push Project to GitHub'}</span>
            </h4>
            <p className="text-gray-400 text-xs">
              {isAr ? 'قم بإنشاء مستودع جديد على GitHub وارفع الملفات المصدرية للموقع.' : 'Create a new repository on your GitHub account and push the project source files.'}
            </p>
            <div className="relative bg-[#161F2E] border border-[#252D38] rounded-lg p-3 font-mono text-xs text-[#D6B36A]">
              <code>git init && git add . && git commit -m "Initial Growvex release"</code>
              <button
                onClick={() => copyToClipboard('git init && git add . && git commit -m "Initial Growvex release"', 1)}
                className="absolute top-2 right-2 p-1.5 rounded bg-[#252D38] hover:bg-[#374151] text-white"
              >
                {copiedIndex === 1 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Step 2: Cloudflare Configuration */}
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-semibold text-white text-sm">
              <Terminal className="w-4 h-4 text-[#D6B36A]" />
              <span>2. {isAr ? 'إعدادات بناء Cloudflare Pages' : 'Cloudflare Pages Build Settings'}</span>
            </h4>
            <p className="text-gray-400 text-xs">
              {isAr ? 'سجل دخولك إلى لوحة تحكم Cloudflare، انظر إلى Workers & Pages ثم اختر Create application -> Pages -> Connect to Git.' : 'Log in to Cloudflare Dashboard, go to Workers & Pages -> Create application -> Pages -> Connect to Git.'}
            </p>
            <div className="bg-[#161F2E] border border-[#252D38] rounded-lg p-4 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-[#252D38]">
                <span className="text-gray-400">{isAr ? 'أمر البناء (Build Command):' : 'Build command:'}</span>
                <span className="font-mono text-[#D6B36A]">npm run build</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#252D38]">
                <span className="text-gray-400">{isAr ? 'مجلد المخرجات (Build Output Directory):' : 'Build output directory:'}</span>
                <span className="font-mono text-[#D6B36A]">dist</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">{isAr ? 'إصدار Node.js:' : 'Node.js Version:'}</span>
                <span className="font-mono text-[#D6B36A]">18.x or 20.x</span>
              </div>
            </div>
          </div>

          {/* Step 3: Checklist Before Publishing */}
          <div className="space-y-2">
            <h4 className="font-semibold text-white text-sm">
              {isAr ? '3. قائمة التحقق قبل الإطلاق' : '3. Pre-Publishing Checklist'}
            </h4>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-300">
              <li>
                {isAr ? 'تحديث البريد الإلكتروني للشركة في ملف src/config/brand.ts' : 'Update company contact email in src/config/brand.ts'}
              </li>
              <li>
                {isAr ? 'مراجعة أرقام الهواتف أو روابط وسائل التواصل الاجتماعي المخصصة' : 'Review custom social media links and contact numbers if applicable'}
              </li>
              <li>
                {isAr ? 'التأكد من خلو المشروع من أي تبعيات مدفوعة' : 'Verify the project requires zero paid dependencies or external APIs'}
              </li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#161F2E] border-t border-[#252D38] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-xs hover:brightness-105 transition-all"
          >
            {isAr ? 'إغلاق' : 'Got It'}
          </button>
        </div>

      </div>
    </div>
  );
};
