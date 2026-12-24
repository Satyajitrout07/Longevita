import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { formatArticleDate, getRelatedArticles } from '../../data/blogData';
import RelatedArticles from './RelatedArticles';

export default function BlogDetails({ article, onBack, onOpen }) {
  const prefersReducedMotion = useReducedMotion();
  const related = article ? getRelatedArticles(article.slug) : [];

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#0A1C2A] dark:text-white">Article not found</h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">That story may have moved. Return to Insights to keep reading.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0F766E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <article className="pb-8 sm:pb-12">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={article.image}
              alt=""
              className={`h-full w-full object-cover ${article.imagePosition || 'object-center'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06131D]/75 via-[#06131D]/60 to-[#07131D]" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-4xl px-6 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20"
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-100/90 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </button>
            <span className="mt-6 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
              {article.category}
            </span>
            <h1 className="mt-4 text-balance text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[46px]">
              {article.title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[16px] leading-relaxed text-slate-200/90">
              {article.excerpt}
            </p>
            <p className="mt-5 text-sm text-slate-200/85">
              {article.author} · {formatArticleDate(article.date)} · {article.readTime}
            </p>
          </motion.div>
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 sm:pt-12">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_18px_40px_-20px_rgba(15,35,60,0.14)] dark:border-slate-800 dark:bg-[#0B1F2F] sm:p-8 lg:p-10">
            {article.content.map((block, index) =>
              block.type === 'h' ? (
                <h2
                  key={`${article.slug}-h-${index}`}
                  className="mb-3 mt-8 text-xl font-extrabold tracking-tight text-[#0A1C2A] first:mt-0 dark:text-white"
                >
                  {block.text}
                </h2>
              ) : (
                <p
                  key={`${article.slug}-p-${index}`}
                  className="mb-4 text-[16.5px] leading-[1.8] text-slate-600 last:mb-0 dark:text-slate-300"
                >
                  {block.text}
                </p>
              )
            )}
          </div>

          <RelatedArticles articles={related} onOpen={onOpen} />
        </div>
      </article>
    </MotionConfig>
  );
}
