import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import LoadingSpinner from '../components/LoadingSpinner';

const ResetPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.newPassword) e.newPassword = t('val_required');
    else if (form.newPassword.length < 6) e.newPassword = t('val_password');
    if (!form.confirmPassword) e.confirmPassword = t('val_required');
    else if (form.newPassword !== form.confirmPassword) e.confirmPassword = t('val_confirm');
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
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    toast.success(t('reset_success'));
    navigate('/login');
  };

  // Password strength indicator
  const getStrength = (pw) => {
    if (!pw) return { score: 0, label: '', color: '' };
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    if (score <= 1) return { score, label: 'Weak', color: 'bg-red-400' };
    if (score <= 3) return { score, label: 'Fair', color: 'bg-amber-400' };
    return { score, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getStrength(form.newPassword);

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <ShieldCheck className="text-white" size={26} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">{t('reset_title')}</h2>
        <p className="text-slate-500 text-sm mt-1">{t('reset_subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <FormField label={t('new_password')} error={errors.newPassword} icon={Lock} required>
            <input name="newPassword" type={show1 ? 'text' : 'password'}
              placeholder={t('new_password_placeholder')} value={form.newPassword}
              onChange={handleChange}
              className={`input-field pr-10 ${errors.newPassword ? 'error' : ''}`} />
            <button type="button" onClick={() => setShow1(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
              {show1 ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </FormField>
          {/* Strength bar */}
          {form.newPassword && (
            <div className="mt-2 space-y-1">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength.score ? strength.color : 'bg-slate-200'}`} />
                ))}
              </div>
              <p className="text-xs text-slate-500">Password strength: <span className="font-semibold">{strength.label}</span></p>
            </div>
          )}
        </div>

        <FormField label={t('confirm_new_password')} error={errors.confirmPassword} icon={Lock} required>
          <input name="confirmPassword" type={show2 ? 'text' : 'password'}
            placeholder={t('confirm_new_placeholder')} value={form.confirmPassword}
            onChange={handleChange}
            className={`input-field pr-10 ${errors.confirmPassword ? 'error' : ''}`} />
          <button type="button" onClick={() => setShow2(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            {show2 ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </FormField>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? <LoadingSpinner size="sm" /> : (
            <><span>{t('reset_password')}</span><ArrowRight size={16} /></>
          )}
        </button>

        <Link to="/login" className="btn-secondary block text-center">
          {t('back_to_login')}
        </Link>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
