import React from 'react';
import { Filter, ArrowDownRight, CheckCircle, XCircle } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const FunnelAnalysis = ({ funnel }) => {
  const { theme } = useTheme();
  if (!funnel || !funnel.stages) return null;

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? '#334155' : '#cbd5e1';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const tooltipTextColor = isDark ? '#f8fafc' : '#0f172a';

  const colors = ['#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#059669'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Sales Pipeline Funnel & Stage Drop-off Analysis</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Tracking conversion velocity and drop-off rates across sales pipeline stages</p>
      </div>

      {/* Funnel Stage Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {funnel.stages.map((stage, idx) => (
          <div key={stage.stage} className="p-4 glass-card relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-bold mb-2">
              <span>Stage {idx + 1}</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{stage.conversion_rate}% Conversion</span>
            </div>
            <div className="text-xl font-extrabold text-slate-900 dark:text-white">{stage.stage}</div>
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{stage.count.toLocaleString()} Deals</div>

            {idx > 0 && (
              <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Stage Drop-off:</span>
                <span className="text-rose-600 dark:text-rose-400 font-extrabold">-{stage.drop_off_rate}%</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Conversion Chart */}
      <div className="p-6 glass-card">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Sales Stage Progression Volume</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 font-medium">Total opportunity count surviving at each key pipeline stage milestone</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={funnel.stages} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.5} />
              <XAxis dataKey="stage" stroke={axisColor} fontSize={12} fontWeight={600} />
              <YAxis stroke={axisColor} fontSize={12} fontWeight={600} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '12px', color: tooltipTextColor }}
                formatter={(val) => [`${val} Opportunities`, 'Active Volume']}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {funnel.stages.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FunnelAnalysis;
