import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function BlogCta({ onExplore }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0F766E] py-20 text-white sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-[360px] w-[360px] rounded-full bg-[#14B8A6]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-[320px] w-[320px] rounded-full bg-[#CCFBF1]/10 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-10"
      >
        <h2 className="text-balance text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[42px] lg:text-[46px]">
          Take the First Step Towards Better Health
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-[16px] leading-[1.7] text-teal-50/90 sm:text-[18px]">
          Discover smarter ways to understand your health and build a healthier future with Longevita.
        </p>
        <button
          type="button"
          onClick={onExplore}
          className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0F766E] shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0FDFA] hover:shadow-xl motion-reduce:transform-none sm:mt-10"
        >
          Explore Longevita
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
