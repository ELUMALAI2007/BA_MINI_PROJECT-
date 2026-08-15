import React, { useState, useEffect } from 'react';
import { ShieldCheck, Activity, Database, Sparkles, RefreshCw, Sun, Moon } from 'lucide-react';
import { fetchHealth } from '../services/api';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ onResetFilters }) => {
  const { theme, toggleTheme } = useTheme();
  const [health, setHealth] = useState({ status: 'checking', model_loaded: false, dataset_ready: false });
  const [loading, setLoading] = useState(false);

  const checkStatus = async () => {
    setLoading(true);
    try {
      const data = await fetchHealth();
      setHealth(data);
    } catch (err) {
      setHealth({ status: 'offline', model_loaded: false, dataset_ready: false });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 border-b border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 transition-colors duration-200">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-700 dark:from-white dark:via-slate-100 dark:to-slate-400 bg-clip-text text-transparent">
            B2B DEAL INTELLIGENCE
          </h1>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">Win–Loss Analytics & Deal Win Probability Prediction</p>
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Theme Switcher Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 px-3 rounded-lg border flex items-center space-x-2 text-xs font-semibold shadow-sm transition-all duration-200 bg-white border-slate-300 text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
              <span className="hidden sm:inline">Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Dark Mode</span>
            </>
          )}
        </button>

        {/* Backend System Health Status Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1.5 border ${
          health.status === 'healthy' 
            ? 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300' 
            : 'bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-950/60 dark:border-rose-800 dark:text-rose-300'
        }`}>
          <span className={`w-2 h-2 rounded-full ${health.status === 'healthy' ? 'bg-emerald-500 dark:bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
          <span>{health.status === 'healthy' ? 'API Connected' : 'API Disconnected'}</span>
        </div>

        {/* Model Status Badge */}
        <div className="hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 border border-slate-300 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Model: {health.model_loaded ? 'Ready (RandomForest)' : 'Not Trained'}</span>
        </div>

        {/* Manual Refresh / Reset Button */}
        <button 
          onClick={() => { checkStatus(); if (onResetFilters) onResetFilters(); }}
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white transition-colors"
          title="Refresh Data & Reset Filters"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-500' : ''}`} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
