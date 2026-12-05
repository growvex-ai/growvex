import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, Lock, Mail, User, ShieldCheck } from 'lucide-react';

interface PortalAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ar';
}

export const PortalAuthModal: React.FC<PortalAuthModalProps> = ({ isOpen, onClose, language }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const isAr = language === 'ar';

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await signUp(email, password, fullName);
        if (error) throw error;
        setSuccessMsg(isAr ? 'تم إنشاء الحساب بنجاح! يجوز لك تسجيل الدخول الآن.' : 'Account created successfully! You can now sign in.');
        setIsSignUp(false);
      } else {
        const { error } = await signIn(email, password);
        if (error) throw error;
        onClose();
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#101722] border border-[#252D38] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#252D38] bg-[#161F2E]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#D6B36A]" />
            <h3 className="text-base font-bold text-white">
              {isSignUp ? (isAr ? 'إنشاء حساب جديد' : 'Create Growvex Account') : (isAr ? 'تسجيل الدخول إلى بوابـة المطاعم' : 'Restaurant Portal Login')}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-[#252D38]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
              {successMsg}
            </div>
          )}

          {isSignUp && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">
                {isAr ? 'الاسم الكامل' : 'Full Name'}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#161F2E] border border-[#252D38] rounded-md pl-10 pr-4 py-2.5 text-white text-sm focus:border-[#D6B36A] focus:outline-none"
                  placeholder={isAr ? 'محمد العتيبي' : 'Mohammed Al-Otaibi'}
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300">
              {isAr ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#161F2E] border border-[#252D38] rounded-md pl-10 pr-4 py-2.5 text-white text-sm focus:border-[#D6B36A] focus:outline-none"
                placeholder="name@restaurant.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300">
              {isAr ? 'كلمة المرور' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#161F2E] border border-[#252D38] rounded-md pl-10 pr-4 py-2.5 text-white text-sm focus:border-[#D6B36A] focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-sm hover:brightness-105 transition-all mt-2"
          >
            {loading ? (isAr ? 'جاري المعالجة...' : 'Processing...') : (isSignUp ? (isAr ? 'إنشاء حساب' : 'Sign Up') : (isAr ? 'تسجيل الدخول' : 'Sign In'))}
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-[#D6B36A] hover:underline"
            >
              {isSignUp ? (isAr ? 'لديك حساب بالفعل؟ سجل دخولك' : 'Already have an account? Sign in') : (isAr ? 'ليس لديك حساب؟ أنشئ حساباً جديداً' : "Don't have an account? Sign up")}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
