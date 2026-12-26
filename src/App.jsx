import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import HealthTestingSection from './components/HealthTestingSection';
import AuthPage from './components/AuthPage';
import CompleteProfilePage from './components/CompleteProfilePage';
import MemberDashboard from './components/dashboard/MemberDashboard';
import AdminPortal from './components/admin/AdminPortal';
import PaymentPage from './components/PaymentPage';
import { HealthDataProvider } from './context/HealthContext';
import { useAuth } from './context/AuthContext';
const InstagramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="longevita-instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F58529" />
        <stop offset="45%" stopColor="#DD2A7B" />
        <stop offset="100%" stopColor="#8134AF" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#longevita-instagram-gradient)" />
    <circle cx="12" cy="12" r="4.2" fill="none" stroke="#ffffff" strokeWidth="1.8" />
    <circle cx="17.4" cy="6.6" r="1.15" fill="#ffffff" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#0A66C2"
      d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
    />
  </svg>
);

const XIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const getViewFromLocation = () => {
  const hash = window.location.hash.toLowerCase();
  const pathname = window.location.pathname.toLowerCase();
  if (pathname === '/profile') return 'profile';
  if (pathname === '/complete-profile' || hash === '#complete-profile' || hash === '#complete_profile') return 'complete-profile';
  if (hash === '#admin' || hash === '#admin-dashboard') return 'admin';
  if (hash === '#dashboard') return 'dashboard';
  if (hash === '#payment') return 'payment';
  if (hash === '#login') return 'login';
  if (hash === '#signup' || hash === '#get-started') return 'signup';
  return 'landing';
};

export default function App() {
  const [currentView, setCurrentView] = useState(() => getViewFromLocation());
  const { user, loading: authLoading } = useAuth();

  // Light mode is the default. Dark mode is used only when the user saved that choice.
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('longevita_theme');
    return saved === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('longevita_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('longevita_theme', 'light');
    }
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
  };

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentView(getViewFromLocation());
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const navigate = (view) => {
    setCurrentView(view);
    if (view === 'profile') {
      window.history.pushState(null, '', '/profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (window.location.pathname.toLowerCase() === '/profile') {
      window.history.pushState(null, '', '/');
    }
    if (view === 'complete-profile') {
      try {
        window.history.pushState(null, '', '/complete-profile');
      } catch {
        // ignore
      }
      window.location.hash = '#complete-profile';
    } else if (view === 'admin') {
      window.location.hash = '#admin';
    } else if (view === 'payment') {
      window.location.hash = '#payment';
    } else if (view === 'dashboard') {
      window.location.hash = '#dashboard';
    } else if (view === 'login') {
      window.location.hash = '#login';
    } else if (view === 'signup') {
      window.location.hash = '#signup';
    } else {
      window.location.hash = '#home';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <HealthDataProvider>
      {currentView === 'profile' && authLoading ? (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#07131D] text-slate-500 dark:text-slate-400">Loading your account...</div>
) : currentView === 'payment' ? (
        <PaymentPage
          isDark={isDark}
          toggleDarkMode={toggleDarkMode}
          onNavigateDashboard={() => navigate('dashboard')}
          onNavigateHome={() => navigate('landing')}
        />
      ) : currentView === 'admin' ? (
        <AdminPortal
          isDark={isDark}
          toggleDarkMode={toggleDarkMode}
          onNavigateHome={() => navigate('landing')}
          onSwitchToMember={() => navigate('dashboard')}
        />
      ) : (currentView === 'dashboard' || currentView === 'profile') && user ? (
        <MemberDashboard
          key={currentView}
          initialTab={currentView === 'profile' ? 'profile' : 'dashboard'}
          isDark={isDark}
          toggleDarkMode={toggleDarkMode}
          onNavigateHome={() => navigate('landing')}
          onSwitchToAdmin={() => navigate('admin')}
          onNavigateProfile={() => navigate('profile')}
          onNavigateDashboard={() => navigate('dashboard')}
          onNavigateLogin={() => navigate('login')}
          onNavigatePayment={() => navigate('payment')}
        />
      ) : currentView === 'complete-profile' ? (
        <CompleteProfilePage
          onNavigate={navigate}
          isDark={isDark}
          toggleDarkMode={toggleDarkMode}
        />
      ) : currentView === 'signup' || currentView === 'login' || (currentView === 'profile' && !user) ? (
        <AuthPage
          key={currentView === 'profile' ? 'login' : currentView}
          initialMode={currentView === 'profile' ? 'login' : currentView}
          onNavigate={(targetView) => {
            const isJustRegistered = sessionStorage.getItem('longevita_just_registered') === 'true';
            if ((currentView === 'signup' && targetView === 'dashboard') || (isJustRegistered && targetView === 'dashboard')) {
              navigate('complete-profile');
            } else {
              navigate(targetView);
            }
          }}
          isDark={isDark}
          toggleDarkMode={toggleDarkMode}
        />
      ) : (
        <div className="relative min-h-screen bg-white dark:bg-[#07131D] text-slate-800 dark:text-slate-100 flex flex-col justify-between selection:bg-teal-100 selection:text-teal-900 dark:selection:bg-teal-900/60 dark:selection:text-teal-100 transition-colors duration-300">
          {/* Top subtle organic ambient glow */}
          <div
            className="absolute top-0 right-1/4 w-[700px] h-[400px] bg-gradient-to-b from-[#E6FAF7]/60 dark:from-teal-950/30 via-[#F0FDF4]/30 dark:via-emerald-950/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
            aria-hidden="true"
          />

          <div>
            <Navbar
              onNavigate={navigate}
              isDark={isDark}
              toggleDarkMode={toggleDarkMode}
            />
            <main>
              <Hero onNavigate={navigate} />
              <HowItWorks onNavigate={navigate} />
              <About onNavigate={navigate} />
              <HealthTestingSection onNavigate={navigate} />
            </main>
          </div>

          {/* Subtle minimalistic footer */}
          <footer className="w-full py-6 border-t border-slate-100/80 dark:border-slate-800/80 text-center text-xs text-slate-400 dark:text-slate-500 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
              <p className="text-left min-w-0 text-base font-medium">© {new Date().getFullYear()} Longevita Health Inc. All rights reserved.</p>
              <div className="flex items-center gap-5 shrink-0">
                <a
                  href="https://www.instagram.com/longevitahealth"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="relative group"
                >
                  <InstagramIcon className="w-6 h-6" />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-slate-100 dark:text-slate-900">
                    Instagram
                  </span>
                </a>
                <a
                  href="https://www.linkedin.com/company/longevita-health"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="relative group"
                >
                  <LinkedinIcon className="w-6 h-6" />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-slate-100 dark:text-slate-900">
                    LinkedIn
                  </span>
                </a>
                <a
                  href="https://x.com/longevitahealth"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  title="X (Twitter)"
                  className="relative group text-black dark:text-white"
                >
                  <XIcon className="w-6 h-6" />
                  <span className="pointer-events-none absolute -top-8 right-0 whitespace-nowrap rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-slate-100 dark:text-slate-900">
                    X (Twitter)
                  </span>
                </a>
              </div>
            </div>
          </footer>
        </div>
      )}
    </HealthDataProvider>
  );
}
