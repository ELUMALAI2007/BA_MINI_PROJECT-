import React from 'react';
import { ShieldAlert, CheckCircle2, AlertOctagon, HelpCircle } from 'lucide-react';

const PredictionGauge = ({ winProbability, riskLevel, confidence, predictionLabel }) => {
  const winPct = Math.round(winProbability * 100);

  const getRiskBadge = (risk) => {
    switch (risk) {
      case 'LOW RISK':
        return { bg: 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/80 dark:border-emerald-800 dark:text-emerald-300', icon: CheckCircle2 };
      case 'MODERATE RISK':
        return { bg: 'bg-blue-100 border-blue-300 text-blue-800 dark:bg-blue-950/80 dark:border-blue-800 dark:text-blue-300', icon: HelpCircle };
      case 'HIGH RISK':
        return { bg: 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-950/80 dark:border-amber-800 dark:text-amber-300', icon: ShieldAlert };
      case 'CRITICAL RISK':
      default:
        return { bg: 'bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-950/80 dark:border-rose-800 dark:text-rose-300', icon: AlertOctagon };
    }
  };

  const badge = getRiskBadge(riskLevel);
  const BadgeIcon = badge.icon;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-3xl glass-card text-center transition-colors duration-200">
      <div className="relative w-48 h-48 flex items-center justify-center my-4">
        {/* SVG Circular Progress Ring */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="currentColor"
            strokeWidth="10"
            className="text-slate-200 dark:text-slate-800"
            fill="transparent"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="currentColor"
            strokeWidth="10"
            strokeDasharray={264}
            strokeDashoffset={264 - (264 * winPct) / 100}
            strokeLinecap="round"
            className={`transition-all duration-1000 ${
              winPct >= 75 ? 'text-emerald-500' : winPct >= 50 ? 'text-indigo-500' : winPct >= 30 ? 'text-amber-500' : 'text-rose-500'
            }`}
            fill="transparent"
          />
        </svg>

        <div className="absolute flex flex-col items-center">
          <span className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{winPct}%</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-1">Win Probability</span>
        </div>
      </div>

      <div className="w-full space-y-3 mt-2">
        <div className={`px-4 py-2 rounded-xl border flex items-center justify-center space-x-2 ${badge.bg}`}>
          <BadgeIcon className="w-4 h-4" />
          <span className="text-xs font-extrabold uppercase tracking-wider">{riskLevel} ({confidence} Confidence)</span>
        </div>

        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
          Predicted Status: <strong className="text-slate-900 dark:text-white font-extrabold">{predictionLabel}</strong>
        </p>
      </div>
    </div>
  );
};

export default PredictionGauge;
