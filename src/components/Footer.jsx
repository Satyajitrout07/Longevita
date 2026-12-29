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
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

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

        <div className="flex items-center justify-between gap-3 py-6 sm:gap-4">
          <p className="min-w-0 text-left text-base font-medium text-slate-400">
            © {new Date().getFullYear()} Longevita Health Inc. All rights reserved.
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <a
              href="https://www.instagram.com/longevita.technology/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="group relative"
            >
              <InstagramIcon className="h-6 w-6" />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-900 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                Instagram
              </span>
            </a>
            <a
              href="https://www.linkedin.com/in/longe-vita-048262459/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="group relative"
            >
              <LinkedinIcon className="h-6 w-6" />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-900 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                LinkedIn
              </span>
            </a>
            <a
              href="https://x.com/longevitatechno"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              title="X (Twitter)"
              className="group relative text-white"
            >
              <XIcon className="h-6 w-6" />
              <span className="pointer-events-none absolute -top-8 right-0 whitespace-nowrap rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-900 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                X (Twitter)
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
