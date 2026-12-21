import React, { useState } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { JOURNEY_STEPS } from './howItWorks/stepData';
import TiltGlassCard from './howItWorks/TiltGlassCard';
import {
  ScheduleTestVisual,
  InsightsDashboardVisual,
  TakeActionVisual,
  TrackProgressVisual,
} from './howItWorks/StepVisuals';
import StepSpotlightPanel from './howItWorks/StepSpotlightPanel';

export default function HowItWorks({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [checkedActionIds, setCheckedActionIds] = useState(['review', 'nutrition']);
  const prefersReducedMotion = useReducedMotion();

  const handleToggleChecklistItem = (itemId) => {
    setActiveIndex(2);
    setCheckedActionIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleGridKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % JOURNEY_STEPS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + JOURNEY_STEPS.length) % JOURNEY_STEPS.length);
    }
  };

  const renderStepVisual = (stepId, isActive) => {
    switch (stepId) {
      case 'schedule':
        return <ScheduleTestVisual isActive={isActive} />;
      case 'insights':
        return <InsightsDashboardVisual isActive={isActive} />;
      case 'action':
        return (
          <TakeActionVisual
            isActive={isActive}
            checkedIds={checkedActionIds}
            onToggleItem={handleToggleChecklistItem}
          />
        );
      case 'track':
        return <TrackProgressVisual isActive={isActive} />;
      default:
        return null;
    }
  };

  const progressFraction = (activeIndex + 1) / JOURNEY_STEPS.length;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="relative overflow-hidden bg-[#F7FBFA] dark:bg-[#06131D] text-[#0A1C2A] dark:text-white py-20 sm:py-24 lg:py-28 scroll-mt-4 border-t border-slate-200/80 dark:border-teal-500/15 transition-colors duration-300"
      >
        {/* Ambient background radial lighting & subtle architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(22,184,166,0.14),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/4 w-[520px] h-[340px] rounded-full bg-[#16B8A6]/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-24 w-[420px] h-[340px] rounded-full bg-emerald-400/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#5eead4_1px,transparent_1px),linear-gradient(to_bottom,#5eead4_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center mb-12 lg:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDFAF5] dark:bg-[#16B8A6]/12 border border-[#A7F3D0] dark:border-[#16B8A6]/30 text-[#047857] dark:text-[#6EE7B7] text-[11px] font-bold tracking-[0.14em] uppercase mb-5 shadow-[0_0_24px_-6px_rgba(22,184,166,0.25)] dark:shadow-[0_0_24px_-6px_rgba(22,184,166,0.45)]">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#16B8A6]" />
              YOUR HEALTH JOURNEY
            </div>

            <h2
              id="how-it-works-heading"
              className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#0A1C2A] dark:text-white text-balance mb-4"
            >
              A smarter way to take control of your health.
            </h2>

            <p className="text-[16px] sm:text-[17.5px] text-slate-600 dark:text-slate-300/90 leading-[1.65] max-w-2xl mx-auto text-pretty">
              Four connected steps designed to move you smoothly from personalized testing to clear biomarker insights, guided action, and ongoing progress monitoring.
            </p>
          </motion.div>

          {/* Desktop Interactive Connecting Timeline */}
          <div className="hidden lg:block mb-8 px-12" aria-hidden="true">
            <div className="relative h-10 flex items-center">
              {/* Base track */}
              <div className="absolute inset-x-0 h-[2px] rounded-full bg-slate-200 dark:bg-white/[0.08]" />

              {/* Animated active progress line */}
              <motion.div
                className="absolute left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#16B8A6] via-[#2DD4BF] to-[#6EE7B7] shadow-[0_0_12px_rgba(22,184,166,0.65)]"
                style={{ transformOrigin: 'left' }}
                animate={{ scaleX: progressFraction }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Step nodes aligned to 4 columns */}
              <div className="relative w-full grid grid-cols-4">
                {JOURNEY_STEPS.map((step, idx) => {
                  const reached = idx <= activeIndex;
                  const current = idx === activeIndex;
                  return (
                    <div key={step.id} className="flex items-center justify-center">
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setActiveIndex(idx)}
                        className={`relative flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                          current
                            ? 'bg-white dark:bg-[#0B2233] border-[#16B8A6] text-[#0D9488] dark:text-[#6EE7B7] shadow-[0_0_20px_rgba(22,184,166,0.28)] dark:shadow-[0_0_20px_rgba(22,184,166,0.45)] scale-105'
                            : reached
                            ? 'bg-[#E6FAF7] dark:bg-[#091D2C] border-[#16B8A6]/45 text-teal-700 dark:text-teal-200'
                            : 'bg-white dark:bg-[#071622] border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-teal-300 dark:hover:border-white/25'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            current
                              ? 'bg-[#6EE7B7] shadow-[0_0_8px_#6EE7B7]'
                              : reached
                              ? 'bg-[#16B8A6]'
                              : 'bg-slate-300 dark:bg-slate-600'
                          }`}
                        />
                        <span>{step.number}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet compact progress indicator */}
          <div className="lg:hidden mb-6 flex items-center justify-between gap-3 px-1">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D9488] dark:text-[#5EEAD4]">
              Step {JOURNEY_STEPS[activeIndex].number} of 04
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.08] overflow-hidden max-w-[200px]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#16B8A6] to-[#6EE7B7]"
                animate={{ width: `${progressFraction * 100}%` }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
              />
            </div>
          </div>

          {/* Four-Step Interactive Grid */}
          <div
            onKeyDown={handleGridKeyDown}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch"
          >
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <TiltGlassCard
                  key={step.id}
                  index={idx}
                  isActive={isActive}
                  onSelect={() => setActiveIndex(idx)}
                  stepNumber={step.number}
                  category={step.category}
                  title={step.title}
                  controlsId={`step-spotlight-${step.id}`}
                >
                  <div className="mt-4 mb-4">
                    {renderStepVisual(step.id, isActive)}
                  </div>

                  <p
                    className={`text-[13.5px] sm:text-[14px] leading-[1.6] text-pretty ${
                      isActive
                        ? 'text-slate-600 dark:text-slate-200'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {step.description}
                  </p>
                </TiltGlassCard>
              );
            })}
          </div>

          {/* Active Step Spotlight Panel */}
          <StepSpotlightPanel
            steps={JOURNEY_STEPS}
            activeIndex={activeIndex}
            onSelectIndex={setActiveIndex}
          />

          {/* Final Journey CTA */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mt-11 sm:mt-12 flex flex-col items-center text-center gap-3"
          >
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('signup')}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full text-[15.5px] font-bold text-[#06131D] bg-gradient-to-r from-[#16B8A6] via-[#2DD4BF] to-[#6EE7B7] shadow-[0_14px_38px_-8px_rgba(22,184,166,0.55)] hover:shadow-[0_20px_46px_-6px_rgba(22,184,166,0.75)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#06131D]"
            >
              <span>Start Your Health Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Use arrow keys or select any step above to explore the full process.
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
