import React from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime } from '../../utils/bengaliUtils';
import { ChevronRight } from 'lucide-react';

interface CategoryBlockProps {
  categorySlug: string;
  categoryName: string;
  badgeColor?: string;
}

export const CategoryBlock: React.FC<CategoryBlockProps> = ({
  categorySlug,
  categoryName
}) => {
  const { news, setActiveArticle, setActiveCategory, incrementArticleViews } = useNews();

  const articles = news.filter((n) => n.category === categorySlug);
  if (articles.length === 0) return null;

  const lead = articles[0];
  const secondary = articles.slice(1, 4);

  const handleOpen = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 flex flex-col">
      {/* Clean Editorial Section Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200 dark:border-stone-800">
        <h3 className="text-lg font-bold font-serif-bn text-stone-900 dark:text-stone-50">
          {categoryName}
        </h3>

        <button
          onClick={() => {
            setActiveCategory(categorySlug);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-xs font-semibold text-red-700 dark:text-red-400 hover:underline inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
        >
          <span>আরও দেখুন</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-4 flex-1 flex flex-col">
        {/* Lead Story */}
        {lead && (
          <article onClick={() => handleOpen(lead)} className="group cursor-pointer">
            <div className="aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-stone-100 dark:bg-stone-800">
              <img
                src={lead.featuredImage}
                alt={lead.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            <div className="text-[11px] text-stone-500 dark:text-stone-400 mb-1">
              {getRelativeBengaliTime(lead.publishedAt)}
            </div>

            <h4 className="text-base font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
              {lead.title}
            </h4>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 line-clamp-2 mt-1.5 leading-relaxed">
              {lead.summary}
            </p>
          </article>
        )}

        {/* Secondary Stories (Hairline List) */}
        {secondary.length > 0 && (
          <div className="divide-y divide-stone-100 dark:divide-stone-800 pt-2 border-t border-stone-200/70 dark:border-stone-800 mt-auto">
            {secondary.map((article) => (
              <article
                key={article.id}
                onClick={() => handleOpen(article)}
                className="group cursor-pointer py-2.5 last:pb-0"
              >
                <h5 className="text-sm font-semibold font-serif-bn text-stone-800 dark:text-stone-200 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h5>
                <span className="text-[11px] text-stone-400 mt-1 block">
                  {getRelativeBengaliTime(article.publishedAt)}
                </span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
