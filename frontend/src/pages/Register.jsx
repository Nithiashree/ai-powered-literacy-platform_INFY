import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import {
  User, Mail, Phone, Hash, Users, Globe, BookOpen,
  Lock, Eye, EyeOff, ArrowRight, GraduationCap,
} from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import LoadingSpinner from '../components/LoadingSpinner';

const LANGUAGES = ['English','Hindi','Tamil','Telugu','Kannada','Malayalam','Other'];
const EDU_KEYS = ['edu_none','edu_primary','edu_middle','edu_high','edu_diploma','edu_ug','edu_pg','edu_other'];
const EDU_VALS = ['No Formal Education','Primary School','Middle School','High School','Diploma','Undergraduate','Postgraduate','Other'];

const INITIAL = {
  fullName:'',email:'',mobileNumber:'',age:'',gender:'',
  preferredLanguage:'',educationalBackground:'',password:'',confirmPassword:'',
};

const Register = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = t('val_required');
    else if (form.fullName.trim().length < 2) e.fullName = t('val_full_name');
    if (!form.email.trim()) e.email = t('val_required');
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = t('val_email');
    if (!form.mobileNumber.trim()) e.mobileNumber = t('val_required');
    else if (!/^[0-9]{10}$/.test(form.mobileNumber)) e.mobileNumber = t('val_mobile');
    if (!form.age) e.age = t('val_required');
    else if (Number(form.age) < 5 || Number(form.age) > 100) e.age = t('val_age');
    if (!form.gender) e.gender = t('val_gender');
    if (!form.preferredLanguage) e.preferredLanguage = t('val_language');
    if (!form.educationalBackground) e.educationalBackground = t('val_education');
    if (!form.password) e.password = t('val_required');
    else if (form.password.length < 6) e.password = t('val_password');
    if (!form.confirmPassword) e.confirmPassword = t('val_required');
    else if (form.password !== form.confirmPassword) e.confirmPassword = t('val_confirm');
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
      const payload = { ...form };
      delete payload.confirmPassword;
      payload.age = Number(payload.age);
      const { data } = await API.post('/auth/register', payload);
      if (data.success) {
        login(data.learner, data.token);
        toast.success(t('register_success'));
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || t('toast_register_fail'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `input-field ${errors[field] ? 'error' : ''}`;

  return (
    <AuthLayout>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <GraduationCap className="text-white" size={26} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">{t('register_title')}</h2>
        <p className="text-slate-500 text-sm mt-1">{t('register_subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Full Name */}
        <FormField label={t('full_name')} error={errors.fullName} icon={User} required>
          <input name="fullName" type="text" placeholder={t('full_name_placeholder')}
            value={form.fullName} onChange={handleChange} className={inputClass('fullName')} />
        </FormField>

        {/* Email */}
        <FormField label={t('email')} error={errors.email} icon={Mail} required>
          <input name="email" type="email" placeholder={t('email_placeholder')}
            value={form.email} onChange={handleChange} className={inputClass('email')} />
        </FormField>

        {/* Mobile + Age row */}
        <div className="grid grid-cols-2 gap-3">
          <FormField label={t('mobile')} error={errors.mobileNumber} icon={Phone} required>
            <input name="mobileNumber" type="tel" placeholder={t('mobile_placeholder')}
              value={form.mobileNumber} onChange={handleChange} maxLength={10}
              className={inputClass('mobileNumber')} />
          </FormField>
          <FormField label={t('age')} error={errors.age} icon={Hash} required>
            <input name="age" type="number" placeholder={t('age_placeholder')}
              value={form.age} onChange={handleChange} min={5} max={100}
              className={inputClass('age')} />
          </FormField>
        </div>

        {/* Gender */}
        <FormField label={t('gender')} error={errors.gender} icon={Users} required>
          <select name="gender" value={form.gender} onChange={handleChange} className={inputClass('gender')}>
            <option value="">{t('gender_placeholder')}</option>
            <option value="Male">{t('gender_male')}</option>
            <option value="Female">{t('gender_female')}</option>
            <option value="Other">{t('gender_other')}</option>
            <option value="Prefer not to say">{t('gender_prefer_not')}</option>
          </select>
        </FormField>

        {/* Language */}
        <FormField label={t('preferred_language')} error={errors.preferredLanguage} icon={Globe} required>
          <select name="preferredLanguage" value={form.preferredLanguage} onChange={handleChange} className={inputClass('preferredLanguage')}>
            <option value="">{t('language_placeholder')}</option>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </FormField>

        {/* Education */}
        <FormField label={t('education')} error={errors.educationalBackground} icon={BookOpen} required>
          <select name="educationalBackground" value={form.educationalBackground} onChange={handleChange} className={inputClass('educationalBackground')}>
            <option value="">{t('education_placeholder')}</option>
            {EDU_KEYS.map((k, i) => <option key={k} value={EDU_VALS[i]}>{t(k)}</option>)}
          </select>
        </FormField>

        {/* Password */}
        <FormField label={t('password')} error={errors.password} icon={Lock} required>
          <input name="password" type={showPw ? 'text' : 'password'} placeholder={t('password_placeholder')}
            value={form.password} onChange={handleChange} className={`${inputClass('password')} pr-10`} />
          <button type="button" onClick={() => setShowPw(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </FormField>

        {/* Confirm Password */}
        <FormField label={t('confirm_password')} error={errors.confirmPassword} icon={Lock} required>
          <input name="confirmPassword" type={showCpw ? 'text' : 'password'} placeholder={t('confirm_password_placeholder')}
            value={form.confirmPassword} onChange={handleChange} className={`${inputClass('confirmPassword')} pr-10`} />
          <button type="button" onClick={() => setShowCpw(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            {showCpw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </FormField>

        <button type="submit" className="btn-primary mt-2" disabled={loading}>
          {loading ? <LoadingSpinner size="sm" /> : (
            <><span>{t('sign_up')}</span><ArrowRight size={16} /></>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-6">
        {t('already_account')}{' '}
        <Link to="/login" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
          {t('sign_in')}
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
