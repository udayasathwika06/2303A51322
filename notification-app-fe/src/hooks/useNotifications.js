import { useState, useEffect, useCallback } from 'react';
import notificationService from '../services/notificationService';
import logger from '../utils/logger';

export const useNotifications = (initialLimit = 10) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(initialLimit);
  const [typeFilter, setTypeFilter] = useState('All');
  const [totalCount, setTotalCount] = useState(0);

  // Read notifications stored in localStorage
  const [readIds, setReadIds] = useState(() => {
    try {
      const saved = localStorage.getItem('read_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Mark a notification as read and save to localStorage
  const markAsRead = useCallback((id) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      localStorage.setItem('read_notifications', JSON.stringify(updated));
      return updated;
    });
    // Log user actions
    logger.info('action', 'Notification opened');
    logger.info('action', 'Notification marked as read');
  }, []);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationService.getNotifications({
        page,
        limit,
        notification_type: typeFilter,
      });

      if (data && Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
        // Estimate total or read from API fields (e.g. data.total or data.totalCount if available)
        const total = data.total || data.totalCount || data.count || 
          (data.notifications.length < limit ? (page - 1) * limit + data.notifications.length : page * limit + 10);
        setTotalCount(total);
      } else {
        throw new Error('Unexpected API Response');
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, typeFilter]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    logger.info('action', 'Pagination changed');
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
    logger.info('action', 'Pagination changed');
  };

  const handleFilterChange = (newFilter) => {
    setTypeFilter(newFilter);
    setPage(1);
    logger.info('action', 'Filter changed');
  };

  return {
    notifications,
    loading,
    error,
    page,
    limit,
    typeFilter,
    totalCount,
    readIds,
    markAsRead,
    handlePageChange,
    handleLimitChange,
    handleFilterChange,
    refresh: fetchNotifications,
  };
};

export default useNotifications;
