import React from 'react';
import { useNews } from '../../context/NewsContext';
import { toBengaliNumber } from '../../utils/bengaliUtils';
import { Home, MapPin, Search, Bookmark, Menu } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    activeCategory,
    activeArticle,
    activeInfoPage,
    setActiveCategory,
    setActiveArticle,
    setActiveInfoPage,
    setSelectedUnion,
    setIsSearchOpen,
    setIsBookmarksOpen,
    setIsMobileMenuOpen,
    bookmarks,
    showAdminPanel
  } = useNews();

  if (showAdminPanel) return null;

  const isHome = !activeArticle && !activeInfoPage && (activeCategory === 'home' || activeCategory === 'all');
  const isSakhipur = !activeArticle && !activeInfoPage && activeCategory === 'sakhipur';

  const goHome = () => {
    setActiveInfoPage(null);
    setActiveArticle(null);
    setSelectedUnion(null);
    setActiveCategory('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goSakhipur = () => {
    setActiveInfoPage(null);
    setActiveArticle(null);
    setSelectedUnion(null);
    setActiveCategory('sakhipur');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="মোবাইল নেভিগেশন"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 no-print"
    >
      <div className="grid grid-cols-5 h-16 px-1">
        <button
          onClick={goHome}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors min-h-[44px] ${
            isHome
              ? 'text-red-700 dark:text-red-400 font-semibold'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>হোম</span>
        </button>

        <button
          onClick={goSakhipur}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors min-h-[44px] ${
            isSakhipur
              ? 'text-red-700 dark:text-red-400 font-semibold'
              : 'text-stone-600 dark:text-stone-400'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span>সখিপুর</span>
        </button>

        <button
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-stone-600 dark:text-stone-400 active:text-red-700 transition-colors min-h-[44px]"
        >
          <Search className="w-5 h-5" />
          <span>খুঁজুন</span>
        </button>

        <button
          onClick={() => setIsBookmarksOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-stone-600 dark:text-stone-400 active:text-red-700 transition-colors min-h-[44px]"
        >
          <div className="relative">
            <Bookmark className="w-5 h-5" />
            {bookmarks.length > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-red-700 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {toBengaliNumber(bookmarks.length)}
              </span>
            )}
          </div>
          <span>সংরক্ষিত</span>
        </button>

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-stone-600 dark:text-stone-400 active:text-red-700 transition-colors min-h-[44px]"
        >
          <Menu className="w-5 h-5" />
          <span>মেনু</span>
        </button>
      </div>
    </nav>
  );
};
