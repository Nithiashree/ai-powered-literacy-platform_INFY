import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import styles from './Dashboard.module.css';

const LEARNING_MODULES = [
  { icon: '📖', title: 'Reading Foundations', desc: 'Build core reading skills step by step', progress: 0, color: '#4f46e5' },
  { icon: '✍️', title: 'Writing & Literacy', desc: 'Develop writing fluency and expression', progress: 0, color: '#7c3aed' },
  { icon: '🔢', title: 'Numeracy Basics', desc: 'Master foundational number concepts', progress: 0, color: '#06b6d4' },
  { icon: '🗣️', title: 'Language Practice', desc: 'Strengthen language comprehension', progress: 0, color: '#10b981' },
];

const Dashboard = () => {
  const { learner, logout, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get('/auth/profile');
        if (data.success) setProfileData(data.learner);
      } catch {
        // fall back to context learner
        setProfileData(learner);
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchProfile();
  }, [learner]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const displayData = profileData || learner;

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={styles.dashWrapper}>
      {/* ── Sidebar ─────────────────────────────────────── */}
      <aside className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <span className={styles.logo}>🎓</span>
          <span className={styles.logoText}>AI Learner</span>
        </div>

        <nav className={styles.sidebarNav}>
          <a href="#overview" className={`${styles.navItem} ${styles.navActive}`}>
            <span>🏠</span> Overview
          </a>
          <a href="#modules" className={styles.navItem}>
            <span>📚</span> Learning Modules
          </a>
          <a href="#profile" className={styles.navItem}>
            <span>👤</span> My Profile
          </a>
          <a href="#progress" className={styles.navItem}>
            <span>📊</span> Progress
          </a>
          <a href="#settings" className={styles.navItem}>
            <span>⚙️</span> Settings
          </a>
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          <span>🚪</span> Sign Out
        </button>
      </aside>

      {/* ── Main ────────────────────────────────────────── */}
      <div className={styles.mainArea}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          <div className={styles.topbarRight}>
            <div className={styles.avatarChip}>
              <div className={styles.avatarCircle}>
                {displayData ? getInitials(displayData.fullName) : '?'}
              </div>
              <span className={styles.avatarName}>
                {displayData?.fullName?.split(' ')[0] || 'Learner'}
              </span>
            </div>
          </div>
        </header>

        <main className={styles.content}>
          {/* Welcome Banner */}
          <section className={styles.welcomeBanner} id="overview">
            <div className={styles.welcomeText}>
              <h1>
                Welcome back,{' '}
                <span>{displayData?.fullName?.split(' ')[0] || 'Learner'}</span>! 👋
              </h1>
              <p>
                Ready to continue your learning journey? Your personalized AI
                assistant is here to help.
              </p>
            </div>
            <div className={styles.welcomeDecor}>🎓</div>
          </section>

          {/* Stats */}
          <section className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#ede9fe' }}>📚</div>
              <div>
                <p className={styles.statValue}>0</p>
                <p className={styles.statLabel}>Lessons Completed</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#d1fae5' }}>🏆</div>
              <div>
                <p className={styles.statValue}>0</p>
                <p className={styles.statLabel}>Achievements</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#cffafe' }}>⏱️</div>
              <div>
                <p className={styles.statValue}>0h</p>
                <p className={styles.statLabel}>Learning Time</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#fef3c7' }}>🔥</div>
              <div>
                <p className={styles.statValue}>0</p>
                <p className={styles.statLabel}>Day Streak</p>
              </div>
            </div>
          </section>

          {/* Learning Modules */}
          <section className={styles.section} id="modules">
            <h2 className={styles.sectionTitle}>Learning Modules</h2>
            <div className={styles.modulesGrid}>
              {LEARNING_MODULES.map((mod) => (
                <div key={mod.title} className={styles.moduleCard}>
                  <div
                    className={styles.moduleIcon}
                    style={{ background: `${mod.color}18`, color: mod.color }}
                  >
                    {mod.icon}
                  </div>
                  <h3 className={styles.moduleTitle}>{mod.title}</h3>
                  <p className={styles.moduleDesc}>{mod.desc}</p>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${mod.progress}%`, background: mod.color }}
                    />
                  </div>
                  <div className={styles.moduleFooter}>
                    <span className={styles.progressText}>{mod.progress}% complete</span>
                    <button
                      className={styles.startBtn}
                      style={{ background: mod.color }}
                    >
                      Start
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Profile Card */}
          <section className={styles.section} id="profile">
            <h2 className={styles.sectionTitle}>My Profile</h2>
            {loadingProfile ? (
              <div className={styles.loadingCard}>Loading profile…</div>
            ) : (
              <div className={styles.profileCard}>
                <div className={styles.profileAvatarLarge}>
                  {displayData ? getInitials(displayData.fullName) : '?'}
                </div>
                <div className={styles.profileDetails}>
                  <h3>{displayData?.fullName}</h3>
                  <p className={styles.profileEmail}>{displayData?.email}</p>
                  <div className={styles.profileGrid}>
                    <div className={styles.profileItem}>
                      <span className={styles.profileLabel}>Mobile</span>
                      <span className={styles.profileValue}>{displayData?.mobileNumber}</span>
                    </div>
                    <div className={styles.profileItem}>
                      <span className={styles.profileLabel}>Age</span>
                      <span className={styles.profileValue}>{displayData?.age}</span>
                    </div>
                    <div className={styles.profileItem}>
                      <span className={styles.profileLabel}>Gender</span>
                      <span className={styles.profileValue}>{displayData?.gender}</span>
                    </div>
                    <div className={styles.profileItem}>
                      <span className={styles.profileLabel}>Language</span>
                      <span className={styles.profileValue}>{displayData?.preferredLanguage}</span>
                    </div>
                    <div className={styles.profileItem}>
                      <span className={styles.profileLabel}>Education</span>
                      <span className={styles.profileValue}>{displayData?.educationalBackground}</span>
                    </div>
                    <div className={styles.profileItem}>
                      <span className={styles.profileLabel}>Joined</span>
                      <span className={styles.profileValue}>{formatDate(displayData?.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Sidebar overlay for mobile */}
      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default Dashboard;
