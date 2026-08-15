import React, { useState, useEffect } from 'react';
import { fetchDataQualityAudit, uploadCustomDataset } from '../services/api';
import { UploadCloud, CheckCircle2, AlertCircle, Database, FileText, Loader2 } from 'lucide-react';

const DataQualityUpload = ({ onDataUploaded }) => {
  const [audit, setAudit] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [error, setError] = useState(null);

  const loadAudit = async () => {
    try {
      const res = await fetchDataQualityAudit();
      setAudit(res);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAudit();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setUploadResult(null);

    try {
      const res = await uploadCustomDataset(file);
      setUploadResult(res);
      loadAudit();
      if (onDataUploaded) onDataUploaded();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to process custom CSV dataset.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Data Quality & CSV Upload Center</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Dataset health diagnostic audit and dynamic custom B2B CSV dataset uploader</p>
      </div>

      {/* Data Health Diagnostic Audit Grid */}
      {audit && (
        <div className="p-6 glass-card space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Current Dataset Health Diagnostics Audit</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-center">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Raw Input Rows</span>
              <span className="text-lg font-black text-slate-900 dark:text-white">{audit.raw_rows}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Cleaned Rows</span>
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">{audit.cleaned_rows}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Duplicates Removed</span>
              <span className="text-lg font-black text-amber-600 dark:text-amber-400">{audit.duplicates_removed}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Missing Imputed</span>
              <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">{audit.missing_values_filled}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Outliers Capped</span>
              <span className="text-lg font-black text-rose-600 dark:text-rose-400">{audit.outliers_capped}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Total Columns</span>
              <span className="text-lg font-black text-cyan-600 dark:text-cyan-400">{audit.columns_count}</span>
            </div>
          </div>
        </div>
      )}

      {/* CSV Dataset Upload Card */}
      <div className="p-6 glass-card space-y-4">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <UploadCloud className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upload Custom B2B Opportunities CSV</h3>
        </div>

        <div className="border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-indigo-500/50 rounded-2xl p-8 text-center transition-all bg-slate-50/50 dark:bg-transparent">
          <UploadCloud className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Drag and drop your B2B .csv dataset here</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-4 font-medium">
            Supports custom B2B opportunity CSV files with columns like opportunity_id, industry, deal_size, sales_stage, outcome.
          </p>

          <label className="inline-flex items-center px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs cursor-pointer shadow-lg shadow-indigo-600/30 transition-all">
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                <span>Processing & Cleaning CSV...</span>
              </>
            ) : (
              <>
                <FileText className="w-4 h-4 mr-2" />
                <span>Select .CSV File</span>
              </>
            )}
            <input type="file" accept=".csv" onChange={handleFileUpload} disabled={uploading} className="hidden" />
          </label>
        </div>

        {uploadResult && (
          <div className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 text-xs flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <div>
              <p className="font-extrabold">{uploadResult.message}</p>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5 font-medium">
                Cleaned {uploadResult.audit?.cleaned_rows} rows from file '{uploadResult.filename}'. Analytics updated!
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-300 text-xs flex items-center space-x-3 font-medium">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataQualityUpload;
