import axios from 'axios';
import { API_CONFIG, API_ENDPOINTS, createApiUrl, getAuthHeaders } from '../config/api';

// Professional API service with error handling and retry logic
class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const authHeaders = getAuthHeaders();
        config.headers = { ...config.headers, ...authHeaders };
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        console.log(`✅ API Response: ${response.status} ${response.config.url}`);
        return response;
      },
      async (error) => {
        const originalRequest = error.config;

        // Retry logic for network errors
        const MAX_RETRIES = 1;
        if ((error.code === 'ECONNABORTED' || error.message.includes('timeout')) &&
            (originalRequest._retryCount || 0) < MAX_RETRIES) {
          originalRequest._retryCount = (originalRequest._retryCount || 0) + 1;
          console.log(`🔄 Retrying request (${originalRequest._retryCount}/${MAX_RETRIES})...`);
          return this.client(originalRequest);
        }

        // Handle authentication errors
        if (error.response?.status === 401) {
          console.log('🔐 Authentication failed, redirecting to login');
          localStorage.clear();
          window.location.href = '/';
        }

        console.error('❌ API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Generic request method
  async request(path, method = 'GET', data = null) {
    try {
      const response = await this.client({
        url: createApiUrl(path),
        method,
        data,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Authentication
  login(credentials) {
    return this.request('/', 'POST', credentials);
  }

  register(userData) {
    return this.request('/register', 'POST', userData);
  }

  // Content management
  getStream(streamData) {
    return this.request('/stream_source/get_stream', 'POST', streamData);
  }

  putStream(streamData) {
    return this.request('/stream_source/put_stream', 'POST', streamData);
  }

  // Trending
  getTrending() {
    return this.request('/trending/get_trending', 'GET');
  }

  putTrending(trendingData) {
    return this.request('/trending/put_trending', 'POST', trendingData);
  }

  // Notifications
  sendNotification(notificationData) {
    return this.request('/sendNotification', 'POST', notificationData);
  }

  // Health check
  healthCheck() {
    return this.request('/health', 'GET');
  }

  // Centralized error handling
  handleError(error) {
    if (error.response) {
      return {
        message: error.response.data?.message || 'Server error',
        status: error.response.status,
        data: error.response.data,
      };
    } else if (error.request) {
      return {
        message: 'Network error - please check your connection',
        status: 0,
        data: null,
      };
    } else {
      return {
        message: error.message || 'Unknown error occurred',
        status: 0,
        data: null,
      };
    }
  }
}

// Export singleton instance
export default new ApiService();
