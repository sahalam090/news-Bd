import React, { useState, useEffect } from 'react';
import { useNews } from '../../context/NewsContext';
import { getFormattedBengaliDate, toBengaliNumber } from '../../utils/bengaliUtils';
import { 
  CloudSun, 
  Facebook, 
  Youtube, 
  Send, 
  Instagram, 
  Bookmark, 
  ShieldCheck, 
  MapPin, 
  PhoneCall 
} from 'lucide-react';

export const TopHeader: React.FC = () => {
  const { settings, bookmarks, setIsBookmarksOpen, setShowAdminPanel, isAdminLoggedIn } = useNews();
  const [currentDateStr, setCurrentDateStr] = useState<string>('');

  useEffect(() => {
    setCurrentDateStr(getFormattedBengaliDate(new Date()));
    const timer = setInterval(() => {
      setCurrentDateStr(getFormattedBengaliDate(new Date()));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="top-header-bar" className="bg-stone-900 text-stone-300 text-xs border-b border-stone-800 py-1.5 px-3 md:px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: Date & Weather */}
        <div className="flex items-center flex-wrap gap-3 md:gap-4 text-[11px] md:text-xs text-stone-300">
          <span className="whitespace-nowrap">{currentDateStr}</span>
          <span className="hidden sm:inline text-stone-600" aria-hidden="true">·</span>
          <div className="hidden sm:flex items-center gap-1.5 text-stone-200 whitespace-nowrap">
            <CloudSun className="w-3.5 h-3.5 text-amber-400" />
            <span className="tabular-nums">সখিপুর {toBengaliNumber(29)}° সে.</span>
          </div>
          <span className="hidden lg:inline text-stone-600" aria-hidden="true">·</span>
          <div className="hidden lg:flex items-center gap-1 text-stone-400 whitespace-nowrap">
            <MapPin className="w-3 h-3 text-red-400" />
            <span>সখিপুর, টাঙ্গাইল</span>
          </div>
        </div>

        {/* Right: Social icons, Bookmarks & Admin quick access */}
        <div className="flex items-center gap-3 md:gap-4 ml-auto">
          <div className="flex items-center gap-2">
            <a 
              href={settings.facebookUrl} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Facebook"
              className="w-6 h-6 rounded-full bg-stone-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <Facebook className="w-3 h-3" />
            </a>
            <a 
              href={settings.youtubeUrl} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="YouTube"
              className="w-6 h-6 rounded-full bg-stone-800 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <Youtube className="w-3 h-3" />
            </a>
            <a 
              href={settings.telegramUrl} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Telegram"
              className="w-6 h-6 rounded-full bg-stone-800 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <Send className="w-3 h-3" />
            </a>
            <a 
              href={settings.instagramUrl} 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Instagram"
              className="w-6 h-6 rounded-full bg-stone-800 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <Instagram className="w-3 h-3" />
            </a>
          </div>

          <div className="h-3 w-px bg-stone-700 hidden sm:block"></div>

          {/* Bookmarks Drawer Button */}
          <button
            onClick={() => setIsBookmarksOpen(true)}
            className="flex items-center gap-1.5 text-stone-200 hover:text-amber-300 transition-colors whitespace-nowrap"
            title="সংরক্ষিত সংবাদ দেখুন"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">সংরক্ষিত</span>
            <span className="text-amber-300 font-semibold tabular-nums">
              ({toBengaliNumber(bookmarks.length)})
            </span>
          </button>

          {/* Admin panel launcher */}
          <button
            id="admin-login-launcher-btn"
            onClick={() => setShowAdminPanel(true)}
            className="flex items-center gap-1.5 bg-red-900/40 hover:bg-red-800 text-red-300 hover:text-white px-2 py-0.5 rounded border border-red-800/60 transition-all font-medium"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
            <span>{isAdminLoggedIn ? 'এডমিন প্যানেল' : 'লগইন'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
