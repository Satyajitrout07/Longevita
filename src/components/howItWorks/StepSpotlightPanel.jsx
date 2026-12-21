import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Interactive active-step spotlight panel below the 4-card journey,
 * giving keyboard & click feedback without visual clutter.
 */
export default function StepSpotlightPanel({
  steps,
  activeIndex,
  onSelectIndex,
}) {
  const prefersReducedMotion = useReducedMotion();
  const activeStep = steps[activeIndex];

  const goPrev = () => {
    onSelectIndex((activeIndex - 1 + steps.length) % steps.length);
  };

  const goNext = () => {
    onSelectIndex((activeIndex + 1) % steps.length);
  };

  return (
    <div
      id={`step-spotlight-${activeStep.id}`}
      role="region"
      aria-live="polite"
      aria-label={`Details for Step ${activeStep.number}: ${activeStep.title}`}
      className="mt-8 rounded-[24px] p-[1px] bg-gradient-to-r from-[#16B8A6]/40 via-slate-200/70 to-[#6EE7B7]/30 dark:via-white/10 shadow-[0_20px_50px_-18px_rgba(15,35,60,0.12)] dark:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)]"
    >
      <div className="rounded-[23px] bg-white/90 dark:bg-[#081A28]/90 backdrop-blur-xl px-5 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="flex-1 min-w-0"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tracking-[0.12em] uppercase bg-[#16B8A6]/15 text-[#0D9488] dark:text-[#5EEAD4] border border-[#16B8A6]/35">
                Step {activeStep.number} · {activeStep.category}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {activeStep.spotlightMetric}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-3">
              {activeStep.highlights.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] px-3 py-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16B8A6] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Step switcher controls */}
        <div className="flex items-center justify-between lg:justify-end gap-2.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200/80 dark:border-white/[0.07]">
          <div className="flex items-center gap-1.5" role="group" aria-label="Jump to step">
            {steps.map((s, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`Select step ${s.number}: ${s.title}`}
                  aria-current={selected ? 'step' : undefined}
                  className={`h-2 rounded-full transition-all duration-250 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] ${
                    selected
                      ? 'w-7 bg-[#16B8A6] shadow-[0_0_10px_rgba(22,184,166,0.7)]'
                      : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 ml-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous step"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/[0.05] hover:bg-[#16B8A6]/20 border border-slate-200 dark:border-white/10 hover:border-[#16B8A6]/50 text-slate-700 dark:text-slate-200 transition-all duration-150 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next step"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/[0.05] hover:bg-[#16B8A6]/20 border border-slate-200 dark:border-white/10 hover:border-[#16B8A6]/50 text-slate-700 dark:text-slate-200 transition-all duration-150 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
