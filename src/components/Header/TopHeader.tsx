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
  const { settings, bookmarks, setShowAdminPanel, isAdminLoggedIn } = useNews();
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
        {/* Left: Date, Time & Weather */}
        <div className="flex items-center flex-wrap gap-3 md:gap-5 text-[11px] md:text-xs">
          <div className="flex items-center gap-1 text-stone-200">
            <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-ping mr-1"></span>
            <span>{currentDateStr}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-amber-400 bg-stone-800/80 px-2 py-0.5 rounded">
            <CloudSun className="w-3.5 h-3.5" />
            <span>সখিপুর: {toBengaliNumber(29)}° সে. (আংশিক মেঘলা)</span>
          </div>

          <div className="hidden lg:flex items-center gap-1 text-stone-400">
            <MapPin className="w-3 h-3 text-red-500" />
            <span>সখিপুর, টাঙ্গাইল, বাংলাদেশ</span>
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

          {/* Bookmarks Counter */}
          <div className="flex items-center gap-1 text-stone-300 hover:text-amber-400 transition-colors cursor-pointer">
            <Bookmark className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">সংরক্ষিত:</span>
            <span className="bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-semibold text-[11px]">
              {toBengaliNumber(bookmarks.length)}
            </span>
          </div>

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
