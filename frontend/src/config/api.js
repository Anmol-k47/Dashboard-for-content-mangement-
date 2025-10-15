// Robust API configuration that works both in typical React tooling and plain browsers

// Resolve environment-like values safely in browser contexts
const _resolveEnv = () => {
  if (typeof process !== 'undefined' && process.env) return process.env;
  if (typeof window !== 'undefined') {
    // allow injection via window.__ENV or window.__APP_ENV if you prefer runtime overrides
    if (window.__ENV && typeof window.__ENV === 'object') return window.__ENV;
    if (window.__APP_ENV && typeof window.__APP_ENV === 'object') return window.__APP_ENV;
  }
  return {};
};

const env = _resolveEnv();

// Build a sensible default BASE_URL:
// 1) explicit REACT_APP_API_URL or API_URL from env-like objects
// 2) fallback to same host + /api (useful when backend is proxied during dev)
// 3) final fallback to localhost backend
const DEFAULT_BASE_URL = (() => {
  const explicit = env.REACT_APP_API_URL || env.API_URL;
  if (explicit) return explicit;
  if (typeof window !== 'undefined' && window.location) {
    const port = window.location.port ? `:${window.location.port}` : '';
    return `${window.location.protocol}//${window.location.hostname}${port}/api`;
  }
  return 'http://localhost:5000/api';
})();

// Professional API configuration
export const API_CONFIG = {
  BASE_URL: DEFAULT_BASE_URL,
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
};

// API endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/',
  REGISTER: '/register',
  LOGOUT: '/logout',

  // Health
  HEALTH: '/health',

  // Content Management
  STREAM_SOURCE: {
    GET: '/stream_source/get_stream',
    PUT: '/stream_source/put_stream',
  },

  // Trending
  TRENDING: {
    GET: '/trending/get_trending',
    PUT: '/trending/put_trending',
  },

  // Notifications
  NOTIFICATION: '/sendNotification',

  // Lists
  LIST: {
    GET: '/list/get_list',
    PUT: '/list/put_list',
  },

  // TV
  TV: {
    GET: '/tv/get_tv',
    PUT: '/tv/put_tv',
  },
};

// Ensure endpoint concatenation is safe
export const createApiUrl = (endpoint) => {
  const base = API_CONFIG.BASE_URL.replace(/\/+$/, ''); // remove trailing slash
  const ep = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${base}${ep}`;
};

// Request headers helper
export const getAuthHeaders = () => {
  const safeLocalStorage = (key) => {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  };

  const userName = safeLocalStorage('userName');
  const password = safeLocalStorage('password');

  return {
    'Content-Type': 'application/json',
    'x-user': userName || '',
    'x-pass': password || '',
  };
};

// Allow runtime override (optional)
export const setBaseUrl = (url) => {
  if (typeof url === 'string' && url.length) {
    API_CONFIG.BASE_URL = url;
  }
};

export default API_CONFIG;