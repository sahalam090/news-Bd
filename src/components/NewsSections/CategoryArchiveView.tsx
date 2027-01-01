import React from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { formatNewsDate, getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { Clock, Eye, ChevronRight, Home, ArrowLeft } from 'lucide-react';

export const CategoryArchiveView: React.FC = () => {
  const { activeCategory, categories, news, setActiveCategory, setActiveArticle, incrementArticleViews } = useNews();

  if (!activeCategory || activeCategory === 'home' || activeCategory === 'all') return null;

  const currentCat = categories.find(c => c.slug === activeCategory) || {
    id: activeCategory,
    name: activeCategory === 'sakhipur' ? 'সখিপুর সংবাদ' : activeCategory,
    slug: activeCategory
  };

  const categoryArticles = news.filter(n => n.category === activeCategory);

  const handleOpen = (art: NewsArticle) => {
    incrementArticleViews(art.id);
    setActiveArticle(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="category-archive-view" className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-stone-500 mb-4">
        <button
          onClick={() => setActiveCategory('home')}
          className="hover:text-red-700 flex items-center gap-1 font-medium"
        >
          <Home className="w-3.5 h-3.5" />
          <span>হোম</span>
        </button>
        <span>/</span>
        <span className="text-red-600 font-bold">{currentCat.name}</span>
      </div>

      {/* Category Heading Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="w-3 h-8 bg-red-700 rounded-xs inline-block"></span>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
              {currentCat.name}
            </h1>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 pl-6">
            {currentCat.name} বিভাগের সর্বশেষ ও নির্ভরযোগ্য সব সংবাদ
          </p>
        </div>

        <div className="text-xs font-semibold text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-3 py-1.5 rounded-xl self-start sm:self-auto">
          মোট প্রকাশিত সংবাদ: <span className="text-red-600 font-bold">{toBengaliNumber(categoryArticles.length)}</span> টি
        </div>
      </div>

      {/* Articles Grid */}
      {categoryArticles.length === 0 ? (
        <div className="py-16 text-center text-stone-400 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800">
          <p className="text-sm font-semibold">এই বিভাগে বর্তমানে কোনো সংবাদ প্রকাশিত হয়নি।</p>
          <button
            onClick={() => setActiveCategory('home')}
            className="mt-4 px-4 py-2 bg-red-700 text-white text-xs font-bold rounded-xl"
          >
            হোমে ফিরে যান
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => handleOpen(art)}
              className="group cursor-pointer bg-white dark:bg-stone-900 rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <img
                    src={art.featuredImage}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {art.union && (
                    <span className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      {art.union}
                    </span>
                  )}
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="text-base font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug mb-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-[11px] text-stone-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{getRelativeBengaliTime(art.publishedAt)}</span>
                </span>
                <span className="flex items-center gap-1 text-red-600 dark:text-red-400 font-semibold">
                  <Eye className="w-3 h-3" />
                  <span>{toBengaliNumber(art.views)}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
