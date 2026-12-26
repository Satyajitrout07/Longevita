import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { formatArticleDate } from '../../data/blogData';

export default function BlogCard({ article, onOpen, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-[0_18px_40px_-20px_rgba(15,35,60,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_48px_-18px_rgba(13,148,136,0.26)] motion-reduce:transform-none dark:border-slate-800 dark:bg-[#0B1F2F] dark:hover:border-teal-800/70"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-[#091724]">
        <img
          src={article.image}
          alt={article.imageAlt}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none ${article.imagePosition || 'object-center'}`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0D9488] shadow-sm dark:bg-[#0B1F2F]/90 dark:text-[#5EEAD4]">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
          {formatArticleDate(article.date)} · {article.readTime}
        </p>
        <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-[#0A1C2A] dark:text-white sm:text-xl">
          {article.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{article.author}</p>
          <button
            type="button"
            onClick={() => onOpen(article.slug)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] transition-colors hover:text-[#0F766E] dark:text-[#5EEAD4] dark:hover:text-teal-200"
          >
            Read More
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
