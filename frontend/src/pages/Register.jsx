import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

const LANGUAGES = [
  'English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam',
  'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'Odia', 'Other',
];

const EDUCATION_LEVELS = [
  'No Formal Education',
  'Primary School',
  'Middle School',
  'High School',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
  'Other',
];

const initialForm = {
  fullName: '',
  email: '',
  mobileNumber: '',
  age: '',
  gender: '',
  preferredLanguage: '',
  educationalBackground: '',
  password: '',
  confirmPassword: '',
};

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
    else if (form.fullName.trim().length < 2) newErrors.fullName = 'Full name must be at least 2 characters.';

    if (!form.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email address.';

    if (!form.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile number is required.';
    else if (!/^[0-9]{10}$/.test(form.mobileNumber)) newErrors.mobileNumber = 'Enter a valid 10-digit mobile number.';

    if (!form.age) newErrors.age = 'Age is required.';
    else if (Number(form.age) < 5 || Number(form.age) > 100) newErrors.age = 'Age must be between 5 and 100.';

    if (!form.gender) newErrors.gender = 'Please select your gender.';
    if (!form.preferredLanguage) newErrors.preferredLanguage = 'Please select your preferred language.';
    if (!form.educationalBackground) newErrors.educationalBackground = 'Please select your educational background.';

    if (!form.password) newErrors.password = 'Password is required.';
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters.';

    if (!form.confirmPassword) newErrors.confirmPassword = 'Please confirm your password.';
    else if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setServerError('');

    try {
      const payload = { ...form };
      delete payload.confirmPassword;

      const { data } = await API.post('/auth/register', payload);

      if (data.success) {
        login(data.learner, data.token);
        navigate('/dashboard');
      }
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.brandPanel}>
        <div className={styles.brandContent}>
          <div className={styles.brandIcon}>🎓</div>
          <h1 className={styles.brandTitle}>AI Learning Support</h1>
          <p className={styles.brandSubtitle}>
            Your personalized assistant for foundational literacy development.
            Start your learning journey today.
          </p>
          <ul className={styles.featureList}>
            <li>✦ Personalized learning paths</li>
            <li>✦ Multi-language support</li>
            <li>✦ AI-powered assistance</li>
            <li>✦ Track your progress</li>
          </ul>
        </div>
      </div>

      <div className={styles.formPanel}>
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2>Create Your Account</h2>
            <p>Join thousands of learners on their journey</p>
          </div>

          {serverError && (
            <div className={styles.alertError} role="alert">
              <span>⚠</span> {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.formGrid}>
              {/* Full Name */}
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label htmlFor="fullName">Full Name <span className={styles.required}>*</span></label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  className={errors.fullName ? styles.inputError : ''}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
                {errors.fullName && <span id="fullName-error" className={styles.errorMsg}>{errors.fullName}</span>}
              </div>

              {/* Email */}
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address <span className={styles.required}>*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? styles.inputError : ''}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <span id="email-error" className={styles.errorMsg}>{errors.email}</span>}
              </div>

              {/* Mobile */}
              <div className={styles.formGroup}>
                <label htmlFor="mobileNumber">Mobile Number <span className={styles.required}>*</span></label>
                <input
                  id="mobileNumber"
                  name="mobileNumber"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={form.mobileNumber}
                  onChange={handleChange}
                  maxLength={10}
                  className={errors.mobileNumber ? styles.inputError : ''}
                  aria-invalid={!!errors.mobileNumber}
                  aria-describedby={errors.mobileNumber ? 'mobile-error' : undefined}
                />
                {errors.mobileNumber && <span id="mobile-error" className={styles.errorMsg}>{errors.mobileNumber}</span>}
              </div>

              {/* Age */}
              <div className={styles.formGroup}>
                <label htmlFor="age">Age <span className={styles.required}>*</span></label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="Your age"
                  value={form.age}
                  onChange={handleChange}
                  min={5}
                  max={100}
                  className={errors.age ? styles.inputError : ''}
                  aria-invalid={!!errors.age}
                  aria-describedby={errors.age ? 'age-error' : undefined}
                />
                {errors.age && <span id="age-error" className={styles.errorMsg}>{errors.age}</span>}
              </div>

              {/* Gender */}
              <div className={styles.formGroup}>
                <label htmlFor="gender">Gender <span className={styles.required}>*</span></label>
                <select
                  id="gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className={errors.gender ? styles.inputError : ''}
                  aria-invalid={!!errors.gender}
                  aria-describedby={errors.gender ? 'gender-error' : undefined}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
                {errors.gender && <span id="gender-error" className={styles.errorMsg}>{errors.gender}</span>}
              </div>

              {/* Preferred Language */}
              <div className={styles.formGroup}>
                <label htmlFor="preferredLanguage">Preferred Language <span className={styles.required}>*</span></label>
                <select
                  id="preferredLanguage"
                  name="preferredLanguage"
                  value={form.preferredLanguage}
                  onChange={handleChange}
                  className={errors.preferredLanguage ? styles.inputError : ''}
                  aria-invalid={!!errors.preferredLanguage}
                  aria-describedby={errors.preferredLanguage ? 'lang-error' : undefined}
                >
                  <option value="">Select language</option>
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
                {errors.preferredLanguage && <span id="lang-error" className={styles.errorMsg}>{errors.preferredLanguage}</span>}
              </div>

              {/* Educational Background */}
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label htmlFor="educationalBackground">Educational Background <span className={styles.required}>*</span></label>
                <select
                  id="educationalBackground"
                  name="educationalBackground"
                  value={form.educationalBackground}
                  onChange={handleChange}
                  className={errors.educationalBackground ? styles.inputError : ''}
                  aria-invalid={!!errors.educationalBackground}
                  aria-describedby={errors.educationalBackground ? 'edu-error' : undefined}
                >
                  <option value="">Select educational background</option>
                  {EDUCATION_LEVELS.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
                {errors.educationalBackground && <span id="edu-error" className={styles.errorMsg}>{errors.educationalBackground}</span>}
              </div>

              {/* Password */}
              <div className={styles.formGroup}>
                <label htmlFor="password">Password <span className={styles.required}>*</span></label>
                <div className={styles.passwordWrapper}>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    className={errors.password ? styles.inputError : ''}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                  />
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.password && <span id="password-error" className={styles.errorMsg}>{errors.password}</span>}
              </div>

              {/* Confirm Password */}
              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword">Confirm Password <span className={styles.required}>*</span></label>
                <div className={styles.passwordWrapper}>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? styles.inputError : ''}
                    aria-invalid={!!errors.confirmPassword}
                    aria-describedby={errors.confirmPassword ? 'confirm-error' : undefined}
                  />
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirm ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.confirmPassword && <span id="confirm-error" className={styles.errorMsg}>{errors.confirmPassword}</span>}
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? <span className={styles.btnSpinner} /> : 'Create Account'}
            </button>
          </form>

          <p className={styles.switchLink}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
