import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';

const STEP_ICONS = {
  calendar: Calendar,
  refresh: RefreshCw,
  clipboard: ClipboardList,
  trend: TrendingUp,
};

export default function GuidedJourney({
  steps,
  activeIndex,
  onSelectIndex,
  onNavigate,
}) {
  const prefersReducedMotion = useReducedMotion();
  const activeStep = steps[activeIndex];
  const ActiveIcon = STEP_ICONS[activeStep.icon] || Calendar;

  return (
    <div className="grid grid-cols-1 items-stretch gap-4 md:gap-5 lg:grid-cols-12 lg:gap-6">
      <div className="flex h-full min-h-0 flex-col gap-3 lg:col-span-5" role="group" aria-label="How it works steps">
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[step.icon] || Calendar;
          const selected = idx === activeIndex;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-pressed={selected}
              aria-controls="how-it-works-guided-detail"
              className={`flex w-full flex-1 items-center gap-3 rounded-[20px] border px-3.5 py-3 text-left transition-colors duration-200 sm:gap-3.5 sm:rounded-[22px] sm:px-5 sm:py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                selected
                  ? 'border-[#0D9488] bg-[#0D9488] text-white shadow-[0_14px_32px_-16px_rgba(13,148,136,0.55)] hover:bg-[#0F766E] dark:border-[#14B8A6] dark:bg-[#14B8A6] dark:text-[#06241F] dark:hover:bg-[#2DD4BF]'
                  : 'border-[#0A1720]/12 bg-[#EDFAF5] text-[#0A1C2A] hover:border-[#16B8A6]/45 hover:bg-[#D1FAE5] dark:border-white/10 dark:bg-[#0B1F2F] dark:text-white dark:hover:border-[#14B8A6]/40 dark:hover:bg-[#102433]'
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl ${
                  selected
                    ? 'bg-white/20 text-white dark:bg-[#06241F]/15 dark:text-[#06241F]'
                    : 'bg-white text-[#0D9488] dark:bg-[#16B8A6]/12 dark:text-[#5EEAD4]'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-[11px] font-semibold tracking-wide ${
                    selected ? 'text-white/90 dark:text-[#06241F]/80' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Step {step.number}
                </span>
                <span className="mt-0.5 block text-[15px] font-bold leading-snug tracking-[-0.02em] sm:text-[16px]">
                  {step.title}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  selected ? 'translate-x-0.5 text-white dark:text-[#06241F]' : 'text-slate-500 dark:text-slate-300'
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex h-full min-h-0 flex-col lg:col-span-7">
        <div className="flex h-full min-h-0 flex-1 flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            id="how-it-works-guided-detail"
            role="region"
            aria-label={`${activeStep.category}: ${activeStep.spotlightMetric}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full min-h-full flex-1 flex-col rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_22px_50px_-24px_rgba(15,35,60,0.18)] dark:border-white/10 dark:bg-[#0B1F2F] sm:rounded-[28px] sm:p-8"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#14B8A6] text-[#06241F]">
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F766E] dark:text-[#5EEAD4]">
                {activeStep.category}
              </p>
            </div>

            <h3 className="text-balance text-[22px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:text-[32px]">
              {activeStep.spotlightMetric}
            </h3>
            <p className="mt-3 max-w-xl text-pretty text-[15px] leading-[1.7] text-slate-700 dark:text-slate-200 sm:text-[16px]">
              {activeStep.description}
            </p>

            <ul className="mt-6 space-y-3">
              {activeStep.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                  <span className="text-[14px] leading-snug text-slate-700 dark:text-slate-200 sm:text-[15px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-slate-200 pt-5 dark:border-white/10 sm:pt-6">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('signup')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#6EE7B7] px-6 py-3 text-sm font-bold text-[#06241F] shadow-[0_12px_28px_-10px_rgba(110,231,183,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#99F6E4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0B1F2F]"
              >
                Start Your Health Journey
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
