import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

const industries = ["Technology", "Healthcare", "Manufacturing", "Financial Services", "Retail & E-Commerce", "Energy & Utilities", "Telecommunications"];
const regions = ["North America", "Europe", "Asia Pacific", "Latin America"];
const leadSources = ["Inbound Website", "Outbound Sales", "Partner Referral", "Trade Show", "Content Marketing"];
const products = ["Cloud Platform", "Enterprise CRM", "Cybersecurity Suite", "Data Analytics Engine", "ERP System"];
const quarters = ["Q1", "Q2", "Q3", "Q4"];

const FilterBar = ({ filters, onFilterChange, onResetFilters }) => {
  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="bg-white border border-slate-200 dark:bg-slate-900/80 dark:border-slate-800 rounded-2xl p-4 mb-6 shadow-sm dark:shadow-xl backdrop-blur-md transition-colors duration-200">
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Global Analytics Filters</h3>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-indigo-600 text-white">
              {activeCount} Active
            </span>
          )}
        </div>

        {activeCount > 0 && (
          <button
            onClick={onResetFilters}
            className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Industry Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Industry</label>
          <select
            value={filters.industry || ''}
            onChange={(e) => onFilterChange('industry', e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Industries</option>
            {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
          </select>
        </div>

        {/* Region Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Region</label>
          <select
            value={filters.region || ''}
            onChange={(e) => onFilterChange('region', e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Regions</option>
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Lead Source Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Lead Source</label>
          <select
            value={filters.lead_source || ''}
            onChange={(e) => onFilterChange('lead_source', e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Lead Sources</option>
            {leadSources.map(ls => <option key={ls} value={ls}>{ls}</option>)}
          </select>
        </div>

        {/* Product Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Product Category</label>
          <select
            value={filters.product_category || ''}
            onChange={(e) => onFilterChange('product_category', e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Products</option>
            {products.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        {/* Quarter Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Fiscal Quarter</label>
          <select
            value={filters.quarter || ''}
            onChange={(e) => onFilterChange('quarter', e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Quarters</option>
            {quarters.map(q => <option key={q} value={q}>{q}</option>)}
          </select>
        </div>

        {/* Outcome Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Outcome</label>
          <select
            value={filters.outcome || ''}
            onChange={(e) => onFilterChange('outcome', e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="">Won & Lost</option>
            <option value="Won">Closed Won Only</option>
            <option value="Lost">Closed Lost Only</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
