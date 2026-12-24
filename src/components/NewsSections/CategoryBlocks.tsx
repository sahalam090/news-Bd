import React from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { ChevronRight, Clock, Eye, Sparkles } from 'lucide-react';

interface CategoryBlockProps {
  categorySlug: string;
  categoryName: string;
  badgeColor?: string;
}

export const CategoryBlock: React.FC<CategoryBlockProps> = ({ 
  categorySlug, 
  categoryName,
  badgeColor = 'bg-red-700'
}) => {
  const { news, setActiveArticle, setActiveCategory, incrementArticleViews } = useNews();

  const articles = news.filter(n => n.category === categorySlug);
  if (articles.length === 0) return null;

  const lead = articles[0];
  const secondary = articles.slice(1, 4);

  const handleOpen = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white dark:bg-stone-900 rounded-2xl p-4 md:p-5 border border-stone-200 dark:border-stone-800 shadow-sm">
      {/* Category Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-red-700/80">
        <h3 className="text-lg md:text-xl font-bold font-serif-bn text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <span className={`w-2.5 h-6 ${badgeColor} rounded-xs inline-block`}></span>
          <span>{categoryName}</span>
        </h3>

        <button
          onClick={() => setActiveCategory(categorySlug)}
          className="text-xs font-semibold text-red-700 dark:text-red-400 hover:text-red-800 flex items-center gap-0.5"
        >
          <span>আরও দেখুন</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid */}
      <div className="space-y-4">
        {/* Lead article with image */}
        {lead && (
          <div 
            onClick={() => handleOpen(lead)}
            className="group cursor-pointer"
          >
            <div className="relative h-44 sm:h-48 rounded-xl overflow-hidden mb-3 bg-stone-100 dark:bg-stone-800">
              <img
                src={lead.featuredImage}
                alt={lead.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-xs">
                {getRelativeBengaliTime(lead.publishedAt)}
              </span>
            </div>

            <h4 className="text-sm sm:text-base font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
              {lead.title}
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 mt-1 leading-relaxed">
              {lead.summary}
            </p>
          </div>
        )}

        {/* Secondary articles without big image */}
        <div className="space-y-2.5 pt-2 border-t border-stone-100 dark:border-stone-800">
          {secondary.map((article) => (
            <div
              key={article.id}
              onClick={() => handleOpen(article)}
              className="group cursor-pointer flex items-start gap-2.5 py-1.5 hover:bg-stone-50 dark:hover:bg-stone-800/40 rounded-lg transition-colors px-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0"></span>
              <div className="flex-1 min-w-0">
                <h5 className="text-xs sm:text-sm font-semibold font-serif-bn text-stone-800 dark:text-stone-200 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h5>
                <span className="text-[10px] text-stone-400 mt-0.5 block">
                  {getRelativeBengaliTime(article.publishedAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
