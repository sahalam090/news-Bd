import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { toBengaliNumber } from '../../utils/bengaliUtils';
import { Vote, CheckCircle2, BarChart2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const OpinionPollWidget: React.FC = () => {
  const { activePoll, votePoll } = useNews();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasVoted, setHasVoted] = useState<boolean>(() => {
    return !!localStorage.getItem(`voted_poll_${activePoll.id}`);
  });

  if (!activePoll || !activePoll.isActive) return null;

  const handleVoteSubmit = async () => {
    if (selectedOption === null) return;
    await votePoll(selectedOption);
    setHasVoted(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  return (
    <div className="bg-white dark:bg-stone-900 rounded-2xl p-4 md:p-5 border border-stone-200 dark:border-stone-800 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-red-700 text-white">
            <Vote className="w-4 h-4" />
          </div>
          <h4 className="text-sm md:text-base font-bold font-serif-bn text-stone-900 dark:text-stone-100">
            পাঠক মতামত জরিপ
          </h4>
        </div>
        <span className="text-[10px] text-red-600 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-950/60 px-2 py-0.5 rounded">
          অনলাইন ভোট
        </span>
      </div>

      {/* Question */}
      <p className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 mb-4 leading-relaxed font-serif-bn">
        {activePoll.question}
      </p>

      {/* Options or Results */}
      {!hasVoted ? (
        <div className="space-y-2">
          {activePoll.options.map((option, idx) => (
            <label
              key={idx}
              className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                selectedOption === idx
                  ? 'border-red-600 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 font-semibold'
                  : 'border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/60 text-stone-700 dark:text-stone-300'
              }`}
            >
              <input
                type="radio"
                name="opinion_poll"
                checked={selectedOption === idx}
                onChange={() => setSelectedOption(idx)}
                className="text-red-600 focus:ring-red-500 w-4 h-4"
              />
              <span className="text-xs">{option.text}</span>
            </label>
          ))}

          <button
            onClick={handleVoteSubmit}
            disabled={selectedOption === null}
            className="w-full mt-3 py-2 bg-red-700 hover:bg-red-800 disabled:opacity-50 text-white rounded-xl font-bold text-xs shadow-sm transition-colors"
          >
            মতামত জমা দিন
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>আপনার মতামত সফলভাবে গ্রহণ করা হয়েছে!</span>
          </div>

          {activePoll.options.map((option, idx) => {
            const percentage = activePoll.totalVotes > 0 
              ? Math.round((option.votes / activePoll.totalVotes) * 100) 
              : 0;

            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium text-stone-700 dark:text-stone-300">
                  <span>{option.text}</span>
                  <span className="font-bold text-stone-900 dark:text-stone-100">{toBengaliNumber(percentage)}%</span>
                </div>
                <div className="w-full bg-stone-100 dark:bg-stone-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      idx === 0 ? 'bg-emerald-600' : idx === 1 ? 'bg-red-600' : 'bg-amber-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}

          <div className="pt-2 text-center text-[11px] text-stone-400 border-t border-stone-100 dark:border-stone-800">
            সর্বমোট সংগৃহীত ভোট: <span className="font-bold">{toBengaliNumber(activePoll.totalVotes)}</span> টি
          </div>
        </div>
      )}
    </div>
  );
};
