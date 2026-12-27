import React from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/teamData';
import TeamMemberSection from './team/TeamMemberSection';
import OurJourneySection from './team/OurJourneySection';

export default function OurTeamPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <section className="relative overflow-hidden bg-[#F7FBFA] py-12 transition-colors duration-300 dark:bg-[#06131D] sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[560px] rounded-full bg-gradient-to-br from-[#CCFBF1]/55 via-[#D1FAE5]/30 to-transparent blur-3xl dark:from-teal-950/35 dark:via-emerald-950/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-gradient-to-tl from-[#BAE6FD]/30 via-[#E6FAF7]/30 to-transparent blur-3xl dark:from-sky-950/20 dark:via-teal-950/15"
          />
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-8"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#EDFAF5] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#047857] dark:border-[#16B8A6]/30 dark:bg-[#16B8A6]/12 dark:text-[#6EE7B7]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />
              Our team
            </div>
            <h1 className="text-balance text-[28px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0A1C2A] dark:text-white sm:text-[44px] lg:text-[56px]">
              Meet the People Behind Longevita
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300/90 sm:mt-6 sm:text-[18px]">
              Our team brings together passionate founders, engineers, and technology professionals working together to build innovative healthcare experiences.
            </p>
          </motion.div>
        </section>

        {TEAM_MEMBERS.map((member, index) => (
          <TeamMemberSection key={member.id} member={member} index={index} />
        ))}

        <OurJourneySection />
      </main>
    </MotionConfig>
  );
}
