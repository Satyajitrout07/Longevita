import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function EditorialSection({ section, index = 0, onOpen }) {
  const prefersReducedMotion = useReducedMotion();
  const { article, category, heading, description, imagePosition } = section;
  const imageOnRight = imagePosition === 'right';
  const muted = index % 2 === 1;

  if (!article) return null;

  return (
    <section
      aria-labelledby={`editorial-${section.id}`}
      className={`relative overflow-hidden py-12 transition-colors duration-300 sm:py-16 lg:py-16 ${
        muted
          ? 'bg-[#F7FBFA] dark:bg-[#06131D]'
          : 'bg-white dark:bg-[#07131D]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-16"
        >
          <div className={`group ${imageOnRight ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'}`}>
            <div className="overflow-hidden rounded-[32px] bg-slate-100 shadow-[0_24px_60px_-22px_rgba(10,28,42,0.22)] dark:bg-[#091724] dark:shadow-[0_24px_60px_-22px_rgba(0,0,0,0.55)]">
              <img
                src={article.image}
                alt={article.imageAlt}
                className={`aspect-[16/11] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none ${article.imagePosition || 'object-center'}`}
              />
            </div>
          </div>

          <div className={`${imageOnRight ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6'}`}>
            <span className="inline-flex rounded-full border border-[#A7F3D0] bg-[#EDFAF5] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#047857] dark:border-[#16B8A6]/30 dark:bg-[#16B8A6]/12 dark:text-[#6EE7B7]">
              {category}
            </span>
            <h2
              id={`editorial-${section.id}`}
              className="mt-4 max-w-xl text-balance text-[24px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:mt-5 sm:text-[34px] lg:text-[38px]"
            >
              {heading}
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[16px] leading-[1.7] text-slate-600 dark:text-slate-300/90 sm:text-[17px]">
              {description}
            </p>
            <button
              type="button"
              onClick={() => onOpen(article.slug)}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0D9488] transition-colors hover:text-[#0F766E] dark:text-[#5EEAD4] dark:hover:text-teal-200"
            >
              Read More
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
