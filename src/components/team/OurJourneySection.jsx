import React from 'react';
import { Compass, Eye, HeartHandshake } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import journeyImage from '../../assets/optimized/doctor-and-child-960.webp';
import journeyImage480 from '../../assets/optimized/doctor-and-child-480.webp';

const JOURNEY_POINTS = [
  {
    id: 'purpose',
    title: 'Our Purpose',
    body: 'To build innovative digital healthcare experiences that help people make better decisions about their health.',
    icon: HeartHandshake,
  },
  {
    id: 'vision',
    title: 'Our Vision',
    body: 'To make modern, accessible, and technology-driven healthcare experiences available to everyone.',
    icon: Eye,
  },
  {
    id: 'mission',
    title: 'Our Mission',
    body: 'To combine technology, innovation, and user-focused design to create meaningful healthcare solutions.',
    icon: Compass,
  },
];

export default function OurJourneySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="our-journey-heading"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#F7FBFA] py-12 transition-colors duration-300 dark:border-slate-800/70 dark:bg-[#06131D] sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[340px] w-[420px] rounded-full bg-gradient-to-tr from-[#CCFBF1]/45 via-[#D1FAE5]/25 to-transparent blur-3xl dark:from-teal-950/30 dark:via-emerald-950/15"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D9488] dark:text-[#5EEAD4]">
              Who we are
            </p>
            <h2
              id="our-journey-heading"
              className="mt-3 text-balance text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:text-[36px] lg:text-[40px]"
            >
              Our Journey: Growing Through Innovation
            </h2>

            <div className="mt-8 space-y-5">
              {JOURNEY_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.id}
                    className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-[0_14px_32px_-20px_rgba(15,35,60,0.16)] transition-colors duration-300 dark:border-slate-800 dark:bg-[#0B1F2F] sm:p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDFAF5] text-[#0D9488] dark:bg-[#16B8A6]/12 dark:text-[#5EEAD4]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold tracking-tight text-[#0A1C2A] dark:text-white">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                          {point.body}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="group lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] bg-slate-100 shadow-[0_28px_70px_-24px_rgba(10,28,42,0.28)] dark:bg-[#091724] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]">
              <img
                src={journeyImage}
                srcSet={`${journeyImage480} 480w, ${journeyImage} 960w`}
                sizes="(min-width: 1024px) 540px, 100vw"
                alt="Clinician and child sharing a calm, trusted healthcare moment"
                width={960}
                height={1046}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
