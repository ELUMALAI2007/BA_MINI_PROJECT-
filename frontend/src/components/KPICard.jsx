import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const KPICard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color = 'indigo' }) => {
  const colorMap = {
    indigo: 'from-indigo-500/10 to-indigo-600/5 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    emerald: 'from-emerald-500/10 to-emerald-600/5 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    rose: 'from-rose-500/10 to-rose-600/5 text-rose-700 dark:text-rose-400 border-rose-500/20',
    amber: 'from-amber-500/10 to-amber-600/5 text-amber-700 dark:text-amber-400 border-amber-500/20',
    cyan: 'from-cyan-500/10 to-cyan-600/5 text-cyan-700 dark:text-cyan-400 border-cyan-500/20',
  };

  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${colorMap[color]} border backdrop-blur-md glass-card glass-card-hover flex flex-col justify-between relative overflow-hidden transition-all duration-200`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">{title}</span>
        {Icon && (
          <div className="p-2 rounded-xl bg-slate-200/80 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="my-1">
        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{value}</div>
      </div>

      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/60">
        <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">{subtitle}</span>
        {trend && (
          <div className={`flex items-center space-x-1 text-xs font-bold ${
            trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : trend === 'down' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'
          }`}>
            {trend === 'up' ? <TrendingUp className="w-3.5 h-3.5" /> : trend === 'down' ? <TrendingDown className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
            <span>{trendValue}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default KPICard;
