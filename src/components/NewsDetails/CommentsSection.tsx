import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { getRelativeBengaliTime, toBengaliNumber } from '../../utils/bengaliUtils';
import { MessageSquare, ThumbsUp, Send, User, CheckCircle2 } from 'lucide-react';

interface CommentsSectionProps {
  articleId: string;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ articleId }) => {
  const { comments, addComment, likeComment } = useNews();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const articleComments = comments.filter(
    (c) => c.articleId === articleId && c.status === 'approved'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;
    await addComment(articleId, name.trim(), email.trim(), commentText.trim());
    setCommentText('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="comments-section" className="my-8 pt-6 border-t border-stone-200 dark:border-stone-800">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-red-700 text-white">
          <MessageSquare className="w-5 h-5" />
        </div>
        <h3 className="text-lg md:text-xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
          পাঠকের মন্তব্য ({toBengaliNumber(articleComments.length)})
        </h3>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="p-4 md:p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-800 mb-8">
        <h4 className="text-sm font-bold font-serif-bn text-stone-800 dark:text-stone-200 mb-3">
          আপনার মূল্যবান মন্তব্য লিখুন
        </h4>

        {submitted && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>আপনার মন্তব্য সফলভাবে জমা হয়েছে এবং প্রকাশিত হয়েছে!</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input
            type="text"
            placeholder="আপনার নাম *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <input
            type="email"
            placeholder="আপনার ইমেইল (গোপন রাখা হবে)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        <textarea
          rows={3}
          placeholder="সংবাদ সম্পর্কে আপনার গঠনমূলক মতামত ব্যক্ত করুন..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          required
          className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-red-500 mb-3"
        ></textarea>

        <button
          type="submit"
          className="px-5 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-bold shadow-sm transition-colors flex items-center gap-2"
        >
          <span>মন্তব্য পোস্ট করুন</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {articleComments.length === 0 ? (
          <p className="text-xs text-stone-400 italic">এখনও কোনো মন্তব্য নেই। প্রথম মন্তব্যকারী হোন!</p>
        ) : (
          articleComments.map((comm) => (
            <div
              key={comm.id}
              className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 flex items-center justify-center font-bold text-xs">
                    {comm.userName.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      {comm.userName}
                    </h5>
                    <span className="text-[10px] text-stone-400">
                      {getRelativeBengaliTime(comm.createdAt)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => likeComment(comm.id)}
                  className="flex items-center gap-1 text-[11px] text-stone-500 hover:text-red-600 transition-colors bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-lg"
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>{toBengaliNumber(comm.likes)}</span>
                </button>
              </div>

              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed pl-9">
                {comm.commentText}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
