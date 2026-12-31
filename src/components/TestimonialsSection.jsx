import React, { memo } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import somyaPhoto80 from '../assets/optimized/somya-sahoo-80.webp';
import somyaPhoto160 from '../assets/optimized/somya-sahoo-160.webp';
import jituPhoto80 from '../assets/optimized/jitu-black-bamba-80.webp';
import jituPhoto160 from '../assets/optimized/jitu-black-bamba-160.webp';
import amiyaPhoto80 from '../assets/optimized/amiya-ranjan-80.webp';
import amiyaPhoto160 from '../assets/optimized/amiya-ranjan-160.webp';

const TESTIMONIALS = [
  {
    id: 'somya-sahoo',
    name: 'Somya Sahoo',
    role: 'Longevita member',
    rating: 5,
    photo: somyaPhoto160,
    photoSrcSet: `${somyaPhoto80} 80w, ${somyaPhoto160} 160w`,
    initials: 'SS',
    message:
      'The preventive panels finally made my lab reports make sense. I can see trends, not just numbers, and the clinician walkthrough felt calm and clear.',
  },
  {
    id: 'black-bamba-jitu',
    name: 'Black Bamba (Jitu)',
    role: 'Longevita member',
    rating: 5,
    photo: jituPhoto160,
    photoSrcSet: `${jituPhoto80} 80w, ${jituPhoto160} 160w`,
    initials: 'JB',
    message:
      'Booking was simple and the dashboard is easy to live with. I finally have a health timeline I actually check — Longevita feels like care, not paperwork.',
  },
  {
    id: 'amiya-ranjan',
    name: 'Amiya Ranjan',
    role: 'Longevita member',
    rating: 4,
    photo: amiyaPhoto160,
    photoSrcSet: `${amiyaPhoto80} 80w, ${amiyaPhoto160} 160w`,
    initials: 'AR',
    message:
      'I used to skip annual tests. The reminders and plain-language insights helped me stay consistent without feeling overwhelmed.',
  },
];

function StarRating({ value }) {
  return (
    <div className="flex shrink-0 items-center gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 sm:h-[18px] sm:w-[18px] ${
            value >= star ? 'fill-amber-400 text-amber-400' : 'fill-none text-slate-300 dark:text-slate-600'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const TestimonialCard = memo(function TestimonialCard({ testimonial, isClone = false }) {
  return (
    <article
      className="group flex h-full w-[min(78vw,300px)] shrink-0 flex-col rounded-[28px] border border-slate-100 bg-white p-5 shadow-[0_18px_40px_-18px_rgba(15,35,60,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-200 hover:shadow-[0_26px_52px_-18px_rgba(13,148,136,0.3)] motion-reduce:transform-none dark:border-slate-800 dark:bg-[#0B1F2F] dark:hover:border-teal-700/80 sm:w-[360px] sm:p-6 lg:w-[400px] lg:p-7"
      aria-hidden={isClone ? true : undefined}
    >
      <Quote
        className="mb-4 h-7 w-7 text-teal-500/80 transition-colors duration-300 group-hover:text-teal-500 dark:text-teal-400/80"
        aria-hidden="true"
      />
      <blockquote className="flex-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[16px] sm:leading-[1.7]">
        <p>“{testimonial.message}”</p>
      </blockquote>
      <footer className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5 dark:border-slate-800 sm:gap-4">
        {testimonial.photo ? (
          <img
            src={testimonial.photo}
            srcSet={testimonial.photoSrcSet}
            sizes="64px"
            alt=""
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="h-14 w-14 shrink-0 rounded-full object-cover shadow-md ring-2 ring-white transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none dark:ring-[#0B1F2F] sm:h-16 sm:w-16"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EDFAF5] text-sm font-bold tracking-wide text-[#0D9488] shadow-md ring-2 ring-white dark:bg-[#16B8A6]/15 dark:text-[#5EEAD4] dark:ring-[#0B1F2F] sm:h-16 sm:w-16 sm:text-base"
          >
            {testimonial.initials}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold leading-snug text-[#0A1C2A] dark:text-white">{testimonial.name}</p>
          <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">{testimonial.role}</p>
          <div className="mt-2">
            <StarRating value={testimonial.rating} />
          </div>
        </div>
      </footer>
    </article>
  );
});

function TestimonialTrack({ isClone = false }) {
  return (
    <div className="flex gap-5 pr-5 sm:gap-6 sm:pr-6" aria-hidden={isClone ? true : undefined}>
      {TESTIMONIALS.map((testimonial) => (
        <TestimonialCard
          key={`${isClone ? 'loop' : 'live'}-${testimonial.id}`}
          testimonial={testimonial}
          isClone={isClone}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="relative overflow-hidden border-t border-slate-200/80 bg-[#F7FBFA] py-12 scroll-mt-20 transition-colors duration-300 dark:border-slate-800/70 dark:bg-[#06131D] sm:py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-0 h-[420px] w-[520px] rounded-full bg-gradient-to-br from-[#CCFBF1]/55 via-[#D1FAE5]/30 to-transparent blur-3xl dark:from-teal-950/35 dark:via-emerald-950/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[480px] rounded-full bg-gradient-to-tl from-[#BAE6FD]/35 via-[#E6FAF7]/40 to-transparent blur-3xl dark:from-sky-950/25 dark:via-teal-950/20"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 lg:mb-16"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#EDFAF5] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#047857] shadow-[0_0_24px_-6px_rgba(22,184,166,0.25)] dark:border-[#16B8A6]/30 dark:bg-[#16B8A6]/12 dark:text-[#6EE7B7]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />
              Member stories
            </div>
            <h2
              id="testimonials-heading"
              className="mb-3 text-balance text-[26px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:mb-4 sm:text-[42px] lg:text-[48px]"
            >
              Trusted by people who want to live well, longer.
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-[15px] leading-[1.65] text-slate-600 dark:text-slate-300/90 sm:text-[17.5px]">
              Real voices from the Longevita community.
            </p>
          </motion.div>
        </div>

        {prefersReducedMotion ? (
          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 justify-items-center gap-5 px-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
            {TESTIMONIALS.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        ) : (
          <div
            className="testimonials-marquee relative z-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
            aria-label="Member testimonials"
          >
            <div className="testimonials-marquee-track flex" style={{ '--marquee-duration': '28s' }}>
              <TestimonialTrack />
              <TestimonialTrack isClone />
            </div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
