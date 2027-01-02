import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { SAKHIPUR_UNIONS } from '../../data/initialData';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { ChevronRight } from 'lucide-react';

export const SakhipurSpecial: React.FC = () => {
  const { news, setActiveArticle, setActiveCategory, incrementArticleViews } = useNews();
  const [activeTabUnion, setActiveTabUnion] = useState<string>('সকল');

  const unions = ['সকল', 'পৌরসভা', ...SAKHIPUR_UNIONS];

  // Filter Sakhipur news
  const sakhipurArticles = news.filter((n) => {
    if (n.category !== 'sakhipur' && !n.union && !n.tags.includes('সখিপুর')) return false;
    if (activeTabUnion === 'সকল') return true;
    return (
      n.subcategory?.includes(activeTabUnion) ||
      n.union?.includes(activeTabUnion) ||
      n.tags.includes(activeTabUnion)
    );
  });

  const displayArticles = sakhipurArticles.length > 0 ? sakhipurArticles : news.slice(0, 4);
  const leadArticle = displayArticles[0];
  const listArticles = displayArticles.slice(1, 5);

  const handleOpen = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="sakhipur-special-section"
      className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 md:p-6"
    >
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <h2 className="text-xl md:text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-50">
            সখিপুর বিশেষ সংবাদ
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-0.5">
            পৌরসভা ও ১০টি ইউনিয়নের তৃণমূলের সর্বশেষ খবর
          </p>
        </div>

        <button
          onClick={() => {
            setActiveCategory('sakhipur');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400 hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>সব সখিপুর সংবাদ</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Union Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-3 border-b border-stone-100 dark:border-stone-800 scrollbar-none">
        {unions.map((union) => (
          <button
            key={union}
            onClick={() => setActiveTabUnion(union)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeTabUnion === union
                ? 'bg-red-700 text-white font-semibold'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
            }`}
          >
            {union}
          </button>
        ))}
      </div>

      {/* Balanced Editorial Grid (No Nested Card Boxes) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
        {/* Lead Local Story (7 Cols) */}
        {leadArticle && (
          <article
            onClick={() => handleOpen(leadArticle)}
            className="lg:col-span-7 group cursor-pointer flex flex-col"
          >
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800 mb-3.5">
              <img
                src={leadArticle.featuredImage}
                alt={leadArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1.5">
              <span className="font-semibold text-red-700 dark:text-red-400">
                {leadArticle.union || 'সখিপুর'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{getRelativeBengaliTime(leadArticle.publishedAt)}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{toBengaliNumber(leadArticle.views)} পঠিত</span>
            </div>

            <h3 className="text-lg md:text-xl font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors leading-snug mb-2">
              {leadArticle.title}
            </h3>

            <p className="text-sm text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
              {leadArticle.summary}
            </p>
          </article>
        )}

        {/* Supporting Local List (5 Cols, hairline separated) */}
        <div className="lg:col-span-5 divide-y divide-stone-200/80 dark:divide-stone-800 flex flex-col justify-between">
          {listArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => handleOpen(article)}
              className="group cursor-pointer py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400 mb-1">
                  <span className="font-semibold text-red-700 dark:text-red-400">
                    {article.union || 'সখিপুর'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{getRelativeBengaliTime(article.publishedAt)}</span>
                </div>
                <h4 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h4>
              </div>

              <div className="w-24 aspect-[4/3] shrink-0 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-800">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
