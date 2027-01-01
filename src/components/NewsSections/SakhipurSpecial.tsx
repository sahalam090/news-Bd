import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { SAKHIPUR_UNIONS } from '../../data/initialData';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { MapPin, Eye, Clock, ChevronRight, Bookmark } from 'lucide-react';

export const SakhipurSpecial: React.FC = () => {
  const { news, setActiveArticle, selectedUnion, setSelectedUnion, bookmarks, toggleBookmark, incrementArticleViews } = useNews();
  const [activeTabUnion, setActiveTabUnion] = useState<string>('সকল');

  const unions = ['সকল', 'পৌরসভা', ...SAKHIPUR_UNIONS];

  // Filter Sakhipur news
  const sakhipurArticles = news.filter(n => {
    if (n.category !== 'sakhipur' && !n.union && !n.tags.includes('সখিপুর')) return false;
    if (activeTabUnion === 'সকল') return true;
    return n.subcategory?.includes(activeTabUnion) || n.union?.includes(activeTabUnion) || n.tags.includes(activeTabUnion);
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
    <section id="sakhipur-special-section" className="my-8 p-5 md:p-6 rounded-2xl bg-gradient-to-br from-red-50 to-stone-100 dark:from-stone-900/90 dark:to-stone-900/40 border-2 border-red-200/80 dark:border-red-900/50 shadow-sm">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-red-200 dark:border-stone-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-red-700 text-white shadow-sm">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
              সখিপুর উপজেলা বিশেষ সংবাদ
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              পৌরসভা ও সকল ইউনিয়নের তৃণমূলের তাজা খবরাখবর
            </p>
          </div>
        </div>

        {/* Union Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {unions.map((union) => (
            <button
              key={union}
              onClick={() => setActiveTabUnion(union)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeTabUnion === union
                  ? 'bg-red-700 text-white shadow-xs font-semibold'
                  : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-red-100 dark:hover:bg-stone-700'
              }`}
            >
              {union}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
        {/* Lead Local Story (7 Cols) */}
        {leadArticle && (
          <div 
            onClick={() => handleOpen(leadArticle)}
            className="lg:col-span-7 group cursor-pointer bg-white dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 hover:shadow-lg transition-all"
          >
            <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-100 dark:bg-stone-800">
              <img
                src={leadArticle.featuredImage}
                alt={leadArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent"></div>
              {leadArticle.union && (
                <span className="absolute top-3 left-3 bg-red-700 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow">
                  {leadArticle.union}
                </span>
              )}
            </div>

            <div className="p-5">
              <h3 className="text-lg md:text-xl font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 transition-colors leading-snug mb-2">
                {leadArticle.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 line-clamp-2 mb-4 leading-relaxed">
                {leadArticle.summary}
              </p>

              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-3 border-t border-stone-100 dark:border-stone-800">
                <span className="font-medium text-red-600 dark:text-red-400">{leadArticle.author.name}</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {getRelativeBengaliTime(leadArticle.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {toBengaliNumber(leadArticle.views)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4 Supporting Local Stories (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          {listArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => handleOpen(article)}
              className="group cursor-pointer p-3 bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-red-500/40 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5"
            >
              <div className="w-24 h-20 shrink-0 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-800">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div className="flex-1 min-w-0">
                {article.union && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    {article.union}
                  </span>
                )}
                <h4 className="text-xs sm:text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h4>
                <div className="flex items-center gap-2 mt-1.5 text-[10px] text-stone-400">
                  <span>{getRelativeBengaliTime(article.publishedAt)}</span>
                  <span>•</span>
                  <span>{toBengaliNumber(article.views)} পঠিত</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
