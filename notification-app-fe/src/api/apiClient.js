import axios from 'axios';
import logger from '../utils/logger';

const BASE_URL = import.meta.env.VITE_BASE_URL || import.meta.env.REACT_APP_BASE_URL || 'http://4.224.186.213/evaluation-service';
const TOKEN = import.meta.env.VITE_TOKEN || import.meta.env.REACT_APP_TOKEN;

console.info('[apiClient] baseURL=', BASE_URL, 'tokenLoaded=', !!TOKEN, 'tokenPreview=', TOKEN ? `${TOKEN.slice(0, 8)}...` : 'missing');

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Attach authorization header
    if (TOKEN) {
      config.headers.Authorization = `Bearer ${TOKEN}`;
    }

    // Log request starting events
    if (config.url && config.url.includes('/notifications')) {
      logger.info('api', 'Notification fetch started');
    }

    return config;
  },
  (error) => {
    logger.error('api', `Request configuration error: ${error.message}`);
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Log response success events
    if (response.config.url && response.config.url.includes('/notifications')) {
      logger.info('api', 'Notification fetch success');
    }

    return response;
  },
  (error) => {
    // Detect request URL
    const isNotificationsUrl = error.config && error.config.url && error.config.url.includes('/notifications');

    if (isNotificationsUrl) {
      logger.error('api', 'Notification fetch failure');
    }

    if (error.response) {
      // Server responded with a status code out of 2xx range
      const status = error.response.status;
      if (status === 401) {
        logger.error('auth', 'Unauthorized access');
        logger.error('auth', 'Authentication failure');
      } else {
        logger.error('api', `API error: Received status code ${status}`);
      }
    } else if (error.request) {
      // Request was made but no response was received
      logger.error('api', 'Network error: Unable to connect to server');
    } else {
      // Something else triggered the error
      logger.error('api', `Unexpected response: ${error.message}`);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
