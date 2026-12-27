import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { HEALTH_CATEGORIES } from '../data/healthTestingData';

const EXPLORE_LINKS = [
  { name: 'Home', view: 'landing', section: '#home' },
  { name: 'How it works', view: 'landing', section: '#how-it-works' },
  { name: 'About', view: 'landing', section: '#about' },
  { name: 'Our Team', view: 'team' },
  { name: 'Blog', view: 'blog' },
  { name: 'Plans', view: 'landing', section: '#plans' },
];

const ACCOUNT_LINKS = [
  { name: 'Sign In', view: 'login' },
  { name: 'Create Account', view: 'signup' },
  { name: 'Member Dashboard', view: 'dashboard' },
  { name: 'Admin Dashboard', view: 'admin' },
  { name: 'Complete Profile', view: 'complete-profile' },
];

const CARE_LINKS = [
  { name: 'All health tests', view: 'landing', section: '#health-tests' },
  ...HEALTH_CATEGORIES.slice(0, 5).map((category) => ({
    name: category.name,
    view: 'landing',
    section: '#health-tests',
  })),
];

function FooterLink({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-fit text-left text-[14px] leading-7 text-slate-300/90 transition-colors duration-200 hover:text-[#5EEAD4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
    >
      {children}
    </button>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="h-9 w-9">
      <path d="M18 35C16 24 9 13 3 8C12 8 20 16 21 27C21 30 20 33 18 35Z" fill="#0F766E" />
      <path d="M19 30C20 19 27 8 37 3C35 14 29 25 21 31C20 32 19 31 19 30Z" fill="#10D6B4" />
    </svg>
  );
}

export default function Footer({ onNavigate }) {
  const go = (view, section) => {
    if (section) {
      onNavigate?.(view, { section });
      return;
    }
    onNavigate?.(view);
  };

  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden bg-[#07131D] text-slate-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-64 w-[28rem] rounded-full bg-[#0D9488]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-0 h-56 w-80 rounded-full bg-[#10D6B4]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="col-span-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => go('landing', '#home')}
              aria-label="Longevita Home"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <LogoMark />
              <span className="text-[22px] font-bold tracking-[-1px] text-white">Longevita</span>
            </button>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-slate-400">
              Personalised health tracking, expert guidance, and preventive care — built to help you live healthier, for longer.
            </p>
            <p className="mt-5 text-[13px] font-medium text-slate-500">
              Dipti Ranjan Behera (Pankaj)
            </p>
          </div>

          <nav aria-label="Explore Longevita" className="lg:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
              Explore
            </p>
            <ul className="mt-4 space-y-0.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.name}>
                  <FooterLink onClick={() => go(link.view, link.section)}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Health tests" className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
              Care
            </p>
            <ul className="mt-4 space-y-0.5">
              {CARE_LINKS.map((link) => (
                <li key={link.name}>
                  <FooterLink onClick={() => go(link.view, link.section)}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
              Contact
            </p>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href="tel:+919777740059"
                  className="group flex items-start gap-3 text-[14px] leading-snug text-slate-300/90 transition-colors hover:text-[#5EEAD4]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      Phone
                    </span>
                    +91 9777740059
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:behera46013@gmail.com"
                  className="group flex items-start gap-3 text-[14px] leading-snug text-slate-300/90 transition-colors hover:text-[#5EEAD4]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      Email
                    </span>
                    behera46013@gmail.com
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[14px] leading-snug text-slate-300/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                    Address
                  </span>
                  Swasti Nagar, Tamulia, Near Ramarani College, 756056, Balasore, Odisha, India.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Longevita Health Inc. All rights reserved.
          </p>
          <nav aria-label="Account" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
            {ACCOUNT_LINKS.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => go(link.view)}
                className="transition-colors hover:text-[#5EEAD4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
              >
                {link.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
