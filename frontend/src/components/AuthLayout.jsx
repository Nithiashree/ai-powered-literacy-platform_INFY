import { useTranslation } from 'react-i18next';
import { GraduationCap, BookOpen, Brain, Globe, TrendingUp, Users } from 'lucide-react';

const FEATURES = [
  { icon: BookOpen,   key: 'welcome_feature_1', color: 'text-blue-300' },
  { icon: Globe,      key: 'welcome_feature_2', color: 'text-emerald-300' },
  { icon: Brain,      key: 'welcome_feature_3', color: 'text-purple-300' },
  { icon: TrendingUp, key: 'welcome_feature_4', color: 'text-amber-300' },
];

/* Floating decorative blobs */
const Blob = ({ className }) => (
  <div className={`absolute rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow ${className}`} />
);

const AuthLayout = ({ children }) => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex">
      {/* ── Left panel (hidden on mobile) ─────────────────── */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[42%] relative bg-gradient-to-br from-primary-700 via-primary-600 to-violet-700 flex-col justify-between p-12 overflow-hidden">
        {/* Blobs */}
        <Blob className="w-72 h-72 bg-blue-400 -top-20 -left-20" />
        <Blob className="w-96 h-96 bg-violet-500 bottom-10 -right-20" />
        <Blob className="w-48 h-48 bg-cyan-400 top-1/2 left-1/3" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <GraduationCap className="text-white" size={22} />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">AI Learning</p>
            <p className="text-white/60 text-xs">Support Assistant</p>
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-8">
          {/* Illustration */}
          <div className="mb-10 flex justify-center">
            <div className="relative">
              <div className="w-48 h-48 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center animate-float border border-white/20">
                <span className="text-8xl">🎓</span>
              </div>
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-lg">⭐</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-emerald-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-lg">📚</span>
              </div>
            </div>
          </div>

          <h1 className="text-white font-bold text-3xl xl:text-4xl leading-tight mb-4">
            {t('welcome_title').split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </h1>
          <p className="text-white/75 text-base leading-relaxed mb-8">
            {t('welcome_subtitle')}
          </p>

          <ul className="space-y-3">
            {FEATURES.map(({ icon: Icon, key, color }) => (
              <li key={key} className="flex items-center gap-3 text-white/85 text-sm">
                <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={14} className={color} />
                </div>
                {t(key)}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom badge */}
        <div className="relative z-10 flex items-center gap-2 bg-white/10 backdrop-blur rounded-xl px-4 py-3 border border-white/20">
          <Users size={16} className="text-white/70" />
          <p className="text-white/80 text-xs font-medium">{t('welcome_trusted')}</p>
        </div>
      </div>

      {/* ── Right panel (form area) ────────────────────────── */}
      <div className="flex-1 flex flex-col bg-slate-50 overflow-y-auto">
        {/* Mobile top bar */}
        <div className="lg:hidden bg-gradient-to-r from-primary-600 to-violet-700 px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white" size={18} />
          </div>
          <p className="text-white font-bold text-sm">AI Learning Support</p>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md animate-slide-up">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
