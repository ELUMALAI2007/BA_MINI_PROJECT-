import React, { useState } from 'react';
import PredictionGauge from '../components/PredictionGauge';
import { predictDealWin } from '../services/api';
import { BrainCircuit, CheckCircle2, AlertTriangle, Sparkles, Loader2 } from 'lucide-react';

const PredictionCenter = () => {
  const [formData, setFormData] = useState({
    industry: 'Technology',
    company_size: 'Enterprise (1000+)',
    region: 'North America',
    lead_source: 'Inbound Website',
    sales_rep: 'Sarah Jenkins',
    product_category: 'Cloud Platform',
    deal_size: 175000,
    discount_percent: 10,
    days_in_pipeline: 35,
    number_of_contacts: 5,
    competitor_involved: false,
    competitor_name: 'None',
    customer_relationship: 'Existing Client',
    previous_customer: true,
    decision_maker_engaged: true,
    proposal_submitted: true,
    demo_completed: true,
    follow_up_count: 7,
    customer_budget: 'Budget Approved',
    urgency_level: 'High',
    contract_length: '24 Months',
    payment_terms: 'Annual Upfront',
    quarter: 'Q3'
  });

  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await predictDealWin(formData);
      setPrediction(res);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to predict deal win probability.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">New Opportunity Win Predictor</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Enter opportunity parameters to calculate machine learning win probability and receive explanation drivers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form Column (2 Cols) */}
        <form onSubmit={handlePredict} className="lg:col-span-2 p-6 glass-card space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <BrainCircuit className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Deal Attributes & Parameters</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            {/* Industry */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Industry</label>
              <select
                value={formData.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                {["Technology", "Healthcare", "Manufacturing", "Financial Services", "Retail & E-Commerce", "Energy & Utilities", "Telecommunications"].map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>

            {/* Deal Size */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Deal Size ($ USD)</label>
              <input
                type="number"
                value={formData.deal_size}
                onChange={(e) => handleChange('deal_size', parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Days in Pipeline */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Days in Pipeline</label>
              <input
                type="number"
                value={formData.days_in_pipeline}
                onChange={(e) => handleChange('days_in_pipeline', parseInt(e.target.value) || 0)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Discount Percent */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Discount %</label>
              <input
                type="number"
                value={formData.discount_percent}
                onChange={(e) => handleChange('discount_percent', parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Competitor Involved */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Competitor Involved?</label>
              <select
                value={formData.competitor_involved ? 'true' : 'false'}
                onChange={(e) => handleChange('competitor_involved', e.target.value === 'true')}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                <option value="false">No Competitor</option>
                <option value="true">Competitor Present</option>
              </select>
            </div>

            {/* Competitor Name */}
            {formData.competitor_involved && (
              <div>
                <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Competitor Name</label>
                <select
                  value={formData.competitor_name}
                  onChange={(e) => handleChange('competitor_name', e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
                >
                  {["CompeteCorp", "RivalTech", "GlobalRival", "AlphaCompetitor"].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            )}

            {/* Decision Maker Engaged */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Decision Maker Engaged?</label>
              <select
                value={formData.decision_maker_engaged ? 'true' : 'false'}
                onChange={(e) => handleChange('decision_maker_engaged', e.target.value === 'true')}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                <option value="true">Yes - Engaged</option>
                <option value="false">No - Not Engaged</option>
              </select>
            </div>

            {/* Customer Budget */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Customer Budget Status</label>
              <select
                value={formData.customer_budget}
                onChange={(e) => handleChange('customer_budget', e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                {["Budget Approved", "Pending Approval", "No Dedicated Budget"].map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* Demo Completed */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Demo Completed?</label>
              <select
                value={formData.demo_completed ? 'true' : 'false'}
                onChange={(e) => handleChange('demo_completed', e.target.value === 'true')}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>

            {/* Follow-up Count */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Follow-up Touchpoints</label>
              <input
                type="number"
                value={formData.follow_up_count}
                onChange={(e) => handleChange('follow_up_count', parseInt(e.target.value) || 0)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Urgency */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Urgency Level</label>
              <select
                value={formData.urgency_level}
                onChange={(e) => handleChange('urgency_level', e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                {["High", "Medium", "Low"].map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>

            {/* Product Category */}
            <div>
              <label className="block text-slate-700 dark:text-slate-400 font-semibold mb-1">Product Category</label>
              <select
                value={formData.product_category}
                onChange={(e) => handleChange('product_category', e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500"
              >
                {["Cloud Platform", "Enterprise CRM", "Cybersecurity Suite", "Data Analytics Engine", "ERP System"].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-extrabold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Computing Prediction Model...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Predict Deal Win Probability</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Output Column (1 Col) */}
        <div className="space-y-6">
          {prediction ? (
            <>
              <PredictionGauge
                winProbability={prediction.win_probability}
                riskLevel={prediction.risk_level}
                confidence={prediction.confidence_level}
                predictionLabel={prediction.prediction_label}
              />

              {/* Factors Attribution */}
              <div className="p-5 glass-card space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Prediction Drivers & Factors</h4>

                {prediction.positive_factors?.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">Positive Drivers</span>
                    {prediction.positive_factors.map((f, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-800 dark:text-slate-300 bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg border border-emerald-200 dark:border-emerald-900/40 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                )}

                {prediction.negative_factors?.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-extrabold text-rose-600 dark:text-rose-400 uppercase tracking-wider block">Negative Risk Factors</span>
                    {prediction.negative_factors.map((f, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-800 dark:text-slate-300 bg-rose-50 dark:bg-rose-950/30 p-2 rounded-lg border border-rose-200 dark:border-rose-900/40 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="h-full min-h-[350px] p-6 rounded-2xl bg-slate-100 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800/80 border-dashed flex flex-col items-center justify-center text-center">
              <BrainCircuit className="w-12 h-12 text-slate-400 dark:text-slate-600 mb-3" />
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-300">Ready for Prediction</h4>
              <p className="text-xs text-slate-600 dark:text-slate-500 mt-1 max-w-xs font-medium">
                Fill in the opportunity parameters on the left and click "Predict Deal Win Probability" to generate ML scoring.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionCenter;
