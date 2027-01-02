import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';

export const LatestAndPopular: React.FC = () => {
  const { news, categories, setActiveArticle, incrementArticleViews } = useNews();
  const [activeTab, setActiveTab] = useState<'latest' | 'popular'>('latest');

  const latestNews = [...news]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6);
  const popularNews = [...news].sort((a, b) => b.views - a.views).slice(0, 6);

  const displayList = activeTab === 'latest' ? latestNews : popularNews;

  const getCategoryLabel = (slug: string) =>
    categories.find((c) => c.slug === slug)?.name || slug;

  const handleOpen = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="latest-popular-widget"
      className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden"
    >
      {/* Sleek Underline Tab Switcher */}
      <div className="grid grid-cols-2 border-b border-stone-200 dark:border-stone-800">
        <button
          onClick={() => setActiveTab('latest')}
          className={`py-3.5 text-center text-sm font-bold font-serif-bn transition-colors border-b-2 whitespace-nowrap ${
            activeTab === 'latest'
              ? 'border-red-700 text-red-700 dark:text-red-400 dark:border-red-500'
              : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
          }`}
        >
          সর্বশেষ সংবাদ
        </button>

        <button
          onClick={() => setActiveTab('popular')}
          className={`py-3.5 text-center text-sm font-bold font-serif-bn transition-colors border-b-2 whitespace-nowrap ${
            activeTab === 'popular'
              ? 'border-red-700 text-red-700 dark:text-red-400 dark:border-red-500'
              : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
          }`}
        >
          সর্বাধিক পঠিত
        </button>
      </div>

      {/* Hairline-separated Ranked List */}
      <div className="divide-y divide-stone-100 dark:divide-stone-800 px-4 py-1">
        {displayList.map((article, idx) => (
          <article
            key={article.id}
            onClick={() => handleOpen(article)}
            className="group cursor-pointer py-3.5 flex items-start gap-3.5"
          >
            <span
              className={`text-lg font-bold font-serif-bn leading-none w-6 shrink-0 pt-0.5 tabular-nums ${
                idx < 3
                  ? 'text-red-700 dark:text-red-400'
                  : 'text-stone-400 dark:text-stone-500'
              }`}
            >
              {toBengaliNumber(idx + 1)}
            </span>

            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                {article.title}
              </h4>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                <span className="font-medium text-stone-700 dark:text-stone-300">
                  {getCategoryLabel(article.category)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{getRelativeBengaliTime(article.publishedAt)}</span>
                {activeTab === 'popular' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{toBengaliNumber(article.views)} পঠিত</span>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
