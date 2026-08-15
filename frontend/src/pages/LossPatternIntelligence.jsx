import React from 'react';
import LossPatternCard from '../components/LossPatternCard';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

const LossPatternIntelligence = ({ patterns, recommendations }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Loss Pattern Intelligence</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Automated multi-variate pattern discovery identifying conditions associated with high loss rates</p>
      </div>

      {/* Loss Patterns Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Detected High Loss Patterns ({patterns?.length || 0})</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {patterns && patterns.map(pattern => (
            <LossPatternCard key={pattern.id} pattern={pattern} />
          ))}
        </div>
      </div>

      {/* Strategic Management Action Plan */}
      <div className="p-6 glass-card space-y-4 mt-8">
        <div className="flex items-center space-x-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 border border-indigo-300 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">What Should Management Do?</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Top strategic recommendations automatically derived from dataset findings</p>
          </div>
        </div>

        <div className="space-y-3">
          {recommendations && recommendations.map((rec) => (
            <div key={rec.rank} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-start space-x-4">
              <span className="w-7 h-7 rounded-full bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                #{rec.rank}
              </span>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{rec.title}</h4>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    {rec.category}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-slate-200">Reasoning:</strong> {rec.reason}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  <strong className="text-emerald-800 dark:text-emerald-300">Action Plan:</strong> {rec.action_plan}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LossPatternIntelligence;
