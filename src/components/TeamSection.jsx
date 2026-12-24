import React from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/teamData';

function TeamCard({ member, index, prefersReducedMotion }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex w-full max-w-[360px] flex-col overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-[0_18px_40px_-20px_rgba(15,35,60,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_48px_-18px_rgba(13,148,136,0.26)] motion-reduce:transform-none dark:border-slate-800 dark:bg-[#0B1F2F] dark:hover:border-teal-800/70 sm:max-w-none sm:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.167rem)] xl:w-[calc(25%-1.3125rem)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-[#091724]">
        <img
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transform-none ${member.imagePosition}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06131D]/70 via-[#06131D]/20 to-transparent"
        />
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 h-2 w-2 rounded-full bg-[#16B8A6] shadow-[0_0_10px_rgba(22,184,166,0.85)]"
        />
      </div>
      <div className="relative space-y-1.5 px-5 py-5 sm:px-6 sm:py-6">
        <div
          aria-hidden="true"
          className="absolute left-5 top-0 h-px w-10 bg-gradient-to-r from-[#14B8A6] to-transparent sm:left-6"
        />
        <h3 className="text-[17px] font-extrabold leading-snug tracking-tight text-[#0A1C2A] dark:text-white">
          {member.name}
        </h3>
        <p className="text-sm font-medium leading-relaxed text-[#0D9488] dark:text-[#5EEAD4]">{member.role}</p>
      </div>
    </motion.article>
  );
}

export default function TeamSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="our-team"
        aria-labelledby="team-heading"
        className="relative overflow-hidden border-t border-slate-200/80 bg-white py-16 scroll-mt-4 transition-colors duration-300 dark:border-slate-800/70 dark:bg-[#07131D] sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full bg-gradient-to-bl from-[#CCFBF1]/50 via-[#D1FAE5]/25 to-transparent blur-3xl dark:from-teal-950/30 dark:via-emerald-950/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[340px] w-[420px] rounded-full bg-gradient-to-tr from-[#BAE6FD]/30 via-[#E6FAF7]/30 to-transparent blur-3xl dark:from-sky-950/20 dark:via-teal-950/15"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#EDFAF5] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#047857] dark:border-[#16B8A6]/30 dark:bg-[#16B8A6]/12 dark:text-[#6EE7B7]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />
              Our team
            </div>
            <h2
              id="team-heading"
              className="mb-4 text-balance text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:text-[42px] lg:text-[48px]"
            >
              Meet the People Behind Longevita
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-[16px] leading-[1.65] text-slate-600 dark:text-slate-300/90 sm:text-[17.5px]">
              Meet the passionate people building innovative healthcare experiences and making a difference in the future of healthcare.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6 sm:gap-7">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamCard
                key={member.id}
                member={member}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
