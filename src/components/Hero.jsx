import React from 'react';
import { 
  ArrowRight, 
  Pill, 
  UserCheck, 
  ClipboardList, 
  HeartPulse, 
  Brain, 
  ShieldCheck, 
  Sprout 
} from 'lucide-react';
import hero480Webp from '../assets/optimized/doctor-and-child-480.webp';
import hero960Webp from '../assets/optimized/doctor-and-child-960.webp';
import hero480Avif from '../assets/optimized/doctor-and-child-480.avif';
import hero960Avif from '../assets/optimized/doctor-and-child-960.avif';

const HERO_SIZES = '(min-width: 1024px) 480px, (min-width: 640px) 420px, 360px';

function HeroPortrait({ gradientId = 'organic-gradient', priority = false }) {
  return (
    <div className="relative w-full max-w-[540px] flex justify-center">
      <div 
        className="absolute inset-0 bg-gradient-to-tr from-[#99F6E4]/35 dark:from-teal-800/25 via-[#A7F3D0]/25 dark:via-emerald-900/20 to-[#BAE6FD]/30 dark:to-sky-900/20 rounded-[48px] filter blur-2xl -z-10 scale-95" 
        aria-hidden="true" 
      />
      
      <svg 
        className="pointer-events-none absolute -right-4 -top-8 -z-10 h-[240px] w-[240px] opacity-70 dark:opacity-40 sm:-right-6 sm:-top-10 sm:h-[420px] sm:w-[420px]"
        viewBox="0 0 400 400" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M320 180C360 260 280 340 190 350C100 360 40 280 60 190C80 100 160 50 250 70C300 80 300 140 320 180Z" 
          fill={`url(#${gradientId})`} 
          fillOpacity="0.45"
        />
        <path 
          d="M30 160C90 130 180 200 280 160C340 135 380 90 390 60" 
          stroke="#2DD4BF" 
          strokeWidth="1.5" 
          strokeOpacity="0.4" 
          strokeDasharray="4 6"
        />
        <path 
          d="M50 220C120 200 200 270 310 230C360 210 390 180 410 140" 
          stroke="#14B8A6" 
          strokeWidth="1.2" 
          strokeOpacity="0.25"
        />
        <defs>
          <linearGradient id={gradientId} x1="60" y1="70" x2="350" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#99F6E4" />
            <stop offset="0.6" stopColor="#E0F2FE" />
            <stop offset="1" stopColor="#DCFCE7" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl sm:max-w-[420px] lg:max-w-[480px]">
        <picture>
          <source
            type="image/avif"
            srcSet={`${hero480Avif} 480w, ${hero960Avif} 960w`}
            sizes={HERO_SIZES}
          />
          <source
            type="image/webp"
            srcSet={`${hero480Webp} 480w, ${hero960Webp} 960w`}
            sizes={HERO_SIZES}
          />
          <img
            src={hero960Webp}
            srcSet={`${hero480Webp} 480w, ${hero960Webp} 960w`}
            sizes={HERO_SIZES}
            alt="Doctor smiling with a young child holding a teddy bear"
            width={480}
            height={523}
            decoding="async"
            fetchPriority={priority ? 'high' : 'low'}
            className="h-auto w-full select-none object-cover object-[center_18%] transition-transform duration-500 ease-out hover:scale-[1.02] motion-reduce:transform-none motion-reduce:hover:scale-100"
          />
        </picture>
      </div>
    </div>
  );
}

