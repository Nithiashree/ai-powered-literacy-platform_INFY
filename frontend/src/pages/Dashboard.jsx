import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, BookOpen, TrendingUp, User, Settings,
  LogOut, Menu, X, GraduationCap, Globe,
  BookMarked, Brain, PenLine, Calculator,
  Play, BarChart2, Zap, MessageCircle, Bell,
  ChevronRight, Clock, Award, Flame,
} from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

/* ── Sidebar items ───────────────────────────────────── */
const NAV_ITEMS = [
  { icon: LayoutDashboard, key: 'nav_home',     href: '#overview' },
  { icon: BookOpen,        key: 'nav_modules',  href: '#modules' },
  { icon: TrendingUp,      key: 'nav_progress', href: '#progress' },
  { icon: User,            key: 'nav_profile',  href: '#profile' },
  { icon: Settings,        key: 'nav_settings', href: '#settings' },
];

const LANGUAGES_MAP = { en:'English', hi:'Hindi', ta:'Tamil', te:'Telugu', kn:'Kannada', ml:'Malayalam' };

/* ── Module data ─────────────────────────────────────── */
const MODULES = [
  { icon: BookMarked, titleKey:'module_reading', descKey:'module_reading_desc', color:'from-blue-500 to-cyan-500',   bg:'bg-blue-50',   text:'text-blue-600',   progress: 0 },
  { icon: PenLine,    titleKey:'module_writing',  descKey:'module_writing_desc',  color:'from-violet-500 to-purple-600', bg:'bg-violet-50', text:'text-violet-600', progress: 0 },
  { icon: Calculator, titleKey:'module_numeracy', descKey:'module_numeracy_desc', color:'from-emerald-500 to-teal-500', bg:'bg-emerald-50', text:'text-emerald-600', progress: 0 },
  { icon: Brain,      titleKey:'module_language', descKey:'module_language_desc', color:'from-amber-500 to-orange-500', bg:'bg-amber-50',  text:'text-amber-600',  progress: 0 },
];

/* ── Quick actions ───────────────────────────────────── */
const QUICK = [
  { icon: Play,          titleKey:'qa_resume',   descKey:'qa_resume_desc',   color:'bg-primary-600', light:'bg-primary-50 text-primary-600' },
  { icon: BarChart2,     titleKey:'qa_practice', descKey:'qa_practice_desc', color:'bg-violet-600',  light:'bg-violet-50 text-violet-600' },
  { icon: TrendingUp,    titleKey:'qa_progress', descKey:'qa_progress_desc', color:'bg-emerald-600', light:'bg-emerald-50 text-emerald-600' },
  { icon: MessageCircle, titleKey:'qa_ai',       descKey:'qa_ai_desc',       color:'bg-amber-500',   light:'bg-amber-50 text-amber-600' },
];

