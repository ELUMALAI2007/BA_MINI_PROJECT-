import React, { useState, useEffect } from 'react';
import { fetchModelMetrics } from '../services/api';
import { Cpu, ShieldCheck, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const ModelPerformance = () => {
  const { theme } = useTheme();
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetchModelMetrics().then(setMetrics).catch(console.error);
  }, []);

  if (!metrics) return null;

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? '#334155' : '#cbd5e1';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const tooltipTextColor = isDark ? '#f8fafc' : '#0f172a';

  const evalStats = metrics.eval_metrics || {};

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Machine Learning Model Performance & Governance</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Benchmark model evaluation, confusion matrix, candidate comparison, and top global feature importance</p>
      </div>

      {/* Top Model Selected Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-100 via-white to-slate-50 dark:from-indigo-900/40 dark:via-slate-900 dark:to-slate-900 border border-indigo-200 dark:border-indigo-500/30 glass-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors duration-200">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Selected Model: {metrics.selected_model}</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                Active Best Model
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
              Trained on {metrics.training_rows} opportunities across {metrics.feature_count} features. Validated on {metrics.test_rows} test samples.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 pt-3 md:pt-0 md:pl-6 text-center">
          <div>
            <span className="block text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400">ROC-AUC</span>
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{evalStats.roc_auc}</span>
          </div>
          <div>
            <span className="block text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400">F1 Score</span>
            <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">{evalStats.f1_score}</span>
          </div>
          <div>
            <span className="block text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400">Accuracy</span>
            <span className="text-xl font-black text-slate-900 dark:text-white">{evalStats.accuracy}</span>
          </div>
        </div>
      </div>

      {/* Candidate Models Benchmark Comparison */}
      <div className="p-6 glass-card">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Candidate ML Models Benchmark Comparison</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {metrics.all_candidate_models && Object.entries(metrics.all_candidate_models).map(([name, scores]) => {
            const isWinner = name === metrics.selected_model;
            return (
              <div key={name} className={`p-4 rounded-xl border ${isWinner ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-500/50' : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{name}</h4>
                  {isWinner && <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                </div>
                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex justify-between"><span>ROC-AUC:</span> <strong className="text-emerald-600 dark:text-emerald-400 font-extrabold">{scores.roc_auc}</strong></div>
                  <div className="flex justify-between"><span>F1 Score:</span> <strong className="text-indigo-600 dark:text-indigo-400 font-extrabold">{scores.f1_score}</strong></div>
                  <div className="flex justify-between"><span>Accuracy:</span> <strong className="text-slate-900 dark:text-slate-200 font-extrabold">{scores.accuracy}</strong></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Importance Chart */}
      <div className="p-6 glass-card">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Top Global Feature Importance Weights</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 font-medium">Relative importance weight assigned by ML model across top predictors</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics.top_features || []} layout="vertical" margin={{ top: 10, right: 30, left: 120, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.5} />
              <XAxis type="number" stroke={axisColor} fontSize={11} fontWeight={600} />
              <YAxis dataKey="feature" type="category" stroke={axisColor} fontSize={11} fontWeight={600} width={110} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '12px', color: tooltipTextColor }}
                formatter={(val) => [val, 'Importance Weight']}
              />
              <Bar dataKey="importance" fill="#6366f1" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ModelPerformance;