export default function Hero({ onNavigate }) {
  const checklistItems = [
    { label: 'Monitor', icon: HeartPulse },
    { label: 'Understand', icon: Brain },
    { label: 'Prevent', icon: ShieldCheck },
    { label: 'Thrive', icon: Sprout },
  ];

  const features = [
    {
      title: 'Track',
      subtitle: 'Health Markers',
      icon: Pill,
      bg: 'bg-[#D6F5F3] dark:bg-teal-950/70',
      iconColor: 'text-[#0D9488] dark:text-teal-300',
    },
    {
      title: 'Expert',
      subtitle: 'Guidance',
      icon: UserCheck,
      bg: 'bg-[#E0F2FE] dark:bg-sky-950/70',
      iconColor: 'text-[#0284C7] dark:text-sky-300',
    },
    {
      title: 'Personalised',
      subtitle: 'Plans',
      icon: ClipboardList,
      bg: 'bg-[#DCFCE7] dark:bg-emerald-950/70',
      iconColor: 'text-[#16A34A] dark:text-emerald-300',
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-x-clip scroll-mt-20 pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20 transition-colors duration-300"
    >
      {/* Background ambient teal & mint watercolor gradients */}
      <div 
        className="absolute top-12 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#CCFBF1]/50 dark:from-teal-900/20 via-[#E0F2FE]/30 dark:via-sky-900/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-10 left-1/4 w-[450px] h-[450px] bg-gradient-to-tr from-[#D1FAE5]/30 dark:from-emerald-950/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Hero Content */}
          <div className="hero-fade-up z-10 flex flex-col items-start pt-2 lg:col-span-6 xl:col-span-6 lg:pt-4">
            
            {/* Pill Tag / Category Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDFAF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800/70 text-[#047857] dark:text-emerald-300 text-[11px] sm:text-[11.5px] font-bold tracking-[0.06em] uppercase mb-5 sm:mb-7 shadow-xs">
              <span className="sm:hidden">Preventive health</span>
              <span className="hidden sm:inline">Preventive health for a healthier tomorrow</span>
            </div>

            <h1 className="text-[28px] sm:text-[36px] lg:text-[56px] xl:text-[64px] font-extrabold text-[#0A1C2A] dark:text-white tracking-[-0.03em] leading-[1.12] mb-4 sm:mb-6 text-balance transition-colors duration-200">
              Live healthier for a longer tomorrow
            </h1>

            {/* Subtitle */}
            <p className="text-[17px] sm:text-[18px] text-slate-600 dark:text-slate-300 font-normal leading-[1.6] max-w-[480px] mb-8 sm:mb-9 text-pretty transition-colors duration-200">
              Personalised health tracking, expert guidance and preventive care — all in one place.
            </p>

            {/* Tablet / mobile portrait — sits above Explore Plans */}
            <div className="mb-6 w-full lg:hidden">
              <HeroPortrait gradientId="organic-gradient-mobile" priority />
              <div className="mx-auto mt-4 grid w-full max-w-[420px] grid-cols-1 gap-3">
                <div className="glass-card rounded-[22px] px-5 py-4">
                  <p className="text-[14px] font-medium leading-[1.4] tracking-[-0.01em] text-[#1E3A56] dark:text-teal-100">
                    Small steps today, a healthier tomorrow
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {checklistItems.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="white-float-card group flex cursor-pointer items-center gap-2.5 rounded-[22px] px-3.5 py-3.5 transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none motion-reduce:hover:translate-y-0"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6F8F3] text-[#0D9488] shadow-xs transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#0D9488] group-hover:text-white group-hover:shadow-md dark:bg-teal-950/80 dark:text-teal-300 dark:group-hover:bg-teal-400 dark:group-hover:text-[#06131D] motion-reduce:transform-none motion-reduce:group-hover:scale-100">
                          <ItemIcon className="h-3.5 w-3.5 stroke-[2.4] transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100" />
                        </div>
                        <span className="text-[13.5px] font-semibold text-slate-800 transition-colors duration-300 group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-300">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Explore Plans CTA Button */}
            <div className="mb-8 sm:mb-12">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('signup')}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0A1C2A] px-8 py-4 text-[16px] font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#142C3E] hover:shadow-xl active:translate-y-0 motion-reduce:transform-none dark:bg-teal-500 dark:text-[#06131D] dark:hover:bg-teal-400"
              >
                <span>Explore Plans</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
              </button>
            </div>

            {/* Bottom 3 Feature Pillars */}
            <div className="grid grid-cols-3 gap-2 sm:gap-8 pt-2 w-full max-w-[500px]">
              {features.map((feat) => {
                const IconComponent = feat.icon;
                return (
                  <div key={feat.title} className="flex flex-col items-start group cursor-pointer">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${feat.bg} flex items-center justify-center ${feat.iconColor} mb-2 sm:mb-3.5 shadow-xs transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg motion-reduce:transform-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0`}>
                      <IconComponent className="w-5 h-5 stroke-[2.2] transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100" />
                    </div>
                    <span className="text-[13px] sm:text-[15px] font-bold text-[#0A1C2A] dark:text-white tracking-[-0.01em] leading-tight transition-colors duration-200 group-hover:text-teal-700 dark:group-hover:text-teal-300">
                      {feat.title}
                    </span>
                    <span className="text-[12px] sm:text-[13.5px] font-medium text-slate-500 dark:text-slate-400 leading-tight mt-1 transition-colors duration-200">
                      {feat.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: desktop visual & floating cards */}
          <div className="hero-fade-up hero-fade-up-delay relative hidden lg:mt-0 lg:flex lg:col-span-6 lg:flex-col lg:items-center lg:justify-center xl:col-span-6">
            <HeroPortrait gradientId="organic-gradient-desktop" priority />

              {/* Floating Card 1 — desktop only, sits on wall, not faces */}
              <div className="absolute top-4 right-1 z-20 hidden animate-float-gentle lg:block lg:-right-3 xl:right-0">
                <div className="glass-card max-w-[168px] rounded-[22px] px-4 py-4 transition-transform duration-300 hover:scale-105 motion-reduce:transform-none motion-reduce:hover:scale-100">
                  <p className="text-[14px] font-medium leading-[1.38] tracking-[-0.01em] text-[#1E3A56] dark:text-teal-100">
                    Small steps today, a healthier tomorrow
                  </p>
                </div>
              </div>

              {/* Floating Card 2 — desktop only, lower-left coat area */}
              <div className="absolute bottom-6 left-1 z-20 hidden animate-float-subtle lg:block lg:-left-2">
                <div className="white-float-card min-w-[180px] rounded-[24px] p-4 transition-transform duration-300 hover:scale-[1.02] motion-reduce:transform-none motion-reduce:hover:scale-100 sm:p-5">
                  <ul className="space-y-3.5">
                    {checklistItems.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <li key={item.label} className="group flex cursor-pointer items-center gap-3.5">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E6F8F3] text-[#0D9488] transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#0D9488] group-hover:text-white group-hover:shadow-md dark:bg-teal-950/80 dark:text-teal-300 dark:group-hover:bg-teal-400 dark:group-hover:text-[#06131D] motion-reduce:transform-none motion-reduce:group-hover:scale-100">
                            <ItemIcon className="h-3.5 w-3.5 stroke-[2.4] transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100" />
                          </div>
                          <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-slate-800 transition-colors duration-300 group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-300">
                            {item.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
          </div>

        </div>
      </div>
    </section>
  );
}
