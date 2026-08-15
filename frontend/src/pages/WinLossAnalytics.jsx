import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { useTheme } from '../context/ThemeContext';

const WinLossAnalytics = ({ breakdowns }) => {
  const { theme } = useTheme();
  const [activeSegment, setActiveSegment] = useState('by_industry');

  if (!breakdowns) return null;

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? '#334155' : '#cbd5e1';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const tooltipTextColor = isDark ? '#f8fafc' : '#0f172a';

  const segmentLabels = {
    by_industry: 'Industry Segment',
    by_deal_size_band: 'Deal Size Band',
    by_sales_cycle_band: 'Sales Cycle Duration Band',
    by_competitor: 'Competitor Impact',
    by_lead_source: 'Lead Source Channel',
    by_sales_rep: 'Sales Representative'
  };

  const currentData = breakdowns[activeSegment] || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Win–Loss Segment Analytics</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Deep-dive win rate and loss rate performance across key business dimensions</p>
      </div>

      {/* Segment Selector Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        {Object.entries(segmentLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveSegment(key)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSegment === key
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                : 'bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main Chart */}
      <div className="p-6 glass-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Win Rate (%) by {segmentLabels[activeSegment]}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Percentage of opportunities won per sub-category</p>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.5} />
              <XAxis 
                dataKey={activeSegment.replace('by_', '')} 
                stroke={axisColor} 
                fontSize={11} 
                fontWeight={600}
                interval={0}
                angle={-25}
                textAnchor="end"
              />
              <YAxis stroke={axisColor} fontSize={12} fontWeight={600} unit="%" domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '12px', color: tooltipTextColor }}
                formatter={(val, name) => [name === 'win_rate' ? `${val}%` : val, name === 'win_rate' ? 'Win Rate' : name]}
              />
              <Bar dataKey="win_rate" radius={[8, 8, 0, 0]}>
                {currentData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.win_rate >= 60 ? '#10b981' : entry.win_rate >= 45 ? '#6366f1' : '#f43f5e'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Segment Details Table */}
      <div className="p-6 glass-card">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Segment Performance Metrics</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-2.5 px-3">Segment Category</th>
                <th className="py-2.5 px-3">Opportunities</th>
                <th className="py-2.5 px-3">Won</th>
                <th className="py-2.5 px-3">Lost</th>
                <th className="py-2.5 px-3">Win Rate</th>
                <th className="py-2.5 px-3">Loss Rate</th>
                <th className="py-2.5 px-3">Avg Deal Size</th>
                <th className="py-2.5 px-3">Avg Days</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-slate-800 dark:text-slate-300">
              {currentData.map((row, idx) => {
                const categoryName = row[activeSegment.replace('by_', '')];
                return (
                  <tr key={idx} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{categoryName}</td>
                    <td className="py-2.5 px-3 font-semibold">{row.total_opportunities}</td>
                    <td className="py-2.5 px-3 text-emerald-600 dark:text-emerald-400 font-bold">{row.won_deals}</td>
                    <td className="py-2.5 px-3 text-rose-600 dark:text-rose-400 font-bold">{row.lost_deals}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded-md font-bold ${
                        row.win_rate >= 60 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' :
                        row.win_rate >= 45 ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800' :
                        'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                      }`}>
                        {row.win_rate}%
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400 font-semibold">{row.loss_rate}%</td>
                    <td className="py-2.5 px-3 font-semibold">${row.avg_deal_size.toLocaleString()}</td>
                    <td className="py-2.5 px-3 font-semibold">{row.avg_days} Days</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WinLossAnalytics;
