import React from 'react';
import { Stats } from '../types';
import { Sparkles, Sprout, Sun, CloudRain, Coffee } from 'lucide-react';

interface ZenStatsProps {
  stats: Stats;
}

export const ZenStats: React.FC<ZenStatsProps> = ({ stats }) => {
  return (
    <div className="w-full bg-stone-900/90 border border-stone-800 rounded-2xl p-4 shadow-xl space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
        Garden Metrics
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono">
        {/* Total Harvested */}
        <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 flex flex-col items-center">
          <Sparkles className="w-4 h-4 text-emerald-400 mb-1" />
          <span className="text-lg font-bold text-emerald-300">{stats.totalHarvested}</span>
          <span className="text-[10px] text-stone-400 uppercase tracking-tight">Harvested</span>
        </div>

        {/* Total Planted */}
        <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 flex flex-col items-center">
          <Sprout className="w-4 h-4 text-emerald-500 mb-1" />
          <span className="text-lg font-bold text-stone-200">{stats.totalPlanted}</span>
          <span className="text-[10px] text-stone-400 uppercase tracking-tight">Planted</span>
        </div>

        {/* Sunshine Applied */}
        <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 flex flex-col items-center">
          <Sun className="w-4 h-4 text-amber-400 mb-1" />
          <span className="text-lg font-bold text-amber-300">{stats.sunshineApplied}</span>
          <span className="text-[10px] text-stone-400 uppercase tracking-tight">Sunshine</span>
        </div>

        {/* Rain Applied */}
        <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 flex flex-col items-center">
          <CloudRain className="w-4 h-4 text-sky-400 mb-1" />
          <span className="text-lg font-bold text-sky-300">{stats.rainApplied}</span>
          <span className="text-[10px] text-stone-400 uppercase tracking-tight">Rain Pours</span>
        </div>

        {/* Rest Count */}
        <div className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 flex flex-col items-center col-span-2 sm:col-span-1">
          <Coffee className="w-4 h-4 text-amber-300 mb-1" />
          <span className="text-lg font-bold text-amber-200">{stats.restingCount}</span>
          <span className="text-[10px] text-stone-400 uppercase tracking-tight">Rests</span>
        </div>
      </div>
    </div>
  );
};
