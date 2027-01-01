import React, { useState } from 'react';
import { NewsArticle } from '../../types';
import { getArticleShareUrl } from '../../utils/seoUtils';
import { 
  Facebook, 
  Twitter, 
  Send, 
  Link2, 
  Share2, 
  Check, 
  MessageSquareShare 
} from 'lucide-react';

interface SocialShareProps {
  article: NewsArticle;
}

export const SocialShare: React.FC<SocialShareProps> = ({ article }) => {
  const [copied, setCopied] = useState(false);

  const articleUrl = getArticleShareUrl(article);
  const shareTitle = encodeURIComponent(`${article.title} - BD NEWS`);
  const encodedUrl = encodeURIComponent(articleUrl);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(articleUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFacebookShare = () => {
    // Standard Facebook sharer URL with OG metadata preview
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${shareTitle}`;
    window.open(fbUrl, '_blank', 'width=600,height=500');
  };

  const handleWhatsAppShare = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${shareTitle}%20${encodedUrl}`;
    window.open(waUrl, '_blank');
  };

  const handleTwitterShare = () => {
    const twUrl = `https://twitter.com/intent/tweet?text=${shareTitle}&url=${encodedUrl}&hashtags=BDNEWS,Bangladesh`;
    window.open(twUrl, '_blank', 'width=600,height=400');
  };

  const handleTelegramShare = () => {
    const tgUrl = `https://t.me/share/url?url=${encodedUrl}&text=${shareTitle}`;
    window.open(tgUrl, '_blank');
  };

  return (
    <div className="my-4 py-3 px-4 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs font-bold text-stone-700 dark:text-stone-300">
        <Share2 className="w-4 h-4 text-red-600" />
        <span>সংবাদটি শেয়ার করুন:</span>
      </div>

      <div className="flex items-center flex-wrap gap-2">
        {/* Facebook */}
        <button
          onClick={handleFacebookShare}
          className="flex items-center gap-1.5 bg-[#1877F2] hover:bg-[#166fe5] text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-xs transition-colors"
          title="ফেসবুকে শেয়ার করুন"
        >
          <Facebook className="w-3.5 h-3.5 fill-current" />
          <span>ফেসবুক</span>
        </button>

        {/* WhatsApp */}
        <button
          onClick={handleWhatsAppShare}
          className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-xs transition-colors"
          title="হোয়াটসঅ্যাপে পাঠান"
        >
          <MessageSquareShare className="w-3.5 h-3.5" />
          <span>হোয়াটসঅ্যাপ</span>
        </button>

        {/* Twitter */}
        <button
          onClick={handleTwitterShare}
          className="flex items-center gap-1.5 bg-black hover:bg-stone-800 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-xs transition-colors"
          title="টুইটারে শেয়ার করুন"
        >
          <Twitter className="w-3.5 h-3.5 fill-current" />
          <span>টুইটার</span>
        </button>

        {/* Telegram */}
        <button
          onClick={handleTelegramShare}
          className="flex items-center gap-1.5 bg-[#24A1DE] hover:bg-[#208fc4] text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-xs transition-colors"
          title="টেলিগ্রামে পাঠান"
        >
          <Send className="w-3.5 h-3.5" />
          <span>টেলিগ্রাম</span>
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className="flex items-center gap-1.5 bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 text-stone-800 dark:text-stone-100 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          title="লিংক কপি করুন"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Link2 className="w-3.5 h-3.5" />}
          <span>{copied ? 'কপি হয়েছে!' : 'লিংক কপি'}</span>
        </button>
      </div>
    </div>
  );
};
