import React, { useState, useEffect } from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { news, categories, setActiveArticle, bookmarks, toggleBookmark, incrementArticleViews } = useNews();

  // Filter featured & hero news
  const heroCandidates = news.filter((n) => n.isFeatured || n.isHero || n.views > 1000);
  const mainList = heroCandidates.length > 0 ? heroCandidates : news;
  const slideCount = Math.min(mainList.length, 5);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  // Auto sliding carousel every 7s
  useEffect(() => {
    if (slideCount <= 1) return;
    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slideCount);
    }, 7000);
    return () => clearInterval(interval);
  }, [slideCount]);

  const currentHero = mainList[activeSlideIndex] || news[0];
  const sideArticles = news.filter((n) => n.id !== currentHero?.id).slice(0, 4);

  if (!currentHero) return null;

  const getCategoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.name || slug;

  const handleOpenArticle = (article: NewsArticle) => {
    incrementArticleViews(article.id);
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="hero-news-section" className="py-5 md:py-7">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Lead Editorial Story (8 Cols) */}
        <article className="lg:col-span-7 xl:col-span-8 flex flex-col">
          <div
            onClick={() => handleOpenArticle(currentHero)}
            className="relative group overflow-hidden rounded-2xl bg-stone-900 flex-1 min-h-[380px] md:min-h-[470px] flex flex-col justify-end cursor-pointer"
          >
            {/* Background High-Res Image */}
            <img
              src={currentHero.featuredImage}
              alt={currentHero.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Measured contrast scrim for crisp WCAG AA legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

            {/* Top Minimal Slide Controls */}
            {slideCount > 1 && (
              <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-black/45 backdrop-blur-md rounded-lg p-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlideIndex((prev) => (prev - 1 + slideCount) % slideCount);
                  }}
                  className="w-8 h-8 rounded-md hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  aria-label="আগের সংবাদ"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-white px-1.5 tabular-nums">
                  {toBengaliNumber(activeSlideIndex + 1)}/{toBengaliNumber(slideCount)}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlideIndex((prev) => (prev + 1) % slideCount);
                  }}
                  className="w-8 h-8 rounded-md hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  aria-label="পরের সংবাদ"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Editorial Headline Overlay */}
            <div className="relative z-10 p-6 md:p-8 text-white">
              {/* Clean unboxed kicker metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300 mb-3">
                <span>{getCategoryName(currentHero.category)}</span>
                {currentHero.union && (
                  <>
                    <span className="text-white/50" aria-hidden="true">·</span>
                    <span className="text-stone-200 font-medium">{currentHero.union}</span>
                  </>
                )}
                <span className="text-white/50" aria-hidden="true">·</span>
                <span className="text-stone-200 font-normal">প্রধান সংবাদ</span>
              </div>

              {/* Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold font-serif-bn leading-[1.28] max-w-3xl mb-3 group-hover:text-red-200 transition-colors">
                {currentHero.title}
              </h2>

              {/* Deck summary */}
              <p className="text-sm sm:text-[15px] text-stone-200 line-clamp-2 max-w-2xl mb-5 leading-relaxed">
                {currentHero.summary}
              </p>

              {/* Quiet Byline & Actions */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/20 text-xs text-stone-200">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-semibold text-white">{currentHero.author.name}</span>
                  <span className="text-white/40" aria-hidden="true">·</span>
                  <span>{getRelativeBengaliTime(currentHero.publishedAt)}</span>
                  <span className="text-white/40" aria-hidden="true">·</span>
                  <span className="tabular-nums">{toBengaliNumber(currentHero.views)} বার পঠিত</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(currentHero.id);
                  }}
                  className={`p-2 rounded-lg transition-colors shrink-0 ${
                    bookmarks.includes(currentHero.id)
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                  title="সংরক্ষণ করুন"
                  aria-label="সংরক্ষণ করুন"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Editorial Stack (4 Cols) */}
        <aside className="lg:col-span-5 xl:col-span-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col">
          <div className="flex items-center justify-between pb-3 mb-1 border-b border-stone-200 dark:border-stone-800">
            <h3 className="text-base font-bold font-serif-bn text-stone-900 dark:text-white">
              শীর্ষ সংবাদ
            </h3>
            <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {toBengaliNumber(sideArticles.length)}টি খবর
            </span>
          </div>

          <div className="divide-y divide-stone-200/80 dark:divide-stone-800 flex-1 flex flex-col justify-between">
            {sideArticles.map((article, idx) => (
              <article
                key={article.id}
                onClick={() => handleOpenArticle(article)}
                className="group flex items-start gap-3.5 py-3.5 first:pt-3 last:pb-1 cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400 mb-1">
                    <span className="font-bold text-red-700 dark:text-red-400 tabular-nums">
                      {toBengaliNumber(idx + 1)}.
                    </span>
                    <span className="font-semibold text-stone-700 dark:text-stone-300">
                      {getCategoryName(article.category)}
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
        </aside>
      </div>
    </section>
  );
};
