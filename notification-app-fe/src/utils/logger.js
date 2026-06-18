import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL || import.meta.env.REACT_APP_BASE_URL || 'http://4.224.186.213/evaluation-service';
const TOKEN = import.meta.env.VITE_TOKEN || import.meta.env.REACT_APP_TOKEN;

console.info('[logger] baseURL=', BASE_URL, 'tokenLoaded=', !!TOKEN, 'tokenPreview=', TOKEN ? `${TOKEN.slice(0, 8)}...` : 'missing');

// Create a raw Axios instance specifically for logs to prevent infinite interceptor loops
const logAxios = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

if (TOKEN) {
  logAxios.defaults.headers.common['Authorization'] = `Bearer ${TOKEN}`;
}

export const logger = {
  // Simple circuit-breaker to avoid flooding the console and network when logging endpoint is unreachable
  _disabledUntil: 0,
  _consecutiveFailures: 0,
  log: async (level, pkg, message) => {
    const now = Date.now();
    if (logger._disabledUntil && now < logger._disabledUntil) {
      // Suppress attempts while disabled
      return;
    }

    try {
      const payload = {
        stack: 'frontend',
        level, // 'info', 'warn', 'error'
        package: pkg, // e.g., 'auth', 'page', 'api', 'action', 'error'
        message,
      };

      // Perform the POST asynchronously
      await logAxios.post('/logs', payload);

      // reset failure counter on success
      logger._consecutiveFailures = 0;
    } catch (err) {
      logger._consecutiveFailures = (logger._consecutiveFailures || 0) + 1;

      // If we see several consecutive failures, disable logging for a short cooldown
      if (logger._consecutiveFailures >= 3) {
        // disable for 5 minutes
        logger._disabledUntil = Date.now() + 5 * 60 * 1000;
        console.warn(`Logging disabled for 5 minutes due to repeated failures`);
      }

      // Direct console.warn is allowed for fallback visibility
      const msg = err && err.message ? err.message : String(err);
      console.warn('Logging API failed:', msg);
    }
  },
  info: (pkg, message) => logger.log('info', pkg, message),
  warn: (pkg, message) => logger.log('warn', pkg, message),
  error: (pkg, message) => logger.log('error', pkg, message),
};

// Initial setup validation logging
if (!TOKEN) {
  logger.error('auth', 'Missing token');
} else {
  logger.info('auth', 'Token initialized');
}

export default logger;
