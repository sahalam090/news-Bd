import React from 'react';
import { useNews } from '../../context/NewsContext';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { Bookmark, Trash2, X, ArrowRight } from 'lucide-react';

export const BookmarksModal: React.FC = () => {
  const {
    isBookmarksOpen,
    setIsBookmarksOpen,
    bookmarks,
    toggleBookmark,
    news,
    categories,
    setActiveArticle,
    incrementArticleViews
  } = useNews();

  if (!isBookmarksOpen) return null;

  const savedArticles = news.filter((article) => bookmarks.includes(article.id));

  const getCategoryLabel = (slug: string) =>
    categories.find((c) => c.slug === slug)?.name || slug;

  const handleOpenArticle = (article: typeof savedArticles[number]) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    setIsBookmarksOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
      onClick={() => setIsBookmarksOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="সংরক্ষিত সংবাদ"
    >
      <div
        className="w-full max-w-md bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 h-full flex flex-col border-l border-stone-200 dark:border-stone-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-red-700 dark:text-red-400 fill-current" />
            <div>
              <h2 className="text-lg font-bold font-serif-bn leading-tight">
                সংরক্ষিত সংবাদ
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                মোট {toBengaliNumber(savedArticles.length)}টি খবর সংরক্ষিত
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsBookmarksOpen(false)}
            className="w-10 h-10 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-300 transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {savedArticles.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-6">
              <div className="w-14 h-14 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mb-4">
                <Bookmark className="w-6 h-6 text-stone-400" />
              </div>
              <h3 className="text-base font-bold font-serif-bn text-stone-800 dark:text-stone-200 mb-1.5">
                এখনো কোনো খবর সংরক্ষিত নেই
              </h3>
              <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed max-w-xs">
                পছন্দের যেকোনো সংবাদের বুকমার্ক আইকনে ক্লিক করলে পরে সহজে পড়ার জন্য এখানে জমা থাকবে।
              </p>
            </div>
          ) : (
            <div className="divide-y divide-stone-200 dark:divide-stone-800">
              {savedArticles.map((article) => (
                <article
                  key={article.id}
                  className="py-4 first:pt-0 group flex gap-3.5 items-start"
                >
                  <button
                    onClick={() => handleOpenArticle(article)}
                    className="w-24 h-18 shrink-0 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-800 text-left"
                  >
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400 mb-1">
                      <span className="font-semibold text-red-700 dark:text-red-400">
                        {getCategoryLabel(article.category)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getRelativeBengaliTime(article.publishedAt)}</span>
                    </div>

                    <button
                      onClick={() => handleOpenArticle(article)}
                      className="text-left block w-full"
                    >
                      <h3 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                        {article.title}
                      </h3>
                    </button>

                    <div className="mt-2 flex items-center justify-between">
                      <button
                        onClick={() => handleOpenArticle(article)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                      >
                        <span>পড়ুন</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      <button
                        onClick={() => toggleBookmark(article.id)}
                        className="inline-flex items-center gap-1 text-xs text-stone-400 hover:text-red-600 dark:hover:text-red-400 transition-colors py-1 px-1.5 rounded"
                        aria-label="সংরক্ষণ থেকে সরান"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>সরান</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
