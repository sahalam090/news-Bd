import React, { useState, useEffect } from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { Eye, Clock, Bookmark, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { news, setActiveArticle, bookmarks, toggleBookmark, incrementArticleViews } = useNews();
  
  // Filter featured & hero news
  const heroCandidates = news.filter(n => n.isFeatured || n.isHero || n.views > 1000);
  const mainList = heroCandidates.length > 0 ? heroCandidates : news;

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  // Auto sliding carousel every 6s
  useEffect(() => {
    if (mainList.length <= 1) return;
    const interval = setInterval(() => {
      setActiveSlideIndex(prev => (prev + 1) % Math.min(mainList.length, 5));
    }, 6000);
    return () => clearInterval(interval);
  }, [mainList.length]);

  const currentHero = mainList[activeSlideIndex] || news[0];
  const sideArticles = news.filter(n => n.id !== currentHero?.id).slice(0, 4);

  if (!currentHero) return null;

  const handleOpenArticle = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="hero-news-section" className="py-4 md:py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main Big Hero Banner Slider (7 Cols) */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
          <div className="relative group overflow-hidden rounded-2xl bg-stone-900 shadow-md border border-stone-200 dark:border-stone-800 flex-1 min-h-[360px] md:min-h-[460px] flex flex-col justify-end">
            {/* Background High-res image */}
            <img
              src={currentHero.featuredImage}
              alt={currentHero.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-700 brightness-[0.88] dark:brightness-[0.75]"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent"></div>

            {/* Top Badges & Controls */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="bg-red-700 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md flex items-center gap-1.5 backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>প্রধান সংবাদ</span>
              </span>

              {/* Slider Prev / Next Controls */}
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md rounded-full p-1 border border-white/10">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlideIndex(prev => (prev - 1 + Math.min(mainList.length, 5)) % Math.min(mainList.length, 5));
                  }}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-bold text-white px-1">
                  {toBengaliNumber(activeSlideIndex + 1)}/{toBengaliNumber(Math.min(mainList.length, 5))}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlideIndex(prev => (prev + 1) % Math.min(mainList.length, 5));
                  }}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Bottom Card */}
            <div 
              onClick={() => handleOpenArticle(currentHero)}
              className="relative z-10 p-5 md:p-7 cursor-pointer text-white"
            >
              {/* Category pill & Union */}
              <div className="flex items-center gap-2 mb-2.5">
                <span className="bg-red-600/90 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded">
                  {currentHero.category === 'sakhipur' ? 'সখিপুর সংবাদ' : currentHero.category}
                </span>
                {currentHero.union && (
                  <span className="bg-amber-600/90 text-white text-[11px] font-medium px-2 py-0.5 rounded">
                    {currentHero.union}
                  </span>
                )}
              </div>

              {/* Main Headline */}
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif-bn leading-snug md:leading-snug mb-3 group-hover:text-red-300 transition-colors drop-shadow-sm">
                {currentHero.title}
              </h2>

              {/* Lead Summary */}
              <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 md:line-clamp-3 mb-4 font-normal leading-relaxed opacity-95">
                {currentHero.summary}
              </p>

              {/* Meta information */}
              <div className="flex items-center justify-between text-xs text-stone-300 pt-3 border-t border-white/15">
                <div className="flex items-center gap-4">
                  <span className="font-medium text-amber-300">{currentHero.author.name}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    <span>{getRelativeBengaliTime(currentHero.publishedAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-stone-400" />
                    <span>{toBengaliNumber(currentHero.views)} বার পঠিত</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(currentHero.id);
                  }}
                  className={`p-1.5 rounded-full backdrop-blur-md transition-colors ${
                    bookmarks.includes(currentHero.id) 
                      ? 'bg-amber-500 text-stone-900' 
                      : 'bg-white/10 hover:bg-white/30 text-white'
                  }`}
                  title="সংরক্ষণ করুন"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Sub-Featured Stories (5 Cols) */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between gap-3.5">
          {sideArticles.map((article, idx) => (
            <div
              key={article.id}
              onClick={() => handleOpenArticle(article)}
              className="group flex items-center gap-3.5 p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-red-500/40 dark:hover:border-red-500/40 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative w-24 h-20 sm:w-28 sm:h-22 shrink-0 rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-800">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-1 left-1 bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.2 rounded">
                  {toBengaliNumber(idx + 1)}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-red-600 dark:text-red-400">
                    {article.category === 'sakhipur' ? 'সখিপুর' : article.category}
                  </span>
                  <span className="text-[10px] text-stone-400 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {getRelativeBengaliTime(article.publishedAt)}
                  </span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
