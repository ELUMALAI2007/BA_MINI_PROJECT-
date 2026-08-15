import React from 'react';
import KPICard from '../components/KPICard';
import { Target, Trophy, XCircle, DollarSign, Clock, AlertTriangle } from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { useTheme } from '../context/ThemeContext';

const ExecutiveOverview = ({ summary, breakdowns }) => {
  const { theme } = useTheme();
  if (!summary) return null;

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? '#334155' : '#cbd5e1';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const tooltipTextColor = isDark ? '#f8fafc' : '#0f172a';

  const outcomeData = [
    { name: 'Won Deals', value: summary.won_deals, color: '#10b981' },
    { name: 'Lost Deals', value: summary.lost_deals, color: '#f43f5e' }
  ];

  const revenueData = [
    { name: 'Won Revenue', amount: summary.won_revenue, fill: '#10b981' },
    { name: 'Lost Revenue', amount: summary.lost_revenue, fill: '#f43f5e' },
    { name: 'Revenue at Risk', amount: summary.revenue_at_risk, fill: '#f59e0b' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Executive Dashboard</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Top-level key performance indicators and revenue conversion overview</p>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard
          title="Total Opportunities"
          value={summary.total_opportunities.toLocaleString()}
          subtitle="Pipeline opportunities"
          icon={Target}
          color="indigo"
        />
        <KPICard
          title="Win Rate"
          value={`${summary.win_rate}%`}
          subtitle={`${summary.won_deals} closed won`}
          icon={Trophy}
          trend="up"
          trendValue="Benchmark"
          color="emerald"
        />
        <KPICard
          title="Loss Rate"
          value={`${summary.loss_rate}%`}
          subtitle={`${summary.lost_deals} closed lost`}
          icon={XCircle}
          trend="down"
          trendValue="Target < 35%"
          color="rose"
        />
        <KPICard
          title="Won Revenue"
          value={`$${(summary.won_revenue / 1000000).toFixed(2)}M`}
          subtitle={`Total: $${(summary.total_pipeline_value / 1000000).toFixed(2)}M`}
          icon={DollarSign}
          color="emerald"
        />
        <KPICard
          title="Revenue at Risk"
          value={`$${(summary.revenue_at_risk / 1000000).toFixed(2)}M`}
          subtitle="Lost & high-risk value"
          icon={AlertTriangle}
          color="amber"
        />
        <KPICard
          title="Avg Sales Cycle"
          value={`${summary.avg_sales_cycle} Days`}
          subtitle={`Avg Deal: $${Math.round(summary.avg_deal_size).toLocaleString()}`}
          icon={Clock}
          color="cyan"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Win vs Lost Outcome Distribution */}
        <div className="p-6 glass-card">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Deal Outcome Volume Distribution</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 font-medium">Ratio of Closed Won vs Closed Lost opportunities</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={outcomeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {outcomeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '12px', color: tooltipTextColor }} 
                  formatter={(val) => [`${val} Deals`, 'Volume']}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: axisColor }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Comparison */}
        <div className="p-6 glass-card">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Revenue Performance & Risk Exposure</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 font-medium">Won revenue vs lost revenue vs total revenue at risk ($ USD)</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.5} />
                <XAxis dataKey="name" stroke={axisColor} fontSize={12} fontWeight={600} />
                <YAxis 
                  stroke={axisColor} 
                  fontSize={12}
                  fontWeight={600}
                  tickFormatter={(val) => `$${(val / 1000000).toFixed(1)}M`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '12px', color: tooltipTextColor }}
                  formatter={(val) => [`$${val.toLocaleString()}`, 'Amount']}
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {revenueData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveOverview;
