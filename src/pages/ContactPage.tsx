import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { BRAND_CONFIG } from '../config/brand';
import { Mail, Send, Check, MapPin, Globe } from 'lucide-react';

interface ContactPageProps {
  language: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ language }) => {
  const t = translations[language].contactPage;
  const isAr = language === 'ar';

  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    country: BRAND_CONFIG.defaultCountry,
    service: t.servicesList[0],
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Growvex Enquiry] ${formData.service} - ${formData.fullName}`);
    const body = encodeURIComponent(
      `Name: ${formData.fullName}\n` +
      `Business: ${formData.businessName || 'N/A'}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || 'N/A'}\n` +
      `Country: ${formData.country}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${BRAND_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252D38] text-[#D6B36A] text-xs font-semibold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5 text-[#D6B36A]" />
          <span>{isAr ? 'تواصل مع فريقنا' : 'Growvex Enquiries'}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          {t.title}
        </h1>
        <p className="text-gray-300 text-base sm:text-lg">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Contact Info Sidebar */}
        <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {isAr ? 'معلومات التواصل' : 'Direct Contact'}
            </h3>
            <p className="text-xs text-gray-400">
              {isAr ? 'تواصل معنا مباشرة عبر البريد الإلكتروني أو قم بتعبئة النموذج.' : 'Reach out directly or fill out the form for project enquiries.'}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[#252D38] border border-[#374151] text-[#D6B36A] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-400 uppercase font-medium">{isAr ? 'البريد الإلكتروني' : 'Email Address'}</div>
                <a href={`mailto:${BRAND_CONFIG.contactEmail}`} className="text-sm font-semibold text-white hover:text-[#D6B36A] transition-colors">
                  {BRAND_CONFIG.contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[#252D38] border border-[#374151] text-[#D6B36A] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-400 uppercase font-medium">{isAr ? 'المقر الرئيسي' : 'Primary Headquarters'}</div>
                <div className="text-sm font-semibold text-white">
                  {BRAND_CONFIG.primaryRegion}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[#252D38] border border-[#374151] text-[#D6B36A] shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-400 uppercase font-medium">{isAr ? 'العمليات' : 'Operations'}</div>
                <div className="text-sm font-semibold text-white">
                  {isAr ? 'محلي ودولي' : 'Local & International'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">{t.form.successTitle}</h3>
              <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                {t.form.successDesc}
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-md bg-[#252D38] border border-[#374151] text-[#D6B36A] text-sm font-medium hover:bg-[#1F2937] transition-colors"
                >
                  {isAr ? 'إرسال استفسار آخر' : 'Send Another Enquiry'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                    {t.form.fullName} <span className="text-[#D6B36A]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors"
                    placeholder={isAr ? 'الاسم الكامل' : 'John Smith'}
                  />
                </div>

                {/* Business Name */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                    {t.form.businessName}
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors"
                    placeholder={isAr ? 'اسم شركتك' : 'Acme Corporation'}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                    {t.form.email} <span className="text-[#D6B36A]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors"
                    placeholder="name@company.com"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                    {t.form.phone}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors"
                    placeholder="+966 50 000 0000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Country */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                    {t.form.country}
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors"
                  />
                </div>

                {/* Service */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                    {t.form.service}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors"
                  >
                    {t.servicesList.map((svc, i) => (
                      <option key={i} value={svc} className="bg-[#101722] text-white">
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                  {t.form.message} <span className="text-[#D6B36A]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-3 text-white text-sm focus:border-[#D6B36A] focus:outline-none transition-colors resize-none"
                  placeholder={isAr ? 'أخبرنا عن متطلبات مشروعك أو أهدافك...' : 'Tell us about your project or operational goals...'}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-sm hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.form.submit}</span>
              </button>

              <p className="text-center text-xs text-gray-400">
                {t.form.directEmailNote} <span className="text-[#D6B36A] font-semibold">{BRAND_CONFIG.contactEmail}</span>
              </p>

            </form>
          )}
        </div>

      </div>

    </div>
  );
};
