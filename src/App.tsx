import React from 'react';
import { NewsProvider, useNews } from './context/NewsContext';
import { TopHeader } from './components/Header/TopHeader';
import { MainHeader } from './components/Header/MainHeader';
import { BreakingTicker } from './components/Header/BreakingTicker';
import { HeroSection } from './components/Hero/HeroSection';
import { SakhipurSpecial } from './components/NewsSections/SakhipurSpecial';
import { LatestAndPopular } from './components/NewsSections/LatestAndPopular';
import { CategoryBlock } from './components/NewsSections/CategoryBlocks';
import { CategoryArchiveView } from './components/NewsSections/CategoryArchiveView';
import { NewsDetailsView } from './components/NewsDetails/NewsDetailsView';
import { InfoPageView } from './components/InfoPages/InfoPageView';
import { VideoNewsSection } from './components/Media/VideoNewsSection';
import { PhotoGallerySection } from './components/Media/PhotoGallerySection';
import { PrayerTimeWidget } from './components/Widgets/PrayerTimeWidget';
import { OpinionPollWidget } from './components/Widgets/OpinionPollWidget';
import { NewsletterWidget } from './components/Widgets/NewsletterWidget';
import { AdBanner } from './components/Ads/AdBanner';
import { AdsterraScripts } from './components/Ads/AdsterraScripts';
import { AdsterraCodeSlot } from './components/Ads/AdsterraCodeSlot';
import { SearchModal } from './components/Search/SearchModal';
import { BookmarksModal } from './components/Bookmarks/BookmarksModal';
import { MobileBottomNav } from './components/Header/MobileBottomNav';
import { AdminPanel } from './components/Admin/AdminPanel';
import { Footer } from './components/Footer/Footer';
import { PWAInstallBanner } from './components/PWA/PWAInstallButton';
import { OfflineIndicator } from './components/PWA/OfflineIndicator';
import { Newspaper, ChevronRight, ExternalLink } from 'lucide-react';

const isSafeHttpUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

const MainPortalContent: React.FC = () => {
  const { activeArticle, activeCategory, activeInfoPage, showAdminPanel, adsterraScripts } = useNews();
  const hasValidDirectLink =
    !showAdminPanel && adsterraScripts.directLinkEnabled && isSafeHttpUrl(adsterraScripts.directLinkUrl);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-hind flex flex-col transition-colors duration-300">
      {/* Adsterra Dynamic Scripts (Popunder & Social Bar) */}
      <AdsterraScripts />

      {/* Header Suite */}
      <TopHeader />
      <MainHeader />
      <BreakingTicker />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeInfoPage ? (
          <InfoPageView pageId={activeInfoPage} />
        ) : activeArticle ? (
          <NewsDetailsView article={activeArticle} />
        ) : activeCategory && activeCategory !== 'home' && activeCategory !== 'all' ? (
          <CategoryArchiveView />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
            {/* Top Leaderboard Ad */}
            <AdBanner placement="header_top" />

            {/* Hero Lead News & Top Stories */}
            <HeroSection />

            {/* Portal Body: 2 Column Layout (Main Stream + Sticky Sidebar) */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main 8-Column Content Stream */}
              <div className="lg:col-span-8 space-y-8">
                {/* 1. Sakhipur Special Exclusive Section */}
                <SakhipurSpecial />

                {/* 2. Middle Content Ad */}
                <AdBanner placement="in_article" />

                {/* 3. National & Politics Editorial Block */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CategoryBlock 
                    categorySlug="national" 
                    categoryName="জাতীয় সংবাদ" 
                    badgeColor="bg-red-700"
                  />
                  <CategoryBlock 
                    categorySlug="politics" 
                    categoryName="রাজনীতি" 
                    badgeColor="bg-blue-700"
                  />
                </div>

                {/* 4. Video News & Multimedia Section */}
                <VideoNewsSection />

                {/* 5. Agriculture, Sports, Economy & Tech Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CategoryBlock 
                    categorySlug="agriculture" 
                    categoryName="কৃষি ও শালবন অর্থনীতি" 
                    badgeColor="bg-emerald-700"
                  />
                  <CategoryBlock 
                    categorySlug="sports" 
                    categoryName="খেলাধুলা" 
                    badgeColor="bg-amber-600"
                  />
                  <CategoryBlock 
                    categorySlug="economy" 
                    categoryName="অর্থনীতি ও ব্যবসা" 
                    badgeColor="bg-teal-700"
                  />
                  <CategoryBlock 
                    categorySlug="technology" 
                    categoryName="বিজ্ঞান ও প্রযুক্তি" 
                    badgeColor="bg-indigo-700"
                  />
                </div>

                {/* 6. Photo Story Gallery */}
                <PhotoGallerySection />
              </div>

              {/* Sidebar 4-Column Sticky Widgets */}
              <aside className="lg:col-span-4 space-y-6">
                {/* 1. Sidebar 300x250 Ad */}
                <AdBanner placement="sidebar_square" />

                {/* 2. Latest & Most Read Tabs */}
                <LatestAndPopular />

                {/* 3. Prayer Times for Sakhipur/Tangail */}
                <PrayerTimeWidget />

                {/* 4. Live Reader Opinion Poll */}
                <OpinionPollWidget />

                {/* 5. E-Paper Promo Card */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-stone-900 to-stone-800 text-white border border-stone-700 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-red-700 text-white shadow">
                      <Newspaper className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-serif-bn">দৈনিক সখিপুর ই-পেপার</h4>
                      <p className="text-[11px] text-stone-400">আজকের ছাপা পত্রিকার ডিজিটাল সংস্করণ</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-amber-400 flex items-center gap-0.5">
                    <span>পড়ুন</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>

                {/* 6. Email Newsletter Subscription */}
                <NewsletterWidget />

                {/* 7. Adsterra Direct Link / Smartlink Card */}
                {hasValidDirectLink && (
                  <a
                    href={adsterraScripts.directLinkUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="block p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-sm transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-amber-100 font-semibold">
                          স্পন্সরড বিজ্ঞাপন
                        </span>
                        <h4 className="text-sm font-bold font-serif-bn mt-0.5">
                          {adsterraScripts.directLinkLabel || 'স্পন্সরড অফার দেখুন'}
                        </h4>
                      </div>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </div>
                  </a>
                )}

                {/* 8. Adsterra Skyscraper (160x600) */}
                {!showAdminPanel && adsterraScripts.banner160x600Enabled && adsterraScripts.banner160x600Code.trim() && (
                  <AdsterraCodeSlot code={adsterraScripts.banner160x600Code} />
                )}
              </aside>
            </div>

            {/* Bottom Footer Banner Ad */}
            <div className="mt-8">
              <AdBanner placement="footer_banner" />
            </div>
          </div>
        )}
      </main>

      {/* Global Modals & Dialogs */}
      <SearchModal />
      <BookmarksModal />
      {showAdminPanel && <AdminPanel />}
      <PWAInstallBanner />
      <OfflineIndicator />

      {/* Footer */}
      <Footer />

      {/* Mobile App-Style Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default function App() {
  return (
    <NewsProvider>
      <MainPortalContent />
    </NewsProvider>
  );
}