/* ── Stat card ───────────────────────────────────────── */
const StatCard = ({ icon: Icon, value, label, iconBg, trend }) => (
  <div className="stat-card flex items-center gap-4">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
      <Icon size={22} />
    </div>
    <div className="min-w-0">
      <p className="text-2xl font-extrabold text-slate-800 leading-none">{value}</p>
      <p className="text-xs text-slate-500 mt-0.5 truncate">{label}</p>
    </div>
    {trend && <span className="ml-auto text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{trend}</span>}
  </div>
);

const Dashboard = () => {
  const { t, i18n } = useTranslation();
  const { learner, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    API.get('/auth/profile')
      .then(({ data }) => { if (data.success) setProfile(data.learner); })
      .catch(() => setProfile(learner));
  }, [learner]);

  const display = profile || learner;
  const currentLang = LANGUAGES_MAP[i18n.language] || i18n.language;

  const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  const handleLogout = () => {
    logout();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric' }) : 'N/A';

  const STATS = [
    { icon: BookOpen,    value: '0',  label: t('dash_lessons'),      iconBg: 'bg-primary-100 text-primary-600' },
    { icon: Award,       value: '0',  label: t('dash_achievements'),  iconBg: 'bg-amber-100 text-amber-600',    trend: 'New' },
    { icon: Clock,       value: '0h', label: t('dash_hours'),         iconBg: 'bg-emerald-100 text-emerald-600' },
    { icon: Flame,       value: '0',  label: t('dash_streak'),        iconBg: 'bg-red-100 text-red-500' },
  ];

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
          <GraduationCap className="text-white" size={19} />
        </div>
        <div>
          <p className="text-white font-bold text-sm leading-none">AI Learning</p>
          <p className="text-white/50 text-xs">Support Assistant</p>
        </div>
      </div>

      {/* User chip */}
      <div className="mx-3 mt-4 mb-3 bg-white/10 rounded-xl p-3 flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-violet-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {getInitials(display?.fullName)}
        </div>
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm truncate leading-none">{display?.fullName}</p>
          <p className="text-white/50 text-xs truncate mt-0.5">{display?.email}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ icon: Icon, key, href }) => (
          <a key={key} href={href} onClick={() => { setActiveSection(href.slice(1)); setSidebarOpen(false); }}
            className={`nav-item ${activeSection === href.slice(1) ? 'active' : ''}`}>
            <Icon size={18} />
            <span>{t(key)}</span>
          </a>
        ))}
      </nav>

      {/* Language indicator */}
      <div className="mx-3 mb-3 px-3 py-2 bg-white/5 rounded-xl flex items-center gap-2">
        <Globe size={13} className="text-white/50" />
        <span className="text-white/60 text-xs">Language:</span>
        <span className="text-white/80 text-xs font-semibold">{currentLang}</span>
        <button onClick={() => navigate('/language')} className="ml-auto text-primary-400 text-xs hover:text-primary-300 transition-colors">Change</button>
      </div>

      {/* Logout */}
      <div className="px-3 pb-5">
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-400 text-sm font-medium hover:bg-red-500/15 transition-all">
          <LogOut size={17} />
          {t('nav_logout')}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* ── Desktop sidebar ───────────────────────────── */}
      <aside className="hidden lg:flex w-60 xl:w-64 flex-shrink-0 bg-gradient-to-b from-slate-900 to-primary-950 flex-col">
        <SidebarContent />
      </aside>

      {/* ── Mobile sidebar overlay ────────────────────── */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 bg-gradient-to-b from-slate-900 to-primary-950 flex flex-col h-full z-10">
            <button onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors">
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* ── Main ──────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-3.5 flex items-center justify-between flex-shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-500 hover:text-slate-700 transition-colors p-1">
              <Menu size={22} />
            </button>
            <div>
              <h1 className="text-slate-800 font-bold text-base leading-none">
                {t('dash_welcome')}, {display?.fullName?.split(' ')[0]}! 👋
              </h1>
              <p className="text-slate-400 text-xs mt-0.5">{t('dash_subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language badge */}
            <div className="hidden sm:flex items-center gap-1.5 bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-primary-100">
              <Globe size={12} />
              {currentLang}
            </div>
            {/* Notification bell */}
            <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            {/* Avatar */}
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-sm cursor-pointer">
              {getInitials(display?.fullName)}
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6" id="overview">

          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-violet-700 rounded-2xl p-6 sm:p-7 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-48 opacity-10"
              style={{ background: 'radial-gradient(circle at 80% 50%, white 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-primary-200 text-xs font-semibold uppercase tracking-wider mb-1">
                    AI Learning Platform
                  </p>
                  <h2 className="text-white font-extrabold text-xl sm:text-2xl leading-tight mb-2">
                    {t('dash_welcome')}, {display?.fullName?.split(' ')[0]}! 🎓
                  </h2>
                  <p className="text-primary-200 text-sm max-w-md">{t('dash_subtitle')}</p>
                </div>
                <span className="hidden sm:block text-5xl opacity-80 animate-float">📚</span>
              </div>
              <button className="mt-5 px-5 py-2.5 bg-white text-primary-700 font-bold rounded-xl text-sm
                                hover:bg-primary-50 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2">
                {t('dash_continue')} <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" id="progress">
            {STATS.map((s) => <StatCard key={s.label} {...s} />)}
          </div>

          {/* Modules */}
          <section id="modules">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-slate-800 font-bold text-lg">{t('dash_modules')}</h2>
              <button className="text-primary-600 text-sm font-semibold hover:text-primary-700 flex items-center gap-1 transition-colors">
                {t('dash_view_all')} <ChevronRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {MODULES.map(({ icon: Icon, titleKey, descKey, color, bg, text, progress }) => (
                <div key={titleKey}
                  className="bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 group cursor-pointer">
                  <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={20} className={text} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm leading-tight mb-1">{t(titleKey)}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">{t(descKey)}</p>
                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-700`} style={{ width: `${progress}%` }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{progress}% {t('dash_complete')}</span>
                      <button className={`text-xs font-bold ${text} hover:underline`}>{t('dash_start')}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Actions + Recent activity row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Quick actions */}
            <section>
              <h2 className="text-slate-800 font-bold text-lg mb-4">{t('dash_quick_actions')}</h2>
              <div className="grid grid-cols-2 gap-3">
                {QUICK.map(({ icon: Icon, titleKey, descKey, light }) => (
                  <button key={titleKey}
                    className="bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all text-left group">
                    <div className={`w-9 h-9 rounded-xl ${light} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon size={17} />
                    </div>
                    <p className="text-slate-800 font-bold text-xs leading-tight">{t(titleKey)}</p>
                    <p className="text-slate-400 text-xs mt-0.5 leading-tight">{t(descKey)}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Recommendations */}
            <section>
              <h2 className="text-slate-800 font-bold text-lg mb-4">{t('dash_recommended')}</h2>
              <div className="space-y-3">
                {[
                  { emoji:'📖', title:'Introduction to Phonics', badge:'Beginner', time:'15 min', color:'bg-blue-500' },
                  { emoji:'✍️', title:'Basic Sentence Formation', badge:'Foundational', time:'20 min', color:'bg-violet-500' },
                  { emoji:'🔢', title:'Numbers 1 to 100', badge:'Essential', time:'12 min', color:'bg-emerald-500' },
                ].map((item) => (
                  <div key={item.title}
                    className="bg-white rounded-xl p-4 shadow-card hover:shadow-card-hover flex items-center gap-4 transition-all hover:-translate-y-0.5 cursor-pointer">
                    <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center text-lg flex-shrink-0`}>
                      {item.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-800 font-semibold text-sm truncate">{item.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-slate-400">{item.time}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full" />
                        <span className="text-xs text-primary-600 font-medium">{item.badge}</span>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Recent Activity */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-slate-800 font-bold text-lg">{t('dash_recent')}</h2>
              <button className="text-primary-600 text-sm font-semibold hover:text-primary-700 flex items-center gap-1 transition-colors">
                {t('dash_view_all')} <ChevronRight size={14} />
              </button>
            </div>
            <div className="bg-white rounded-2xl shadow-card p-6 text-center">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-slate-500 text-sm">{t('dash_no_activity')}</p>
              <button className="mt-4 px-5 py-2 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors">
                {t('dash_start')} →
              </button>
            </div>
          </section>

          {/* Profile section */}
          <section id="profile" className="pb-4">
            <h2 className="text-slate-800 font-bold text-lg mb-4">{t('profile_title')}</h2>
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* Avatar */}
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-violet-600 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-lg">
                    {getInitials(display?.fullName)}
                  </div>
                  <button className="text-xs text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                    {t('profile_edit')}
                  </button>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-slate-800 font-bold text-lg">{display?.fullName}</h3>
                  <p className="text-slate-500 text-sm">{display?.email}</p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5">
                    {[
                      { label: t('profile_mobile'),    value: display?.mobileNumber },
                      { label: t('profile_age'),        value: display?.age },
                      { label: t('profile_gender'),     value: display?.gender },
                      { label: t('profile_language'),   value: display?.preferredLanguage },
                      { label: t('profile_education'),  value: display?.educationalBackground },
                      { label: t('profile_joined'),     value: formatDate(display?.createdAt) },
                    ].map(({ label, value }) => (
                      <div key={label} className="min-w-0">
                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide leading-none mb-1">{label}</p>
                        <p className="text-slate-700 text-sm font-semibold truncate">{value || '—'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;
