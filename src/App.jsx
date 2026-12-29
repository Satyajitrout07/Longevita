import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { HealthDataProvider } from './context/HealthContext';
import { useAuth } from './context/AuthContext';

const HowItWorks = lazy(() => import('./components/HowItWorks'));
const About = lazy(() => import('./components/About'));
const HealthTestingSection = lazy(() => import('./components/HealthTestingSection'));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'));
const BlogPage = lazy(() => import('./components/blog/BlogPage'));
const OurTeamPage = lazy(() => import('./components/OurTeamPage'));
const AuthPage = lazy(() => import('./components/AuthPage'));
const CompleteProfilePage = lazy(() => import('./components/CompleteProfilePage'));
const MemberDashboard = lazy(() => import('./components/dashboard/MemberDashboard'));
const AdminPortal = lazy(() => import('./components/admin/AdminPortal'));
const PaymentPage = lazy(() => import('./components/PaymentPage'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-slate-600 dark:bg-[#07131D] dark:text-slate-300">
      Loading...
    </div>
  );
}

function LandingFallback() {
  return <div className="min-h-[50vh]" aria-hidden="true" />;
}

const getViewFromLocation = () => {
  const hash = window.location.hash.toLowerCase();
  const pathname = window.location.pathname.toLowerCase();
  if (pathname === '/profile') return 'profile';
  if (pathname === '/complete-profile' || hash === '#complete-profile' || hash === '#complete_profile') return 'complete-profile';
  if (pathname === '/blog' || pathname.startsWith('/blog/') || hash === '#blog') return 'blog';
  if (pathname === '/our-team' || hash === '#our-team') return 'team';
  if (hash === '#admin' || hash === '#admin-dashboard') return 'admin';
  if (hash === '#dashboard') return 'dashboard';
  if (hash === '#payment') return 'payment';
  if (hash === '#login') return 'login';
  if (hash === '#signup' || hash === '#get-started') return 'signup';
  return 'landing';
};

const getBlogSlugFromLocation = () => {
  const match = window.location.pathname.toLowerCase().match(/^\/blog\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : '';
};

const clearAppPath = () => {
  const pathname = window.location.pathname.toLowerCase();
  if (
    pathname === '/profile' ||
    pathname === '/complete-profile' ||
    pathname === '/blog' ||
    pathname.startsWith('/blog/') ||
    pathname === '/our-team'
  ) {
    window.history.pushState(null, '', '/');
  }
};

export default function App() {
  const [currentView, setCurrentView] = useState(() => getViewFromLocation());
  const [blogSlug, setBlogSlug] = useState(() => getBlogSlugFromLocation());
  const { user, loading: authLoading } = useAuth();

  // Dark mode state with localStorage persistence and system preference fallback
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('longevita_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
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
      setBlogSlug(getBlogSlugFromLocation());
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const navigate = (view, options = {}) => {
    if (view === 'blog') {
      const path = options.slug ? `/blog/${options.slug}` : '/blog';
      window.history.pushState(null, '', path);
      setCurrentView('blog');
      setBlogSlug(options.slug || '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'team') {
      window.history.pushState(null, '', '/our-team');
      setCurrentView('team');
      setBlogSlug('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentView(view);
    setBlogSlug('');

    if (view === 'profile') {
      window.history.pushState(null, '', '/profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    clearAppPath();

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
      const section = (options.section || '#home').startsWith('#')
        ? options.section || '#home'
        : `#${options.section}`;
      window.location.hash = section;
      const scrollToSection = () => {
        if (section === '#home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        document.querySelector(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      if (currentView === 'landing') {
        scrollToSection();
      } else {
        window.setTimeout(scrollToSection, 80);
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <HealthDataProvider>
      {currentView === 'profile' && authLoading ? (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#07131D] text-slate-500 dark:text-slate-400">Loading your account...</div>
      ) : currentView === 'payment' ||
        currentView === 'admin' ||
        ((currentView === 'dashboard' || currentView === 'profile') && user) ||
        currentView === 'complete-profile' ||
        currentView === 'signup' ||
        currentView === 'login' ||
        (currentView === 'profile' && !user) ||
        currentView === 'blog' ||
        currentView === 'team' ? (
        <Suspense fallback={<RouteFallback />}>
          {currentView === 'payment' ? (
            <PaymentPage onNavigateDashboard={() => navigate('dashboard')} onNavigateHome={() => navigate('landing')} />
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
          ) : currentView === 'blog' ? (
            <div className="relative min-h-screen bg-white dark:bg-[#07131D] text-slate-800 dark:text-slate-100 selection:bg-teal-100 selection:text-teal-900 dark:selection:bg-teal-900/60 dark:selection:text-teal-100 transition-colors duration-300">
              <Navbar
                onNavigate={navigate}
                isDark={isDark}
                toggleDarkMode={toggleDarkMode}
                activePage="blog"
              />
              <BlogPage articleSlug={blogSlug} onNavigate={navigate} />
              <Footer onNavigate={navigate} />
            </div>
          ) : (
            <div className="relative min-h-screen bg-white dark:bg-[#07131D] text-slate-800 dark:text-slate-100 selection:bg-teal-100 selection:text-teal-900 dark:selection:bg-teal-900/60 dark:selection:text-teal-100 transition-colors duration-300">
              <Navbar
                onNavigate={navigate}
                isDark={isDark}
                toggleDarkMode={toggleDarkMode}
                activePage="team"
              />
              <OurTeamPage />
              <Footer onNavigate={navigate} />
            </div>
          )}
        </Suspense>
      ) : (
        <div className="relative min-h-screen bg-white dark:bg-[#07131D] text-slate-800 dark:text-slate-100 selection:bg-teal-100 selection:text-teal-900 dark:selection:bg-teal-900/60 dark:selection:text-teal-100 transition-colors duration-300">
          <div
            className="absolute top-0 right-1/4 w-[700px] h-[400px] bg-gradient-to-b from-[#E6FAF7]/60 dark:from-teal-950/30 via-[#F0FDF4]/30 dark:via-emerald-950/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
            aria-hidden="true"
          />

          <Navbar
            onNavigate={navigate}
            isDark={isDark}
            toggleDarkMode={toggleDarkMode}
          />
          <main>
            <Hero onNavigate={navigate} />
            <Suspense fallback={<LandingFallback />}>
              <HowItWorks onNavigate={navigate} />
              <About onNavigate={navigate} />
              <HealthTestingSection onNavigate={navigate} />
              <TestimonialsSection />
            </Suspense>
          </main>

          <Footer onNavigate={navigate} />
        </div>
      )}
    </HealthDataProvider>
  );
}
