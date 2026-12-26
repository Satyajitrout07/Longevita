import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { formatArticleDate } from '../../data/blogData';

export default function FeaturedArticle({ article, onOpen }) {
  const prefersReducedMotion = useReducedMotion();

  if (!article) return null;

  return (
    <section
      aria-labelledby="featured-article-heading"
      className="relative overflow-hidden bg-white pt-5 pb-12 transition-colors duration-300 dark:bg-[#07131D] sm:py-16 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.article
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-16"
        >
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D9488] dark:text-[#5EEAD4]">
              Featured
            </p>
            <span className="mt-4 inline-flex rounded-full border border-[#A7F3D0] bg-[#EDFAF5] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#047857] dark:border-[#16B8A6]/30 dark:bg-[#16B8A6]/12 dark:text-[#6EE7B7]">
              {article.category}
            </span>
            <h2
              id="featured-article-heading"
              className="mt-4 text-balance text-[24px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0A1C2A] dark:text-white sm:mt-5 sm:text-[36px] lg:text-[40px]"
            >
              {article.title}
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[16px] leading-[1.7] text-slate-600 dark:text-slate-300/90">
              {article.excerpt}
            </p>
            <p className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">
              {article.author} · {formatArticleDate(article.date)} · {article.readTime}
            </p>
            <button
              type="button"
              onClick={() => onOpen(article.slug)}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0D9488] transition-colors hover:text-[#0F766E] dark:text-[#5EEAD4] dark:hover:text-teal-200"
            >
              Read Article
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="group order-1 lg:order-2 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[32px] bg-slate-100 shadow-[0_28px_70px_-24px_rgba(10,28,42,0.28)] dark:bg-[#091724] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]">
              <img
                src={article.image}
                alt={article.imageAlt}
                className={`aspect-[16/11] h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none ${article.imagePosition || 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06131D]/25 via-transparent to-transparent opacity-70"
              />
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
