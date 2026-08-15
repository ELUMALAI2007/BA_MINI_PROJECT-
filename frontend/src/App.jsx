import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import FilterBar from './components/FilterBar';

import ExecutiveOverview from './pages/ExecutiveOverview';
import WinLossAnalytics from './pages/WinLossAnalytics';
import LossPatternIntelligence from './pages/LossPatternIntelligence';
import FunnelAnalysis from './pages/FunnelAnalysis';
import PredictionCenter from './pages/PredictionCenter';
import OpportunityExplorer from './pages/OpportunityExplorer';
import ModelPerformance from './pages/ModelPerformance';
import DataQualityUpload from './pages/DataQualityUpload';

import { 
  fetchSummary, 
  fetchWinLossBreakdowns, 
  fetchLossPatterns, 
  fetchFunnelAnalysis, 
  fetchRecommendations 
} from './services/api';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState({});

  const [summary, setSummary] = useState(null);
  const [breakdowns, setBreakdowns] = useState(null);
  const [lossPatterns, setLossPatterns] = useState(null);
  const [funnel, setFunnel] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAllAnalytics = async () => {
    setLoading(true);
    try {
      const [sumRes, breakRes, patternRes, funnelRes, recRes] = await Promise.all([
        fetchSummary(filters),
        fetchWinLossBreakdowns(filters),
        fetchLossPatterns(filters),
        fetchFunnelAnalysis(filters),
        fetchRecommendations(filters)
      ]);

      setSummary(sumRes);
      setBreakdowns(breakRes);
      setLossPatterns(patternRes);
      setFunnel(funnelRes);
      setRecommendations(recRes);
    } catch (err) {
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllAnalytics();
  }, [filters]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value || undefined
    }));
  };

  const handleResetFilters = () => {
    setFilters({});
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'overview':
        return <ExecutiveOverview summary={summary} breakdowns={breakdowns} />;
      case 'win-loss':
        return <WinLossAnalytics breakdowns={breakdowns} />;
      case 'loss-patterns':
        return <LossPatternIntelligence patterns={lossPatterns} recommendations={recommendations} />;
      case 'funnel':
        return <FunnelAnalysis funnel={funnel} />;
      case 'predict':
        return <PredictionCenter />;
      case 'explorer':
        return <OpportunityExplorer filters={filters} />;
      case 'model':
        return <ModelPerformance />;
      case 'data':
        return <DataQualityUpload onDataUploaded={loadAllAnalytics} />;
      default:
        return <ExecutiveOverview summary={summary} breakdowns={breakdowns} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Navbar onResetFilters={handleResetFilters} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Mobile Tab Selector */}
          <div className="md:hidden mb-4">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full bg-white border border-slate-300 text-slate-900 dark:bg-slate-900 dark:border-slate-800 dark:text-white rounded-xl p-3 text-sm font-bold shadow-sm"
            >
              <option value="overview">Executive Overview</option>
              <option value="win-loss">Win–Loss Analytics</option>
              <option value="loss-patterns">Loss Pattern Intelligence</option>
              <option value="funnel">Funnel & Pipeline</option>
              <option value="predict">Deal Win Predictor (ML)</option>
              <option value="explorer">Opportunity Explorer</option>
              <option value="model">Model Governance</option>
              <option value="data">Data Quality & Upload</option>
            </select>
          </div>

          {/* Filter Bar visible on all data tabs */}
          {['overview', 'win-loss', 'loss-patterns', 'funnel', 'explorer'].includes(activeTab) && (
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
            />
          )}

          {renderActivePage()}
        </main>
      </div>
    </div>
  );
}

export default App;
