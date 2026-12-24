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
    <div id="breaking-news-ticker-container" className="bg-red-700 text-white overflow-hidden py-1 px-3 md:px-6 shadow-inner flex items-center gap-3">
      {/* Flashing Badge */}
      <div className="shrink-0 flex items-center gap-1.5 bg-red-950/80 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider text-amber-300 shadow">
        <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-bounce" />
        <span>তাজা খবর</span>
      </div>

      {/* Marquee News Feed */}
      <div className="relative overflow-hidden w-full whitespace-nowrap group">
        <div className="inline-block animate-ticker group-hover:[animation-play-state:paused]">
          <div className="inline-flex items-center gap-8 text-xs md:text-sm font-medium">
            {activeItems.concat(activeItems).map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                onClick={() => handleTickerItemClick(item)}
                className="inline-flex items-center gap-2 cursor-pointer hover:text-amber-200 transition-colors"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>{item.title}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
