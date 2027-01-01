import React, { useState } from 'react';
import { Download, Smartphone, X, Share, MoreVertical, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { useNews } from '../../context/NewsContext';
import { DEFAULT_LOGO_URL } from '../../data/initialData';

interface PWAInstallButtonProps {
  variant?: 'header' | 'menu' | 'footer';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  className = ''
}) => {
  const { isInstalled, isIOS, install } = usePWAInstall();
  const { settings } = useNews();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    const result = await install();
    if (result === 'unavailable') {
      setShowGuide(true);
    }
  };

  return (
    <>
      {variant === 'header' && (
        <button
          id="pwa-install-header-btn"
          onClick={handleClick}
          className={`flex items-center gap-1.5 bg-red-700 hover:bg-red-800 text-white px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors shrink-0 ${className}`}
          title="ব্রাউজার থেকে BD NEWS অ্যাপ ইনস্টল করুন"
          aria-label="Install BD NEWS App"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">অ্যাপ ইনস্টল</span>
          <span className="sm:hidden">অ্যাপ</span>
        </button>
      )}

      {variant === 'menu' && (
        <button
          onClick={handleClick}
          className={`w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors ${className}`}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>অ্যাপ ডাউনলোড / ইনস্টল করুন</span>
        </button>
      )}

      {variant === 'footer' && (
        <button
          onClick={handleClick}
          className={`inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-colors ${className}`}
        >
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>BD NEWS অ্যাপ ডাউনলোড করুন</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 shadow-2xl text-stone-900 dark:text-stone-100 font-hind"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-red-100 dark:ring-red-900/50 shrink-0 bg-white">
                  <img
                    src={settings.logoUrl || DEFAULT_LOGO_URL}
                    alt="BD NEWS"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold font-serif-bn">
                    {settings.siteTitle || 'BD NEWS'} অ্যাপ ইনস্টল করুন
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    ব্রাউজার থেকে সরাসরি হোম স্ক্রিনে যোগ করুন
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
                aria-label="বন্ধ করুন"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 bg-stone-50 dark:bg-stone-800/60 p-3.5 rounded-xl border border-stone-200 dark:border-stone-700">
                <li className="flex items-start gap-2">
                  <Share className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>১. Safari ব্রাউজারের নিচে <strong>Share</strong> আইকনে ট্যাপ করুন।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন এবং <strong>Add</strong> দিন।</span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 bg-stone-50 dark:bg-stone-800/60 p-3.5 rounded-xl border border-stone-200 dark:border-stone-700">
                <li className="flex items-start gap-2">
                  <MoreVertical className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>১. Chrome বা ব্রাউজারের উপরে ডান পাশের <strong>মেনু (⋮)</strong> আইকনে ট্যাপ করুন।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>২. <strong>Install app</strong> অথবা <strong>Add to Home screen</strong> অপশনে ট্যাপ করে নিশ্চিত করুন।</span>
                </li>
              </ol>
            )}

            <button
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const PWAInstallBanner: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { settings, showAdminPanel } = useNews();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('bd_news_pwa_banner_dismissed') === 'true';
    } catch {
      return false;
    }
  });
  const [showIOSModal, setShowIOSModal] = useState(false);

  if (showAdminPanel || isInstalled || dismissed || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem('bd_news_pwa_banner_dismissed', 'true');
    } catch {
      // ignore storage errors
    }
  };

  const handleInstall = async () => {
    if (isInstallable) {
      const result = await install();
      if (result === 'accepted') {
        handleDismiss();
      }
      return;
    }
    setShowIOSModal(true);
  };

  return (
    <>
      <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 sm:max-w-sm z-40 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 shadow-2xl p-3.5 flex items-center gap-3 font-hind">
        <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-red-100 dark:ring-red-900/50 shrink-0 bg-white">
          <img
            src={settings.logoUrl || DEFAULT_LOGO_URL}
            alt="BD NEWS"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
            {settings.siteTitle || 'BD NEWS'} অ্যাপ ইনস্টল করুন
          </p>
          <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
            এক ট্যাপে দ্রুত খবর পড়ুন
          </p>
        </div>
        <button
          onClick={handleInstall}
          className="px-3 py-1.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold shrink-0 transition-colors"
        >
          ইনস্টল
        </button>
        <button
          onClick={handleDismiss}
          className="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 shrink-0"
          aria-label="বন্ধ করুন"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {showIOSModal && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 shadow-2xl text-stone-900 dark:text-stone-100 font-hind"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold font-serif-bn mb-2">
              iPhone / iPad-এ ইনস্টল করুন
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              ১. Safari-এর নিচের <strong>Share</strong> বাটনে ট্যাপ করুন।<br />
              ২. <strong>Add to Home Screen</strong> নির্বাচন করে <strong>Add</strong> দিন।
            </p>
            <button
              onClick={() => setShowIOSModal(false)}
              className="mt-4 w-full py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
};
