import React from 'react';
import BlogCard from './BlogCard';

export default function RelatedArticles({ articles, onOpen }) {
  if (!articles?.length) return null;

  return (
    <section aria-labelledby="related-articles-heading" className="mt-16 border-t border-slate-200/80 pt-14 dark:border-slate-800/70 sm:mt-20 sm:pt-16">
      <h2
        id="related-articles-heading"
        className="mb-8 text-[24px] font-extrabold tracking-tight text-[#0A1C2A] dark:text-white sm:text-[28px]"
      >
        Related articles
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {articles.map((article, index) => (
          <BlogCard key={article.slug} article={article} onOpen={onOpen} index={index} />
        ))}
      </div>
    </section>
  );
}
