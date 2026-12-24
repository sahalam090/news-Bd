import React, { useState, useEffect, useRef } from 'react';
import { useNews } from '../../context/NewsContext';
import { NewsArticle } from '../../types';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { Search, X, Clock, ChevronRight, Tag } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { news, isSearchOpen, setIsSearchOpen, setActiveArticle, incrementArticleViews } = useNews();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const results = searchTerm.trim() === '' ? [] : news.filter((art) => {
    const term = searchTerm.toLowerCase().trim();
    return (
      art.title.toLowerCase().includes(term) ||
      art.summary.toLowerCase().includes(term) ||
      art.content.toLowerCase().includes(term) ||
      art.category.toLowerCase().includes(term) ||
      (art.union && art.union.toLowerCase().includes(term)) ||
      art.tags.some(t => t.toLowerCase().includes(term))
    );
  });

  const popularTags = ['সখিপুর', 'আনারস', 'শালবন', 'টাঙ্গাইল', 'ক্রিকেট', 'শিক্ষা', 'স্বাস্থ্য', 'বহেড়াতৈল'];

  const handleSelectArticle = (art: NewsArticle) => {
    incrementArticleViews(art.id);
    setActiveArticle(art);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 md:p-12 overflow-y-auto">
      <div className="bg-white dark:bg-stone-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden mt-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Search Header Input */}
        <div className="flex items-center gap-3 p-4 border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60">
          <Search className="w-5 h-5 text-red-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="খবর বা বিষয় লিখে খুঁজুন (যেমন: সখিপুর, আনারস, খেলাধুলা)..."
            className="w-full bg-transparent text-sm sm:text-base text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none font-hind"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 rounded text-stone-400 hover:text-stone-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Tag Recommendations */}
        <div className="p-3 bg-stone-100/60 dark:bg-stone-800/40 border-b border-stone-200 dark:border-stone-800 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-stone-500 shrink-0 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            জনপ্রিয় বিষয়:
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:border-red-500 text-xs shrink-0 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
          {searchTerm.trim() === '' ? (
            <div className="py-12 text-center text-stone-400 text-xs sm:text-sm">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-40 text-red-600" />
              <p>আপনার অনুসন্ধান টাইপ করুন...</p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center text-stone-400 text-xs sm:text-sm">
              <p>"{searchTerm}" সম্পর্কিত কোনো সংবাদ পাওয়া যায়নি।</p>
              <p className="text-[11px] text-stone-500 mt-1">ভিন্ন শব্দ দিয়ে পুনরায় চেষ্টা করুন।</p>
            </div>
          ) : (
            <div>
              <p className="text-xs text-stone-400 mb-3">
                মোট <span className="font-bold text-red-600">{toBengaliNumber(results.length)}</span> টি সংবাদ পাওয়া গেছে:
              </p>
              <div className="space-y-2">
                {results.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => handleSelectArticle(art)}
                    className="group cursor-pointer p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 hover:bg-red-50/50 dark:hover:bg-red-950/20 border border-stone-200 dark:border-stone-800 hover:border-red-400 transition-all flex items-center gap-3"
                  >
                    <div className="w-16 h-14 sm:w-20 sm:h-16 shrink-0 rounded-lg overflow-hidden bg-stone-200">
                      <img
                        src={art.featuredImage}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100 group-hover:text-red-600 transition-colors line-clamp-1">
                        {art.title}
                      </h4>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mt-0.5">
                        {art.summary}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-stone-400">
                        <span className="text-red-600 font-semibold">{art.category === 'sakhipur' ? 'সখিপুর' : art.category}</span>
                        <span>•</span>
                        <span>{getRelativeBengaliTime(art.publishedAt)}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
