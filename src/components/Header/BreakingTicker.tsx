import React from 'react';
import { useNews } from '../../context/NewsContext';
import { Zap, ChevronRight } from 'lucide-react';

export const BreakingTicker: React.FC = () => {
  const { breakingNews, settings, setActiveArticle, news } = useNews();

  if (!settings.breakingNewsEnabled) return null;

  const activeItems = breakingNews.filter((item) => item.isActive);
  if (activeItems.length === 0) return null;

  const handleTickerItemClick = (item: typeof activeItems[0]) => {
    if (item.articleId) {
      const found = news.find(n => n.id === item.articleId || n.slug === item.articleId);
      if (found) {
        setActiveArticle(found);
        return;
      }
    }
    // Fallback: match by title similarity
    const matched = news.find(n => n.title.includes(item.title.substring(0, 15)));
    if (matched) {
      setActiveArticle(matched);
    }
  };

  return (
    <div id="breaking-news-ticker-container" className="bg-red-700 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4 h-9">
        <div className="shrink-0 flex items-center gap-1.5 pr-4 border-r border-white/25 text-xs font-bold tracking-wide whitespace-nowrap">
          <Zap className="w-3.5 h-3.5 text-amber-300" />
          <span>তাজা খবর</span>
        </div>

        {/* Marquee News Feed */}
        <div className="relative overflow-hidden w-full whitespace-nowrap group">
          <div className="inline-block animate-ticker group-hover:[animation-play-state:paused]">
            <div className="inline-flex items-center gap-8 text-xs md:text-sm font-medium">
              {activeItems.concat(activeItems).map((item, index) => (
                <button
                  key={`${item.id}-${index}`}
                  onClick={() => handleTickerItemClick(item)}
                  className="inline-flex items-center gap-2.5 cursor-pointer hover:text-amber-200 transition-colors"
                >
                  <span>{item.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
