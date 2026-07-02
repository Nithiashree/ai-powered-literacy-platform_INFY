import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { GraduationCap, Check, ArrowRight } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', name: 'English',  native: 'English',    flag: '🇬🇧', region: 'Global' },
  { code: 'hi', name: 'Hindi',    native: 'हिंदी',       flag: '🇮🇳', region: 'North India' },
  { code: 'ta', name: 'Tamil',    native: 'தமிழ்',       flag: '🟠', region: 'Tamil Nadu' },
  { code: 'te', name: 'Telugu',   native: 'తెలుగు',      flag: '🔵', region: 'Andhra Pradesh' },
  { code: 'kn', name: 'Kannada',  native: 'ಕನ್ನಡ',       flag: '🟡', region: 'Karnataka' },
  { code: 'ml', name: 'Malayalam',native: 'മലയാളം',     flag: '🟢', region: 'Kerala' },
];

const LanguageSelect = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(
    localStorage.getItem('preferredLanguage') || 'en'
  );

  const handleSelect = (code) => setSelected(code);

  const handleContinue = () => {
    i18n.changeLanguage(selected);
    localStorage.setItem('preferredLanguage', selected);
    navigate('/welcome');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-violet-800 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -top-20 -left-20 animate-pulse-slow" />
      <div className="absolute w-80 h-80 bg-violet-400/20 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse-slow" />
      <div className="absolute w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 w-full max-w-2xl animate-slide-up">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white/15 backdrop-blur rounded-2xl flex items-center justify-center mb-4 border border-white/20 animate-float">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h1 className="text-white font-bold text-3xl sm:text-4xl text-center leading-tight mb-2">
            {t('lang_select_title')}
          </h1>
          <p className="text-white/70 text-center text-sm sm:text-base max-w-md">
            {t('lang_select_subtitle')}
          </p>
        </div>

        {/* Language Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {LANGUAGES.map((lang) => {
            const isSelected = selected === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`
                  relative p-4 rounded-2xl border-2 text-left transition-all duration-200
                  hover:-translate-y-1 hover:shadow-xl
                  ${isSelected
                    ? 'bg-white border-white shadow-xl'
                    : 'bg-white/10 border-white/20 backdrop-blur hover:bg-white/20 hover:border-white/40'
                  }
                `}
              >
                {/* Check mark */}
                {isSelected && (
                  <div className="absolute top-2.5 right-2.5 w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                )}

                <span className="text-3xl mb-2 block">{lang.flag}</span>
                <p className={`font-bold text-sm leading-none mb-0.5 ${isSelected ? 'text-primary-700' : 'text-white'}`}>
                  {lang.native}
                </p>
                <p className={`text-xs ${isSelected ? 'text-slate-500' : 'text-white/60'}`}>
                  {lang.name}
                </p>
                <p className={`text-xs mt-1 ${isSelected ? 'text-primary-500' : 'text-white/40'}`}>
                  {lang.region}
                </p>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          className="w-full py-4 bg-white text-primary-700 font-bold rounded-2xl text-base
                     flex items-center justify-center gap-2
                     hover:bg-white/95 hover:shadow-2xl hover:-translate-y-0.5
                     active:translate-y-0 transition-all duration-200"
        >
          {t('lang_continue')}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default LanguageSelect;
