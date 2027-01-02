import React, { useState, useEffect } from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { 
  formatNewsDate, 
  calculateReadingTime, 
  toBengaliNumber, 
  getRelativeBengaliTime 
} from '../../utils/bengaliUtils';
import { SocialShare } from './SocialShare';
import { CommentsSection } from './CommentsSection';
import { AdBanner } from '../Ads/AdBanner';
import { 
  Clock, 
  Eye, 
  User, 
  MapPin, 
  Bookmark, 
  Printer, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight,
  Share2,
  Sparkles,
  Layers
} from 'lucide-react';

interface NewsDetailsViewProps {
  article: NewsArticle;
}

export const NewsDetailsView: React.FC<NewsDetailsViewProps> = ({ article }) => {
  const { news, categories, setActiveArticle, bookmarks, toggleBookmark, incrementArticleViews } = useNews();
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0 = small, 1 = normal, 2 = large, 3 = extra large
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  const categoryLabel = categories.find((c) => c.slug === article.category)?.name || article.category;

  // Cancel any active speech synthesis when switching or leaving an article
  useEffect(() => {
    setReadProgress(0);
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [article]);

  // Track scroll depth for Reading Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleFontSizeChange = (direction: 'increase' | 'decrease' | 'reset') => {
    if (direction === 'increase') setFontSizeLevel(prev => Math.min(prev + 1, 3));
    if (direction === 'decrease') setFontSizeLevel(prev => Math.max(prev - 1, 0));
    if (direction === 'reset') setFontSizeLevel(1);
  };

  const getFontSizeClass = () => {
    switch (fontSizeLevel) {
      case 0: return 'text-sm leading-relaxed';
      case 1: return 'text-base md:text-lg leading-loose';
      case 2: return 'text-lg md:text-xl leading-loose';
      case 3: return 'text-xl md:text-2xl leading-loose';
      default: return 'text-base md:text-lg leading-loose';
    }
  };

  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('আপনার ব্রাউজারে স্পিচ সিন্থেসিস সমর্থন করে না।');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const fullText = `${article.title}। ${article.summary}। ${article.content}`;
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = 'bn-BD';
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Find related news
  const relatedNews = news
    .filter(n => n.id !== article.id && (n.category === article.category || n.tags.some(t => article.tags.includes(t))))
    .slice(0, 4);

  // Next and Previous articles
  const currentIndex = news.findIndex(n => n.id === article.id);
  const prevArticle = currentIndex > 0 ? news[currentIndex - 1] : null;
  const nextArticle = currentIndex < news.length - 1 ? news[currentIndex + 1] : null;

  const navigateToArticle = (art: NewsArticle) => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    incrementArticleViews(art.id);
    setActiveArticle(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <article id="news-details-container" className="max-w-4xl mx-auto py-6 px-4">
      {/* Fixed Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent pointer-events-none no-print"
      >
        <div
          className="h-full bg-red-700 origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* Back button & Breadcrumb */}
      <div className="flex items-center justify-between mb-4 text-xs text-stone-500 dark:text-stone-400 no-print">
        <button
          onClick={() => setActiveArticle(null)}
          className="flex items-center gap-1.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-red-600 text-stone-800 dark:text-stone-200 px-3 py-1.5 rounded-lg transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4 text-red-700 dark:text-red-400" />
          <span>মূল পাতায় ফিরে যান</span>
        </button>

        {/* Category & Back Breadcrumb */}
        <div className="hidden sm:flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
          <span>হোম</span>
          <span>/</span>
          <span className="text-red-700 dark:text-red-400 font-semibold">{categoryLabel}</span>
          {article.union && (
            <>
              <span>/</span>
              <span>{article.union}</span>
            </>
          )}
        </div>
      </div>

      {/* Clean Editorial Kicker */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-3">
        <span className="text-red-700 dark:text-red-400">
          {categoryLabel}
        </span>
        {article.union && (
          <>
            <span className="text-stone-300 dark:text-stone-700" aria-hidden="true">·</span>
            <span className="text-stone-600 dark:text-stone-300">{article.union}</span>
          </>
        )}
        {article.isBreaking && (
          <>
            <span className="text-stone-300 dark:text-stone-700" aria-hidden="true">·</span>
            <span className="text-amber-700 dark:text-amber-400">ব্রেকিং সংবাদ</span>
          </>
        )}
      </div>

      {/* Main Headline */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif-bn text-stone-900 dark:text-stone-50 leading-tight md:leading-snug mb-4">
        {article.title}
      </h1>

      {/* Author & Timestamp Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-red-700 text-white flex items-center justify-center font-bold text-sm">
            {article.author.name.charAt(0)}
          </div>
          <div>
            <div className="font-bold text-stone-900 dark:text-stone-100 text-sm">
              {article.author.name}
            </div>
            <div className="text-[11px] text-stone-500 dark:text-stone-400">
              {article.author.role} • {article.author.location || 'সখিপুর'}
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-4 text-[11px]">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span>প্রকাশ: {formatNewsDate(article.publishedAt)}</span>
          </span>
          <span className="flex items-center gap-1 text-red-600 dark:text-red-400 font-semibold">
            <Eye className="w-3.5 h-3.5" />
            <span>{toBengaliNumber(article.views)} বার পঠিত</span>
          </span>
          <span>•</span>
          <span>{calculateReadingTime(article.content)}</span>
        </div>
      </div>

      {/* Action Toolbar: Font Size, Audio Reader, Print, Bookmark */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-stone-100 dark:bg-stone-800/80 mb-6 no-print">
        {/* Font Zoom */}
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <span className="text-stone-500 dark:text-stone-400 mr-1">ফন্ট সাইজ:</span>
          <button
            onClick={() => handleFontSizeChange('decrease')}
            className="px-2 py-1 rounded bg-white dark:bg-stone-700 hover:bg-stone-200 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-xs"
            title="ছোট করুন"
          >
            অ-
          </button>
          <button
            onClick={() => handleFontSizeChange('reset')}
            className="px-2 py-1 rounded bg-white dark:bg-stone-700 hover:bg-stone-200 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-xs"
            title="স্বাভাবিক"
          >
            অ
          </button>
          <button
            onClick={() => handleFontSizeChange('increase')}
            className="px-2 py-1 rounded bg-white dark:bg-stone-700 hover:bg-stone-200 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-xs font-bold"
            title="বড় করুন"
          >
            অ+
          </button>
        </div>

        {/* Audio Speech & Utilities */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSpeech}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              isSpeaking
                ? 'bg-red-700 text-white animate-pulse'
                : 'bg-white dark:bg-stone-700 text-stone-800 dark:text-stone-200 hover:bg-red-50 hover:text-red-700'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-red-600" />}
            <span>{isSpeaking ? 'থামান' : 'সংবাদ শুনুন'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="p-1.5 rounded-lg bg-white dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200"
            title="প্রিন্ট করুন"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={() => toggleBookmark(article.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              bookmarks.includes(article.id)
                ? 'bg-amber-500 text-stone-950 font-bold'
                : 'bg-white dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
            title="সংরক্ষণ করুন"
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Featured Main Image */}
      <div className="mb-6 rounded-2xl overflow-hidden bg-stone-900 shadow-md">
        <img
          src={article.featuredImage}
          alt={article.title}
          referrerPolicy="no-referrer"
          className="w-full h-auto max-h-[500px] object-cover"
        />
        {article.imageCaption && (
          <p className="p-3 bg-stone-100 dark:bg-stone-900 text-xs text-stone-600 dark:text-stone-400 italic text-center border-t border-stone-200 dark:border-stone-800">
            {article.imageCaption}
          </p>
        )}
      </div>

      {/* Lead Summary Callout */}
      <div className="p-4 md:p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border-l-4 border-red-700 text-stone-900 dark:text-stone-100 font-serif-bn font-semibold text-base md:text-lg leading-relaxed mb-6">
        {article.summary}
      </div>

      {/* In-Article Advertisement */}
      <AdBanner placement="in_article" />

      {/* News Article Body */}
      <div className={`prose dark:prose-invert max-w-none text-stone-800 dark:text-stone-200 font-hind space-y-5 ${getFontSizeClass()}`}>
        {article.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="mt-8 pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-stone-500 dark:text-stone-400">ট্যাগ:</span>
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs px-3 py-1 rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Social Sharing Bar */}
      <SocialShare article={article} />

      {/* Next & Previous News Navigation */}
      <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4 no-print">
        {prevArticle ? (
          <div
            onClick={() => navigateToArticle(prevArticle)}
            className="group cursor-pointer p-4 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-red-500 transition-all flex items-center gap-3"
          >
            <ChevronLeft className="w-5 h-5 text-red-600 shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">পূর্ববর্তী সংবাদ</span>
              <h5 className="text-xs font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 line-clamp-1">
                {prevArticle.title}
              </h5>
            </div>
          </div>
        ) : (
          <div></div>
        )}

        {nextArticle && (
          <div
            onClick={() => navigateToArticle(nextArticle)}
            className="group cursor-pointer p-4 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-red-500 transition-all flex items-center justify-between gap-3 text-right"
          >
            <div className="min-w-0 flex-1">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">পরবর্তী সংবাদ</span>
              <h5 className="text-xs font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 line-clamp-1">
                {nextArticle.title}
              </h5>
            </div>
            <ChevronRight className="w-5 h-5 text-red-600 shrink-0" />
          </div>
        )}
      </div>

      {/* Related News Section */}
      {relatedNews.length > 0 && (
        <section className="my-8 pt-6 border-t border-stone-200 dark:border-stone-800 no-print">
          <h3 className="text-lg md:text-xl font-bold font-serif-bn text-stone-900 dark:text-stone-100 mb-4 flex items-center gap-2">
            <span className="w-2.5 h-6 bg-red-700 rounded-xs inline-block"></span>
            <span>সম্পর্কিত আরও সংবাদ</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedNews.map((rel) => (
              <div
                key={rel.id}
                onClick={() => navigateToArticle(rel)}
                className="group cursor-pointer bg-white dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 hover:shadow-md transition-all"
              >
                <div className="h-32 overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <img
                    src={rel.featuredImage}
                    alt={rel.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <h4 className="text-xs font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                    {rel.title}
                  </h4>
                  <span className="text-[10px] text-stone-400 mt-1 block">
                    {getRelativeBengaliTime(rel.publishedAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reader Comments Section */}
      <CommentsSection articleId={article.id} />
    </article>
  );
};
