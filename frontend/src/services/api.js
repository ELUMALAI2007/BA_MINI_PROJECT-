import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const fetchHealth = async () => {
  const res = await client.get('/health');
  return res.data;
};

export const fetchSummary = async (filters = {}) => {
  const res = await client.get('/summary', { params: filters });
  return res.data;
};

export const fetchWinLossBreakdowns = async (filters = {}) => {
  const res = await client.get('/win-loss', { params: filters });
  return res.data;
};

export const fetchLossPatterns = async (filters = {}) => {
  const res = await client.get('/loss-patterns', { params: filters });
  return res.data;
};

export const fetchFunnelAnalysis = async (filters = {}) => {
  const res = await client.get('/funnel', { params: filters });
  return res.data;
};

export const fetchRecommendations = async (filters = {}) => {
  const res = await client.get('/recommendations', { params: filters });
  return res.data;
};

export const fetchOpportunities = async (filters = {}, search = '', limit = 50, offset = 0) => {
  const res = await client.get('/opportunities', {
    params: { ...filters, search, limit, offset }
  });
  return res.data;
};

export const predictDealWin = async (payload) => {
  const res = await client.post('/predict', payload);
  return res.data;
};

export const fetchModelMetrics = async () => {
  const res = await client.get('/model-metrics');
  return res.data;
};

export const fetchFeatureImportance = async () => {
  const res = await client.get('/feature-importance');
  return res.data;
};

export const fetchDataQualityAudit = async () => {
  const res = await client.get('/data-quality');
  return res.data;
};

export const uploadCustomDataset = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await client.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return res.data;
};

export default client;
