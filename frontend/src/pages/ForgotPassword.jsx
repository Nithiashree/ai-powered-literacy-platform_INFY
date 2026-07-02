import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { Mail, ArrowLeft, ArrowRight, GraduationCap, Send } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import LoadingSpinner from '../components/LoadingSpinner';

const ForgotPassword = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!email.trim()) { setError(t('val_required')); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError(t('val_email')); return; }
    setLoading(true);
    // Simulate API call (backend endpoint can be added later)
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    toast.success(t('forgot_success'));
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          {sent ? <Send className="text-white" size={24} /> : <Mail className="text-white" size={24} />}
        </div>
        <h2 className="text-2xl font-bold text-slate-800">{t('forgot_title')}</h2>
        <p className="text-slate-500 text-sm mt-1">{t('forgot_subtitle')}</p>
      </div>

      {sent ? (
        <div className="text-center space-y-6 animate-slide-up">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
            <div className="text-4xl mb-3">📧</div>
            <p className="text-emerald-700 font-semibold text-sm">{t('forgot_success')}</p>
            <p className="text-emerald-600/70 text-xs mt-1">{email}</p>
          </div>
          <Link to="/login" className="btn-primary block">
            <ArrowLeft size={16} /> {t('back_to_login')}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormField label={t('email')} error={error} icon={Mail} required>
            <input type="email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }}
              placeholder={t('email_placeholder')}
              className={`input-field ${error ? 'error' : ''}`} />
          </FormField>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <LoadingSpinner size="sm" /> : (
              <><span>{t('send_reset')}</span><ArrowRight size={16} /></>
            )}
          </button>

          <Link to="/login" className="btn-secondary">
            <ArrowLeft size={16} /> {t('back_to_login')}
          </Link>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
