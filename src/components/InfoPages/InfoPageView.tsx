import React, { useMemo } from 'react';
import { InfoPageId } from '../../types';
import { useNews } from '../../context/NewsContext';
import { DEFAULT_LOGO_URL } from '../../data/initialData';
import { getInfoPages, INFO_PAGE_IDS } from '../../data/infoPagesData';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Lock,
  Mail,
  MapPin,
  Phone,
  Printer,
  ScrollText,
  Shield,
  CalendarDays
} from 'lucide-react';

interface InfoPageViewProps {
  pageId: InfoPageId;
}

const PAGE_ICONS: Record<InfoPageId, React.ComponentType<{ className?: string }>> = {
  'about-us': Info,
  'privacy-policy': Shield,
  'confidentiality-policy': Lock,
  'terms-and-conditions': ScrollText
};

export const InfoPageView: React.FC<InfoPageViewProps> = ({ pageId }) => {
  const { settings, setActiveInfoPage, setActiveCategory, setActiveArticle } = useNews();

  const pages = useMemo(() => getInfoPages(settings), [settings]);
  const currentPage = pages[pageId];
  const HeaderIcon = PAGE_ICONS[pageId];

  const handleGoHome = () => {
    setActiveInfoPage(null);
    setActiveArticle(null);
    setActiveCategory('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchPage = (targetId: InfoPageId) => {
    setActiveInfoPage(targetId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 no-print">
        <button
          onClick={handleGoHome}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200 hover:border-red-600 hover:text-red-700 dark:hover:text-red-400 text-sm font-semibold shadow-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>প্রচ্ছদে ফিরে যান</span>
        </button>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-red-600 hover:text-red-700 dark:hover:text-red-400 text-xs sm:text-sm font-medium shadow-sm transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>প্রিন্ট / পিডিএফ সংরক্ষণ</span>
        </button>
      </div>

      {/* Hero Header */}
      <section className="rounded-2xl overflow-hidden bg-gradient-to-br from-stone-900 via-stone-900 to-red-950 text-white border border-stone-800 shadow-lg mb-6">
        <div className="p-6 sm:p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-700/90 text-white text-xs font-semibold tracking-wide">
                <HeaderIcon className="w-3.5 h-3.5" />
                <span>{currentPage.englishTitle}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif-bn leading-snug">
                {currentPage.title}
              </h1>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {currentPage.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-stone-300">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-amber-400" />
                  <span>সর্বশেষ হালনাগাদ: {currentPage.lastUpdated}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{currentPage.readTime}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>মোট {currentPage.sections.length}টি বিস্তারিত ধারা</span>
                </span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 shrink-0">
              <div className="w-14 h-14 rounded-full bg-white overflow-hidden ring-2 ring-white/30 shrink-0">
                <img
                  src={settings.logoUrl || DEFAULT_LOGO_URL}
                  alt={settings.siteTitle || 'BD NEWS'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-bold font-serif-bn text-lg leading-tight">
                  {settings.siteTitle || 'BD NEWS'}
                </div>
                <div className="text-[11px] text-stone-300 mt-0.5">
                  {settings.siteSubtitle || 'সঠিক খবর, সবার আগে'}
                </div>
                <div className="text-[10px] text-amber-300 mt-1">
                  অফিসিয়াল নীতিমালা নথি
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Switcher Bar */}
        <div className="bg-black/30 border-t border-white/10 px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-print">
          {INFO_PAGE_IDS.map((id) => {
            const TabIcon = PAGE_ICONS[id];
            const isActive = id === pageId;
            return (
              <button
                key={id}
                onClick={() => handleSwitchPage(id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-red-700 text-white shadow'
                    : 'text-stone-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                <span>{pages[id].shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content Layout: Sidebar TOC + Prose Article */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sticky Left Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24 no-print">
          {/* Table of Contents */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-5">
            <div className="flex items-center gap-2 pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
              <BookOpen className="w-4 h-4 text-red-700 dark:text-red-400" />
              <h2 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                এই পৃষ্ঠার সূচিপত্র
              </h2>
            </div>
            <nav className="space-y-1">
              {currentPage.sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm text-stone-600 dark:text-stone-300 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-700 dark:hover:text-red-400 transition-colors leading-snug"
                >
                  {section.heading}
                </button>
              ))}
            </nav>
          </div>

          {/* All Policy Links Card */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-5">
            <h3 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
              গুরুত্বপূর্ণ নীতিমালা ও তথ্য
            </h3>
            <div className="space-y-1.5">
              {INFO_PAGE_IDS.map((id) => {
                const ItemIcon = PAGE_ICONS[id];
                const isActive = id === pageId;
                return (
                  <button
                    key={id}
                    onClick={() => handleSwitchPage(id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-red-700 text-white shadow-sm'
                        : 'bg-stone-50 dark:bg-stone-800/70 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
                    }`}
                  >
                    <ItemIcon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-red-600 dark:text-red-400'}`} />
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{pages[id].shortLabel}</div>
                      <div className={`text-[11px] truncate ${isActive ? 'text-red-100' : 'text-stone-500 dark:text-stone-400'}`}>
                        {pages[id].englishTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Long-form Document Content */}
        <article className="lg:col-span-8 space-y-6">
          {/* Executive Summary Card */}
          <div className="bg-red-50/80 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded-2xl p-5 sm:p-6">
            <h2 className="text-sm font-bold text-red-800 dark:text-red-300 uppercase tracking-wide mb-2">
              সারসংক্ষেপ
            </h2>
            <p className="text-sm sm:text-base text-stone-800 dark:text-stone-200 leading-relaxed">
              {currentPage.summary}
            </p>
          </div>

          {/* All Sections */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-6 sm:p-8 md:p-10 space-y-10">
            {currentPage.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 pb-8 border-b border-stone-200/80 dark:border-stone-800 last:border-b-0 last:pb-0 space-y-4"
              >
                <h2 className="text-xl sm:text-2xl font-bold font-serif-bn text-stone-900 dark:text-white flex items-start gap-2.5">
                  <span className="w-1.5 h-6 sm:h-7 rounded-full bg-red-700 shrink-0 mt-1" />
                  <span>{section.heading}</span>
                </h2>

                <div className="space-y-3.5 text-[15px] sm:text-base text-stone-700 dark:text-stone-300 leading-[1.85]">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed bg-stone-50 dark:bg-stone-800/50 rounded-xl px-4 py-3 border border-stone-100 dark:border-stone-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-4 sm:p-5 mt-2">
                    <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300 mb-1.5">
                      {section.callout.title}
                    </h3>
                    <p className="text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Official Editorial & Contact Footer Box */}
          <div className="bg-stone-900 text-stone-200 rounded-2xl border border-stone-800 p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold font-serif-bn text-white mb-1">
              অফিসিয়াল যোগাযোগ ও সম্পাদকীয় কার্যালয়
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 mb-5">
              {settings.publisherName} • সম্পাদক ও প্রকাশক: {settings.editorName} ({settings.registrationNumber})
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5 bg-stone-800/70 rounded-xl p-3.5 border border-stone-700/60">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] text-stone-400 mb-0.5">ঠিকানা</div>
                  <div className="text-stone-100 leading-relaxed">{settings.contactAddress}</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-stone-800/70 rounded-xl p-3.5 border border-stone-700/60">
                <Phone className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-[11px] text-stone-400 mb-0.5">টেলিফোন</div>
                  <div className="flex flex-wrap gap-1.5 text-stone-100">
                    {settings.contactPhone.split('/').map((part, idx, arr) => {
                      const clean = part.trim();
                      const eng = clean
                        .replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d).toString())
                        .replace(/[^\d+]/g, '');
                      return (
                        <React.Fragment key={idx}>
                          <a href={`tel:${eng}`} className="hover:text-amber-300 transition-colors">
                            {clean}
                          </a>
                          {idx < arr.length - 1 && <span className="text-stone-500">/</span>}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-stone-800/70 rounded-xl p-3.5 border border-stone-700/60">
                <Mail className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-[11px] text-stone-400 mb-0.5">ইমেইল</div>
                  <div className="flex flex-col gap-0.5 text-stone-100">
                    {settings.contactEmail.split(',').map((part, idx) => {
                      const clean = part.trim();
                      return (
                        <a
                          key={idx}
                          href={`mailto:${clean}`}
                          className="hover:text-amber-300 transition-colors break-all"
                        >
                          {clean}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
