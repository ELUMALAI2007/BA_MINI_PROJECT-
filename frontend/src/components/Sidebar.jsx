import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  AlertTriangle, 
  Filter, 
  BrainCircuit, 
  Table, 
  Cpu, 
  UploadCloud 
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
  { id: 'win-loss', label: 'Win–Loss Analytics', icon: BarChart3 },
  { id: 'loss-patterns', label: 'Loss Pattern Intelligence', icon: AlertTriangle },
  { id: 'funnel', label: 'Funnel & Pipeline', icon: Filter },
  { id: 'predict', label: 'Deal Win Predictor', icon: BrainCircuit, badge: 'ML' },
  { id: 'explorer', label: 'Opportunity Explorer', icon: Table },
  { id: 'model', label: 'Model Governance', icon: Cpu },
  { id: 'data', label: 'Data Quality & Upload', icon: UploadCloud },
];

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-900/60 backdrop-blur-md flex flex-col justify-between shrink-0 hidden md:flex transition-colors duration-200">
      <div className="py-6 px-4 space-y-1">
        <div className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Analytics Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded-md uppercase ${
                  isActive 
                    ? 'bg-white/20 text-white' 
                    : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/40 m-3 rounded-xl">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Business Analytics Project</p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Scikit-Learn + FastAPI + React</p>
      </div>
    </aside>
  );
};

export default Sidebar;
