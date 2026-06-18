import React, { useState, useEffect, useCallback } from 'react';
import { Container, Typography, Grid } from '@mui/material';
import notificationService from '../services/notificationService';
import FilterBar from '../components/FilterBar';
import NotificationCard from '../components/NotificationCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import logger from '../utils/logger';

export const PriorityNotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [typeFilter, setTypeFilter] = useState('All');
  const [topN, setTopN] = useState(10);

  // Read notifications stored in localStorage
  const [readIds, setReadIds] = useState(() => {
    try {
      const saved = localStorage.getItem('read_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    logger.info('page', 'Priority notifications page loaded');
  }, []);

  const fetchPriorityNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch a larger sample (e.g. 100) to calculate priority ranks on the client side
      const data = await notificationService.getNotifications({
        page: 1,
        limit: 100,
        notification_type: typeFilter,
      });

      if (data && Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
      } else {
        throw new Error('Unexpected API Response');
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [typeFilter]);

  useEffect(() => {
    fetchPriorityNotifications();
  }, [fetchPriorityNotifications]);

  const handleTypeFilterChange = (newFilter) => {
    setTypeFilter(newFilter);
    logger.info('action', 'Filter changed');
  };

  const handleTopNChange = (newTopN) => {
    setTopN(newTopN);
    logger.info('action', 'Top N changed');
  };

  const markAsRead = (id) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      localStorage.setItem('read_notifications', JSON.stringify(updated));
      return updated;
    });
    logger.info('action', 'Notification opened');
    logger.info('action', 'Notification marked as read');
  };

  // Process sorting logic
  const getProcessedNotifications = () => {
    if (notifications.length === 0) return [];

    const typeWeights = {
      Placement: 3,
      Result: 2,
      Event: 1,
    };

    // Calculate timestamps
    const itemsWithTime = notifications.map((n) => {
      const timestamp = n.Timestamp || n.timestamp;
      const cleanTs = timestamp ? timestamp.replace(' ', 'T') : '';
      const time = cleanTs ? new Date(cleanTs).getTime() : 0;
      return { ...n, epochTime: time };
    });

    const epochs = itemsWithTime.map((item) => item.epochTime).filter((t) => t > 0);
    const minTime = epochs.length > 0 ? Math.min(...epochs) : 0;
    const maxTime = epochs.length > 0 ? Math.max(...epochs) : 0;

    const itemsWithScore = itemsWithTime.map((item) => {
      const type = item.Type || item.type;
      const typeWeight = typeWeights[type] || 0;

      let recencyWeight = 0;
      if (maxTime > minTime && item.epochTime > 0) {
        recencyWeight = (item.epochTime - minTime) / (maxTime - minTime);
      }

      const priorityScore = typeWeight + recencyWeight;
      return { ...item, priorityScore };
    });

    // Sort descending by priorityScore
    const sorted = [...itemsWithScore].sort((a, b) => b.priorityScore - a.priorityScore);

    // Slice to Top N
    return sorted.slice(0, topN);
  };

  const processedNotifications = getProcessedNotifications();

  return (
    <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
      <Typography
        variant="h4"
        component="h1"
        className="text-gradient"
        fontWeight={800}
        sx={{ mb: 4, textAlign: 'left', letterSpacing: -0.5 }}
      >
        Priority Notifications
      </Typography>

      <FilterBar
        typeFilter={typeFilter}
        onTypeFilterChange={handleTypeFilterChange}
        topN={topN}
        onTopNChange={handleTopNChange}
        showTopN={true}
      />

      {loading && <LoadingState />}

      {!loading && error && <ErrorState error={error} onRetry={fetchPriorityNotifications} />}

      {!loading && !error && processedNotifications.length === 0 && <EmptyState />}

      {!loading && !error && processedNotifications.length > 0 && (
        <Grid container spacing={3}>
          {processedNotifications.map((notification) => {
            const id = notification.ID || notification.id;
            return (
              <Grid item xs={12} sm={6} md={4} key={id}>
                <NotificationCard
                  notification={notification}
                  isRead={readIds.includes(id)}
                  onMarkAsRead={markAsRead}
                />
              </Grid>
            );
          })}
        </Grid>
      )}
    </Container>
  );
};

export default PriorityNotificationsPage;
