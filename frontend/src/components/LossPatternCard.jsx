import React from 'react';
import { AlertTriangle, Lightbulb, FileText, TrendingDown } from 'lucide-react';

const LossPatternCard = ({ pattern }) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 glass-card glass-card-hover space-y-4 transition-colors duration-200">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">{pattern.title}</h4>
            <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">{pattern.condition}</p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{pattern.loss_rate}%</div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Loss Rate (vs {pattern.baseline_loss_rate}% Avg)</div>
        </div>
      </div>

      <p className="text-xs text-slate-800 dark:text-slate-300 bg-slate-100 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 leading-relaxed font-medium">
        "{pattern.pattern}"
      </p>

      {/* Evidence Stats Bar */}
      <div className="grid grid-cols-3 gap-2 py-2 px-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl text-center border border-slate-200 dark:border-slate-800/40">
        <div>
          <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Opportunities</span>
          <span className="text-xs font-extrabold text-slate-900 dark:text-slate-200">{pattern.opportunities_count}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Deals Lost</span>
          <span className="text-xs font-extrabold text-rose-600 dark:text-rose-400">{pattern.lost_count}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Avg Deal Size</span>
          <span className="text-xs font-extrabold text-slate-900 dark:text-slate-200">${pattern.avg_deal_size.toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800/60">
        <div className="flex items-start space-x-2">
          <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 dark:text-slate-300">
            <strong className="text-amber-700 dark:text-amber-300">Implication:</strong> {pattern.business_implication}
          </p>
        </div>

        <div className="flex items-start space-x-2">
          <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 dark:text-slate-300">
            <strong className="text-emerald-700 dark:text-emerald-300">Recommendation:</strong> {pattern.recommendation}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LossPatternCard;
