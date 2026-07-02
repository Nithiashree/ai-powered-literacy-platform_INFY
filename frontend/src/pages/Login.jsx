import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { Mail, Lock, Eye, EyeOff, ArrowRight, GraduationCap } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import LoadingSpinner from '../components/LoadingSpinner';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = t('val_required');
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = t('val_email');
    if (!form.password) e.password = t('val_required');
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', form);
      if (data.success) {
        login(data.learner, data.token);
        toast.success(t('login_success'));
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || t('toast_login_fail'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <GraduationCap className="text-white" size={26} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">{t('login_title')}</h2>
        <p className="text-slate-500 text-sm mt-1">{t('login_subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label={t('email')} error={errors.email} icon={Mail} required>
          <input name="email" type="email" placeholder={t('email_placeholder')}
            value={form.email} onChange={handleChange}
            className={`input-field ${errors.email ? 'error' : ''}`}
            autoComplete="email" />
        </FormField>

        <FormField label={t('password')} error={errors.password} icon={Lock} required>
          <input name="password" type={showPw ? 'text' : 'password'} placeholder="••••••••"
            value={form.password} onChange={handleChange}
            className={`input-field pr-10 ${errors.password ? 'error' : ''}`}
            autoComplete="current-password" />
          <button type="button" onClick={() => setShowPw(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </FormField>

        {/* Remember + Forgot row */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
            <span className="text-sm text-slate-600">{t('remember_me')}</span>
          </label>
          <Link to="/forgot-password" className="text-sm text-primary-600 font-semibold hover:text-primary-700 transition-colors">
            {t('forgot_password')}
          </Link>
        </div>

        <button type="submit" className="btn-primary mt-1" disabled={loading}>
          {loading ? <LoadingSpinner size="sm" /> : (
            <><span>{t('sign_in')}</span><ArrowRight size={16} /></>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-6">
        {t('no_account')}{' '}
        <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
          {t('sign_up')}
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
