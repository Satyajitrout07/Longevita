import React from 'react';
import { Quote } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { TEAM_PHOTO_SIZES } from '../../data/teamData';

export default function TeamMemberSection({ member, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const imageOnRight = index % 2 === 1;
  const muted = index % 2 === 1;

  return (
    <section
      aria-labelledby={`team-member-${member.id}`}
      className={`relative overflow-hidden py-8 transition-colors duration-300 sm:py-10 lg:py-5 ${
        muted ? 'bg-[#F7FBFA] dark:bg-[#06131D]' : 'bg-white dark:bg-[#07131D]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-row items-stretch gap-3 sm:items-center sm:gap-8 lg:gap-12 ${
            imageOnRight ? 'flex-row-reverse' : ''
          }`}
        >
          <div className="group flex w-[118px] shrink-0 self-stretch min-[380px]:w-[158px] sm:block sm:w-[200px] sm:self-auto lg:w-[268px]">
            <div className="relative min-h-[168px] w-full flex-1 overflow-hidden rounded-2xl bg-slate-100 shadow-[0_16px_36px_-18px_rgba(10,28,42,0.22)] dark:bg-[#091724] dark:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.55)] sm:aspect-[3/4] sm:h-auto sm:min-h-0 sm:flex-none sm:rounded-[22px] lg:rounded-[24px]">
              <img
                src={member.photo}
                srcSet={member.photoSrcSet}
                sizes={TEAM_PHOTO_SIZES}
                alt={`${member.name}, ${member.role}`}
                width={536}
                height={670}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none ${member.imagePosition || 'object-[center_14%]'}`}
              />
            </div>
          </div>

          <article className="flex h-full min-w-0 flex-1 flex-col justify-center rounded-2xl border border-slate-100 bg-white p-3.5 shadow-[0_18px_40px_-20px_rgba(15,35,60,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-[0_24px_48px_-18px_rgba(13,148,136,0.22)] motion-reduce:transform-none dark:border-slate-800 dark:bg-[#0B1F2F] dark:hover:border-teal-800/70 sm:rounded-[28px] sm:p-7 lg:p-9">
            <Quote
              aria-hidden="true"
              className="mb-2.5 h-6 w-6 text-teal-500/70 dark:text-teal-400/70 sm:mb-4 sm:h-8 sm:w-8"
            />
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D9488] dark:text-[#5EEAD4] sm:text-[11px]">
              Leadership
            </p>
            <h2
              id={`team-member-${member.id}`}
              className="mt-1.5 text-balance text-[18px] font-extrabold leading-[1.2] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:mt-3 sm:text-[28px] lg:text-[34px]"
            >
              {member.name}
            </h2>
            <p className="mt-1 text-[12px] font-semibold leading-snug text-[#0D9488] dark:text-[#5EEAD4] sm:mt-2 sm:text-[15px] sm:leading-relaxed lg:text-base">
              {member.role}
            </p>
            <p className="mt-2.5 text-pretty text-[13px] leading-[1.6] text-slate-600 dark:text-slate-300/90 sm:mt-5 sm:max-w-xl sm:text-[16px] sm:leading-[1.75]">
              {member.bio}
            </p>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
