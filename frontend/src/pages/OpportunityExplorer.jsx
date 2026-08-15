import React, { useState, useEffect } from 'react';
import { fetchOpportunities } from '../services/api';
import { Search, ChevronLeft, ChevronRight, CheckCircle, XCircle } from 'lucide-react';

const OpportunityExplorer = ({ filters }) => {
  const [data, setData] = useState({ total: 0, records: [] });
  const [search, setSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const limit = 15;
  const [loading, setLoading] = useState(false);

  const loadRecords = async () => {
    setLoading(true);
    try {
      const res = await fetchOpportunities(filters, search, limit, offset);
      setData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setOffset(0);
  }, [filters, search]);

  useEffect(() => {
    loadRecords();
  }, [filters, search, offset]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Opportunity Explorer</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Searchable, filterable, and paginated B2B opportunity dataset records</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search company, ID, rep..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-500 font-medium focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="p-6 glass-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-3">Opp ID</th>
                <th className="py-3 px-3">Company</th>
                <th className="py-3 px-3">Industry</th>
                <th className="py-3 px-3">Sales Rep</th>
                <th className="py-3 px-3">Deal Size</th>
                <th className="py-3 px-3">Stage</th>
                <th className="py-3 px-3">Days in Pipeline</th>
                <th className="py-3 px-3">Competitor</th>
                <th className="py-3 px-3">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-slate-800 dark:text-slate-300">
              {loading ? (
                <tr>
                  <td colSpan="9" className="py-8 text-center text-slate-500 font-semibold">Loading opportunity records...</td>
                </tr>
              ) : data.records.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-8 text-center text-slate-500 font-semibold">No opportunities match the current query or filters.</td>
                </tr>
              ) : (
                data.records.map((row) => (
                  <tr key={row.opportunity_id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">{row.opportunity_id}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{row.company_name}</td>
                    <td className="py-2.5 px-3 font-semibold">{row.industry}</td>
                    <td className="py-2.5 px-3 font-semibold">{row.sales_rep}</td>
                    <td className="py-2.5 px-3 font-extrabold text-slate-900 dark:text-slate-200">${row.deal_size?.toLocaleString()}</td>
                    <td className="py-2.5 px-3 font-semibold">{row.sales_stage}</td>
                    <td className="py-2.5 px-3 font-semibold">{row.days_in_pipeline} Days</td>
                    <td className="py-2.5 px-3 font-semibold">
                      {row.competitor_involved ? (
                        <span className="text-amber-700 dark:text-amber-400 font-bold">{row.competitor_name}</span>
                      ) : (
                        <span className="text-slate-500 dark:text-slate-500">None</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      {row.outcome === 'Won' ? (
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 inline-flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3" />
                          <span>Won</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300 dark:border-rose-800 inline-flex items-center space-x-1">
                          <XCircle className="w-3 h-3" />
                          <span>Lost</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-medium">
          <div>
            Showing {data.records.length > 0 ? offset + 1 : 0} to {Math.min(offset + limit, data.total)} of {data.total} records
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setOffset(prev => Math.max(0, prev - limit))}
              disabled={offset === 0}
              className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-900 dark:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-slate-900 dark:text-slate-200">
              Page {Math.floor(offset / limit) + 1} of {Math.ceil(data.total / limit) || 1}
            </span>
            <button
              onClick={() => setOffset(prev => prev + limit)}
              disabled={offset + limit >= data.total}
              className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-900 dark:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityExplorer;
