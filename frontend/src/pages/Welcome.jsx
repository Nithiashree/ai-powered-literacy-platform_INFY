import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  GraduationCap, BookOpen, Brain, Globe, TrendingUp,
  ArrowRight, Users, Star, Sparkles,
} from 'lucide-react';

const STATS = [
  { value: '10K+', label: 'Learners', icon: '👥' },
  { value: '6',    label: 'Languages', icon: '🌐' },
  { value: '50+',  label: 'Modules', icon: '📚' },
  { value: '95%',  label: 'Success Rate', icon: '🏆' },
];

const FEATURES = [
  { icon: BookOpen,   color: 'bg-blue-100 text-blue-600',    key: 'welcome_feature_1' },
  { icon: Globe,      color: 'bg-emerald-100 text-emerald-600', key: 'welcome_feature_2' },
  { icon: Brain,      color: 'bg-violet-100 text-violet-600',  key: 'welcome_feature_3' },
  { icon: TrendingUp, color: 'bg-amber-100 text-amber-600',    key: 'welcome_feature_4' },
];

const Welcome = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-950 to-violet-950 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-3xl -top-40 -right-40 animate-pulse-slow" />
      <div className="absolute w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-3xl -bottom-40 -left-40 animate-pulse-slow" />
      <div className="absolute w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 sm:px-12 py-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center border border-white/20">
            <GraduationCap className="text-white" size={19} />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">AI Learning</p>
            <p className="text-white/50 text-xs">Support Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/language')}
            className="text-white/70 hover:text-white text-sm font-medium flex items-center gap-1.5 transition-colors"
          >
            <Globe size={14} />
            <span className="hidden sm:inline">Language</span>
          </button>
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 text-sm text-white/85 border border-white/20 rounded-xl hover:bg-white/10 transition-all font-medium"
          >
            {t('welcome_sign_in')}
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-4 py-2 text-sm bg-white text-primary-700 font-bold rounded-xl hover:bg-white/95 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
          >
            {t('welcome_get_started')}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex flex-col items-center text-center px-6 pt-16 pb-24 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <Sparkles size={13} className="text-amber-400" />
          <span className="text-white/80 text-xs font-medium">AI-Powered Educational Platform</span>
        </div>

        {/* Headline */}
        <h1 className="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl leading-tight mb-6 animate-slide-up">
          {t('welcome_title').split('\n').map((line, i) => (
            <span key={i} className={i === 1 ? 'block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400' : ''}>
              {line}
              {i === 0 && <br />}
            </span>
          ))}
        </h1>

        <p className="text-white/65 text-lg sm:text-xl leading-relaxed max-w-2xl mb-10 animate-slide-up">
          {t('welcome_subtitle')}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-slide-up">
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-gradient-to-r from-primary-500 to-violet-600 text-white font-bold rounded-2xl text-base
                       flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-primary-500/30
                       hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
          >
            {t('welcome_get_started')}
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-white/10 backdrop-blur border border-white/20 text-white font-bold rounded-2xl text-base
                       hover:bg-white/20 hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
          >
            {t('welcome_sign_in')}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl mb-16 animate-fade-in">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 text-center">
              <p className="text-2xl mb-1">{s.icon}</p>
              <p className="text-white font-bold text-xl leading-none">{s.value}</p>
              <p className="text-white/50 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl animate-fade-in">
          {FEATURES.map(({ icon: Icon, color, key }) => (
            <div key={key} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-5 flex items-center gap-4 text-left hover:bg-white/10 transition-all">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={18} />
              </div>
              <p className="text-white/80 text-sm font-medium">{t(key)}</p>
            </div>
          ))}
        </div>

        {/* Trusted */}
        <div className="mt-12 flex items-center gap-2 text-white/50 text-sm">
          <div className="flex -space-x-2">
            {['🧑', '👩', '👨', '🧒'].map((e, i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center text-xs">{e}</div>
            ))}
          </div>
          <Star size={13} className="text-amber-400 ml-1" />
          <span>{t('welcome_trusted')}</span>
        </div>
      </main>
    </div>
  );
};

export default Welcome;
