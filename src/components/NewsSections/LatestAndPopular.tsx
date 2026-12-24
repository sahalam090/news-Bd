import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { Flame, Clock, TrendingUp, Eye } from 'lucide-react';

export const LatestAndPopular: React.FC = () => {
  const { news, setActiveArticle, incrementArticleViews } = useNews();
  const [activeTab, setActiveTab] = useState<'latest' | 'popular'>('latest');

  const latestNews = [...news].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, 6);
  const popularNews = [...news].sort((a, b) => b.views - a.views).slice(0, 6);

  const displayList = activeTab === 'latest' ? latestNews : popularNews;

  const handleOpen = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="latest-popular-widget" className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden">
      {/* Switcher Tabs */}
      <div className="flex border-b border-stone-200 dark:border-stone-800">
        <button
          onClick={() => setActiveTab('latest')}
          className={`flex-1 py-3 text-center text-sm font-bold font-serif-bn transition-colors flex items-center justify-center gap-1.5 ${
            activeTab === 'latest'
              ? 'bg-red-700 text-white'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>সর্বশেষ সংবাদ</span>
        </button>

        <button
          onClick={() => setActiveTab('popular')}
          className={`flex-1 py-3 text-center text-sm font-bold font-serif-bn transition-colors flex items-center justify-center gap-1.5 ${
            activeTab === 'popular'
              ? 'bg-red-700 text-white'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>সর্বাধিক পঠিত</span>
        </button>
      </div>

      {/* List items */}
      <div className="divide-y divide-stone-100 dark:divide-stone-800 p-2">
        {displayList.map((article, idx) => (
          <div
            key={article.id}
            onClick={() => handleOpen(article)}
            className="group cursor-pointer p-3 hover:bg-stone-50 dark:hover:bg-stone-800/60 rounded-xl transition-colors flex items-start gap-3"
          >
            {/* Rank / Time Marker */}
            <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
              idx === 0 
                ? 'bg-red-700 text-white shadow-xs' 
                : idx === 1 
                ? 'bg-amber-600 text-white' 
                : idx === 2 
                ? 'bg-stone-800 text-white' 
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
            }`}>
              {toBengaliNumber(idx + 1)}
            </span>

            <div className="flex-1 min-w-0">
              <h4 className="text-xs sm:text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                {article.title}
              </h4>
              <div className="flex items-center gap-2 mt-1.5 text-[10px] text-stone-400">
                <span className="text-red-600 dark:text-red-400 font-semibold">
                  {article.category === 'sakhipur' ? 'সখিপুর' : article.category}
                </span>
                <span>•</span>
                <span>{getRelativeBengaliTime(article.publishedAt)}</span>
                {activeTab === 'popular' && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-medium">
                      <Eye className="w-2.5 h-2.5" />
                      {toBengaliNumber(article.views)}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
