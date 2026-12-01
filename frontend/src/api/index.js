import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || (typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:8000/api/v1' : 'https://investtrack-ai.onrender.com/api/v1');

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 45000, // 45s timeout to handle serverless/cloud cold starts gracefully
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 — try token refresh safely without infinite loops
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const url = original?.url || '';

    // Do not attempt token refresh for authentication endpoints
    const isAuthRequest = url.includes('/auth/token/') || url.includes('/auth/token/refresh/') || url.includes('/auth/register/');

    if (error.response?.status === 401 && !original?._retry && !isAuthRequest) {
      original._retry = true;
      const refresh = localStorage.getItem('refresh_token');

      if (refresh) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              original.headers.Authorization = `Bearer ${token}`;
              return api(original);
            })
            .catch((err) => Promise.reject(err));
        }

        isRefreshing = true;

        try {
          const res = await axios.post(`${API_BASE}/auth/token/refresh/`, { refresh }, { timeout: 30000 });
          const newAccess = res.data.access;
          localStorage.setItem('access_token', newAccess);
          original.headers.Authorization = `Bearer ${newAccess}`;
          processQueue(null, newAccess);
          return api(original);
        } catch (refreshErr) {
          processQueue(refreshErr, null);
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          // Only redirect if not already on auth pages to avoid refresh loop
          if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login') && !window.location.pathname.startsWith('/register')) {
            window.location.href = '/login';
          }
          return Promise.reject(refreshErr);
        } finally {
          isRefreshing = false;
        }
      } else {
        localStorage.removeItem('access_token');
        if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login') && !window.location.pathname.startsWith('/register')) {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// --- Auth ---
export const authAPI = {
  login: (data) => api.post('/auth/token/', data),
  register: (data) => api.post('/auth/register/', data),
  getProfile: () => api.get('/auth/profile/'),
  updateProfile: (data) => api.patch('/auth/profile/', data),
  changePassword: (data) => api.post('/auth/change-password/', data),
  refreshToken: (refresh) => api.post('/auth/token/refresh/', { refresh }),
};

// --- Portfolio ---
export const portfolioAPI = {
  getSummary: () => api.get('/portfolio/summary/'),
  getPortfolio: () => api.get('/portfolio/'),
  getHoldings: () => api.get('/portfolio/holdings/'),
  getTransactions: (params) => api.get('/portfolio/transactions/', { params }),
  addTransaction: (data) => api.post('/portfolio/transactions/', data),
  deleteTransaction: (id) => api.delete(`/portfolio/transactions/${id}/`),
  // Brokers & Live Sync
  getBrokers: () => api.get('/portfolio/brokers/'),
  connectBroker: (data) => api.post('/portfolio/brokers/connect/', data),
  syncBroker: (id) => api.post(`/portfolio/brokers/${id}/sync/`),
  disconnectBroker: (id) => api.post(`/portfolio/brokers/${id}/disconnect/`),
  importStatement: (formData) =>
    api.post('/portfolio/import-statement/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  refreshPrices: () => api.post('/portfolio/refresh-prices/'),
};

// --- Stocks ---
export const stocksAPI = {
  getQuote: (symbol) => api.get(`/stocks/${symbol}/quote/`),
  getHistory: (symbol, params) => api.get(`/stocks/${symbol}/history/`, { params }),
  getInfo: (symbol) => api.get(`/stocks/${symbol}/info/`),
  getNews: (symbol) => api.get(`/stocks/${symbol}/news/`),
  getTechnicals: (symbol) => api.get(`/stocks/${symbol}/technicals/`),
  getQuarterly: (symbol) => api.get(`/stocks/${symbol}/quarterly/`),
  search: (q) => api.get('/stocks/search/', { params: { q } }),
  getMultipleQuotes: (symbols) => api.post('/stocks/quotes/', { symbols }),
};

// --- Watchlist ---
export const watchlistAPI = {
  getWatchlist: () => api.get('/watchlist/'),
  addToWatchlist: (data) => api.post('/watchlist/', data),
  removeFromWatchlist: (id) => api.delete(`/watchlist/${id}/`),
};

// --- Alerts ---
export const alertsAPI = {
  getAlerts: () => api.get('/alerts/'),
  createAlert: (data) => api.post('/alerts/', data),
  deleteAlert: (id) => api.delete(`/alerts/${id}/`),
  getNotifications: () => api.get('/alerts/notifications/'),
  markNotificationRead: (id) => api.patch(`/alerts/notifications/${id}/`, { is_read: true }),
};

// --- AI Engines (All Specialized Agents) ---
export const aiAPI = {
  ask: (data) => api.post('/ai/ask/', data),
  analyzeStock: (symbol) => api.get(`/ai/stock-analysis/${symbol}/`),
  getPortfolioAnalyst: () => api.get('/ai/portfolio-analyst/'),
  getQuarterlyAnalyst: (symbol) => api.get(`/ai/quarterly/${symbol}/`),
  getNewsSentiment: (params) => api.get('/ai/news-sentiment/', { params }),
  getHealthScore: () => api.get('/ai/health-score/'),
  getTradeIdeas: () => api.get('/ai/trade-ideas/'),
  getWhyMoved: () => api.get('/ai/why-moved/'),
  compareStocks: (params) => api.get('/ai/compare/', { params }),
};

// --- Analytics ---
export const analyticsAPI = {
  getSectorAllocation: () => api.get('/analytics/sector-allocation/'),
  getRiskMetrics: () => api.get('/analytics/risk/'),
  getDiversification: () => api.get('/analytics/diversification/'),
  getBenchmark: () => api.get('/analytics/benchmark/'),
  getPerformance: (params) => api.get('/analytics/performance/', { params }),
  getTaxHarvesting: () => api.get('/analytics/tax-loss-harvesting/'),
};

// --- Reports & Earnings Automation ---
export const reportsAPI = {
  getWeeklyReport: () => api.get('/reports/weekly/'),
  getEarningsCalendar: () => api.get('/reports/earnings-calendar/'),
};

// --- Indian Markets & Day Trader System (NSE / BSE) ---
export const indianAPI = {
  getPulse: (refresh = false) => api.get('/stocks/indian-pulse/', { params: refresh ? { refresh: 'true' } : {} }),
  getScanners: (refresh = false) => api.get('/stocks/indian-scanners/', { params: refresh ? { refresh: 'true' } : {} }),
  calculatePosition: (data) => api.post('/stocks/position-calculator/', data),
  simulateTrade: (data) => api.post('/stocks/simulate-trade/', data),
};

export default api;
