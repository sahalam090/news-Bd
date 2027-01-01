import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { DEFAULT_LOGO_URL, SAKHIPUR_UNION_LABELS } from '../../data/initialData';
import { PWAInstallButton } from '../PWA/PWAInstallButton';
import { InfoPageId } from '../../types';
import { 
  Search, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  Flame, 
  ChevronDown, 
  Bell, 
  BellRing,
  Sparkles,
  BookOpen,
  Info,
  Shield,
  Lock,
  ScrollText
} from 'lucide-react';

const DRAWER_INFO_LINKS: Array<{
  id: InfoPageId;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'about-us', label: 'আমাদের সম্পর্কে', href: '/about-us', icon: Info },
  { id: 'privacy-policy', label: 'প্রাইভেসি পলিসি', href: '/privacy-policy', icon: Shield },
  { id: 'confidentiality-policy', label: 'গোপনীয় নীতি', href: '/confidentiality-policy', icon: Lock },
  { id: 'terms-and-conditions', label: 'টার্মস & কন্ডিশনস', href: '/terms-and-conditions', icon: ScrollText }
];

export const MainHeader: React.FC = () => {
  const { 
    categories, 
    activeCategory, 
    setActiveCategory, 
    selectedUnion, 
    setSelectedUnion, 
    isDarkMode, 
    toggleDarkMode, 
    setIsSearchOpen,
    setActiveArticle,
    setActiveInfoPage,
    notificationsEnabled,
    enableNotifications,
    settings
  } = useNews();

  const logoSrc = settings.logoUrl || DEFAULT_LOGO_URL;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unionDropdownOpen, setUnionDropdownOpen] = useState(false);

  const sakhipurUnions = [
    'সকল ইউনিয়ন',
    ...SAKHIPUR_UNION_LABELS
  ];

  const handleCategorySelect = (slug: string) => {
    setActiveCategory(slug);
    setActiveArticle(null);
    setMobileMenuOpen(false);
    if (slug !== 'sakhipur') {
      setSelectedUnion(null);
    }
  };

  const handleUnionSelect = (union: string) => {
    if (union === 'সকল ইউনিয়ন') {
      setSelectedUnion(null);
    } else {
      setSelectedUnion(union);
    }
    setActiveCategory('sakhipur');
    setActiveArticle(null);
    setUnionDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 shadow-sm transition-colors">
      {/* Brand Hero Crest Row */}
      <div className="max-w-7xl mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-4">
        {/* Mobile Hamburger Toggle */}
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Center/Left: Brand Logo */}
        <div 
          onClick={() => { setActiveInfoPage(null); setActiveCategory('home'); setActiveArticle(null); setSelectedUnion(null); }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Official Portal Logo */}
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-md ring-1 ring-stone-200 dark:ring-stone-700 shrink-0 group-hover:scale-105 transition-transform">
            <img
              src={logoSrc}
              alt="BD NEWS লোগো"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-serif-bn tracking-tight text-red-700 dark:text-red-500 group-hover:text-red-800 transition-colors">
                {settings.siteTitle || 'BD NEWS'}
              </h1>
              <span className="hidden sm:inline-block bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 text-[11px] font-bold px-2 py-0.5 rounded border border-red-200 dark:border-red-900">
                ২৪/৭ লাইভ
              </span>
            </div>
            <p className="text-[11px] md:text-xs text-stone-500 dark:text-stone-400 font-medium tracking-wide">
              {settings.siteSubtitle || 'সঠিক খবর, সবার আগে'}
            </p>
          </div>
        </div>

        {/* Right Tools: Install App, Search, Theme Toggle, Notification */}
        <div className="flex items-center gap-1.5 md:gap-2.5">
          {/* Browser App Install Button */}
          <PWAInstallButton variant="header" />

          {/* Search Trigger Button */}
          <button
            id="global-search-trigger-btn"
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all"
            aria-label="Search News"
          >
            <Search className="w-4 h-4 text-red-600" />
            <span className="hidden md:inline">সংবাদ খুঁজুন...</span>
          </button>

          {/* Dark Mode Switcher */}
          <button
            id="theme-mode-toggle-btn"
            onClick={toggleDarkMode}
            className="p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors"
            title={isDarkMode ? 'লাইট মোড অন করুন' : 'ডার্ক মোড অন করুন'}
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-stone-700" />}
          </button>

          {/* Web Push Notification Bell */}
          <button
            id="push-notification-bell-btn"
            onClick={enableNotifications}
            className={`p-2 rounded-full transition-all relative ${
              notificationsEnabled 
                ? 'text-red-600 bg-red-50 dark:bg-red-950/50' 
                : 'text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
            title={notificationsEnabled ? 'নোটিফিকেশন সক্রিয় আছে' : 'তাজা খবরের নোটিফিকেশন চালু করুন'}
            aria-label="Notifications"
          >
            {notificationsEnabled ? (
              <>
                <BellRing className="w-5 h-5 text-red-600 animate-pulse" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
              </>
            ) : (
              <Bell className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Main Navigation Bar */}
      <nav className="hidden lg:block bg-stone-900 text-white border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center space-x-1 py-1 font-medium text-sm overflow-x-auto scrollbar-none">
            {categories.slice(0, 11).map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <li key={cat.id} className="shrink-0">
                  <button
                    id={`nav-item-${cat.slug}`}
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={`px-3.5 py-2.5 rounded-md transition-colors flex items-center gap-1.5 ${
                      isActive 
                        ? 'bg-red-700 text-white font-bold shadow-inner' 
                        : 'text-stone-200 hover:bg-stone-800 hover:text-white'
                    }`}
                  >
                    {cat.slug === 'home' && <Flame className="w-3.5 h-3.5 text-amber-400" />}
                    {cat.slug === 'sakhipur' && <Sparkles className="w-3.5 h-3.5 text-red-400" />}
                    <span>{cat.name}</span>
                  </button>
                </li>
              );
            })}

            {/* Special Sakhipur Unions Dropdown */}
            <li className="relative shrink-0">
              <button
                id="sakhipur-unions-dropdown-btn"
                onClick={() => setUnionDropdownOpen(!unionDropdownOpen)}
                className={`px-3.5 py-2.5 rounded-md transition-colors flex items-center gap-1 text-amber-300 hover:bg-stone-800 ${
                  selectedUnion ? 'bg-amber-900/50 text-amber-200 font-bold' : ''
                }`}
              >
                <span>{selectedUnion || 'ইউনিয়নসমূহ'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {unionDropdownOpen && (
                <div className="absolute left-0 top-full mt-1 w-52 bg-stone-900 border border-stone-700 rounded-lg shadow-xl py-2 z-50">
                  {sakhipurUnions.map((union) => (
                    <button
                      key={union}
                      onClick={() => handleUnionSelect(union)}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-red-800 hover:text-white transition-colors ${
                        (union === 'সকল ইউনিয়ন' && !selectedUnion) || selectedUnion === union
                          ? 'bg-red-700 text-white font-semibold'
                          : 'text-stone-300'
                      }`}
                    >
                      {union}
                    </button>
                  ))}
                </div>
              )}
            </li>
          </ul>

          {/* Right Action: e-Paper */}
          <div className="flex items-center gap-2 pl-3">
            <button 
              onClick={() => { setActiveCategory('home'); alert('BD NEWS ডিজিটাল ই-পেপার সংস্করণ শীঘ্রই উন্মুক্ত হচ্ছে!'); }}
              className="flex items-center gap-1.5 bg-red-800/80 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>ই-পেপার</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-stone-900 w-4/5 max-w-sm h-full overflow-y-auto p-5 shadow-2xl flex flex-col justify-between">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white overflow-hidden shadow-sm ring-1 ring-stone-200 dark:ring-stone-700 shrink-0">
                    <img
                      src={logoSrc}
                      alt="BD NEWS লোগো"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-bold text-lg text-red-700 dark:text-red-500 font-serif-bn">
                    {settings.siteTitle || 'BD NEWS'}
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category List */}
              <div className="py-4">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">বিভাগসমূহ</p>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeCategory === cat.slug
                          ? 'bg-red-700 text-white font-semibold'
                          : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* Sakhipur Local Unions */}
                <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">
                    সখিপুর উপজেলার ইউনিয়নসমূহ
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {sakhipurUnions.map((union) => (
                      <button
                        key={union}
                        onClick={() => handleUnionSelect(union)}
                        className={`text-left px-2.5 py-1.5 rounded text-xs transition-colors ${
                          selectedUnion === union
                            ? 'bg-amber-600 text-white font-medium'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
                        }`}
                      >
                        {union}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Legal & About Links */}
                <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                    প্রতিষ্ঠান ও নীতিমালা
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {DRAWER_INFO_LINKS.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={link.id}
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveInfoPage(link.id);
                            setMobileMenuOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
                          <span>{link.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile Drawer App Install CTA */}
                <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <PWAInstallButton variant="menu" />
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500">
              <p>© ২০২৬ {settings.siteTitle || 'BD NEWS'} | সর্বস্বত্ব সংরক্ষিত</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
