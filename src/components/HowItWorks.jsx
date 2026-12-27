import React, { useState } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { JOURNEY_STEPS } from './howItWorks/stepData';
import GuidedJourney from './howItWorks/GuidedJourney';

export default function HowItWorks({ onNavigate }) {
  const [journeyIndex, setJourneyIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="relative overflow-hidden bg-[#F7FBFA] dark:bg-[#06131D] text-[#0A1C2A] dark:text-white py-12 sm:py-16 lg:py-20 scroll-mt-20 border-t border-slate-200/80 dark:border-teal-500/15 transition-colors duration-300"
      >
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
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 lg:mb-12"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#EDFAF5] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#047857] shadow-[0_0_24px_-6px_rgba(22,184,166,0.25)] dark:border-[#16B8A6]/30 dark:bg-[#16B8A6]/12 dark:text-[#6EE7B7] dark:shadow-[0_0_24px_-6px_rgba(22,184,166,0.45)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />
              How it works
            </div>

            <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-10">
              <h2
                id="how-it-works-heading"
                className="text-balance text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:text-[40px] lg:col-span-7 lg:text-[48px]"
              >
                A smarter way to take control of your health.
              </h2>
              <p className="max-w-md text-pretty text-[15px] leading-[1.65] text-slate-600 dark:text-slate-300/90 sm:text-[17px] lg:col-span-5 lg:justify-self-end lg:text-right">
                Four connected steps, from personalized testing to clear insights, guided action and ongoing progress monitoring.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <GuidedJourney
              steps={JOURNEY_STEPS}
              activeIndex={journeyIndex}
              onSelectIndex={setJourneyIndex}
              onNavigate={onNavigate}
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
