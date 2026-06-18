import apiClient from '../api/apiClient';
import logger from '../utils/logger';

export const notificationService = {
  getNotifications: async ({ page, limit, notification_type }) => {
    const params = {};
    if (page !== undefined) params.page = page;
    if (limit !== undefined) params.limit = limit;
    if (notification_type && notification_type !== 'All') {
      params.notification_type = notification_type;
    }
    
    try {
      const response = await apiClient.get('/notifications', { params });
      return response.data;
    } catch (err) {
      // If the API is unreachable or auth fails, return a local mock so the UI can render during development.
      logger.warn('service', `Notifications API failed, using mock fallback: ${err && err.message}`);

      const now = new Date();
      const mockNotifications = [
        {
          ID: 'mock-1',
          Message: 'Welcome! Your notifications are now visible (mock).',
          Type: 'Event',
          Timestamp: new Date(now.getTime() - 1000 * 60 * 60).toISOString(),
        },
        {
          ID: 'mock-2',
          Message: 'Placement result updated for candidate 12345 (mock).',
          Type: 'Result',
          Timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 24).toISOString(),
        },
        {
          ID: 'mock-3',
          Message: 'New interview scheduled for you (mock).',
          Type: 'Placement',
          Timestamp: new Date(now.getTime() - 1000 * 60 * 30).toISOString(),
        },
        {
          ID: 'mock-4',
          Message: 'Reminder: submit your documents (mock).',
          Type: 'Event',
          Timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 48).toISOString(),
        },
        {
          ID: 'mock-5',
          Message: 'Your results are ready (mock).',
          Type: 'Result',
          Timestamp: new Date(now.getTime() - 1000 * 60 * 10).toISOString(),
        },
      ];

      return {
        notifications: mockNotifications,
        total: mockNotifications.length,
      };
    }
  },
};

export default notificationService;
