import React, { useState } from 'react';
import { Mail, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export const NewsletterWidget: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.9 }
    });
  };

  return (
    <div className="bg-gradient-to-br from-red-800 to-red-950 text-white rounded-2xl p-5 shadow-md border border-red-700/60">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-2 rounded-lg bg-red-700 text-white">
          <Mail className="w-4 h-4" />
        </div>
        <h4 className="text-base font-bold font-serif-bn">ইমেইল নিউজলেটার</h4>
      </div>
      <p className="text-xs text-red-100 mb-4 leading-relaxed">
        প্রতিদিনের শীর্ষ সংবাদ ও সখিপুরের বিশেষ প্রতিবেদন সরাসরি আপনার ইমেইলে পেতে সাবস্ক্রাইব করুন।
      </p>

      {subscribed ? (
        <div className="bg-red-900/60 border border-red-500/40 rounded-xl p-3 text-center text-xs text-amber-300 font-semibold flex items-center justify-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>ধন্যবাদ! আপনি সফলভাবে সাবস্ক্রাইব করেছেন।</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="আপনার ইমেইল ঠিকানা দিন..."
            required
            className="w-full px-3.5 py-2 rounded-xl text-xs bg-stone-900/80 text-white placeholder-stone-400 border border-red-700/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="submit"
            className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1.5"
          >
            <span>সাবস্ক্রাইব করুন</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  );
};
