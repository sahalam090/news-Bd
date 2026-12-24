import React from 'react';
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import { toBengaliNumber } from '../../utils/bengaliUtils';

export const PrayerTimeWidget: React.FC = () => {
  const prayerTimes = [
    { name: 'ফজর', time: '৪:৩৩', icon: Sunrise },
    { name: 'যোহর', time: '১২:০৬', icon: Sun },
    { name: 'আসর', time: '৪:৩২', icon: Sun },
    { name: 'মাগরিব', time: '৬:১৮', icon: Sunset },
    { name: 'এশা', time: '৭:৩৫', icon: Moon },
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-2xl p-4 shadow-md border border-emerald-800/60">
      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-emerald-800/80">
        <div className="flex items-center gap-2">
          <Moon className="w-4 h-4 text-emerald-400" />
          <h4 className="text-sm font-bold font-serif-bn">নামাজের সময়সূচি</h4>
        </div>
        <span className="text-[10px] bg-emerald-800/80 text-emerald-200 px-2 py-0.5 rounded font-medium">
          সখিপুর ও টাঙ্গাইল
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 text-center">
        {prayerTimes.map((p) => {
          const IconComponent = p.icon;
          return (
            <div key={p.name} className="bg-emerald-950/60 rounded-xl p-1.5 border border-emerald-800/40">
              <IconComponent className="w-3.5 h-3.5 mx-auto text-emerald-400 mb-1 opacity-80" />
              <div className="text-[11px] font-bold text-emerald-100">{p.name}</div>
              <div className="text-xs font-bold text-amber-300 mt-0.5">{toBengaliNumber(p.time)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
