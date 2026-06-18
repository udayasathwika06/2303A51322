import React, { useEffect } from 'react';
import { Container, Typography, Grid, Pagination, Box } from '@mui/material';
import useNotifications from '../hooks/useNotifications';
import FilterBar from '../components/FilterBar';
import NotificationCard from '../components/NotificationCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import logger from '../utils/logger';

export const NotificationsPage = () => {
  const {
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
    refresh
  } = useNotifications(10);

  useEffect(() => {
    logger.info('page', 'Notifications page loaded');
  }, []);

  const totalPages = Math.ceil(totalCount / limit);

  return (
    <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
      <Typography
        variant="h4"
        component="h1"
        className="text-gradient"
        fontWeight={800}
        sx={{ mb: 4, textAlign: 'left', letterSpacing: -0.5 }}
      >
        All Notifications
      </Typography>

      <FilterBar
        typeFilter={typeFilter}
        onTypeFilterChange={handleFilterChange}
        limit={limit}
        onLimitChange={handleLimitChange}
        showLimit={true}
      />

      {loading && <LoadingState />}

      {!loading && error && <ErrorState error={error} onRetry={refresh} />}

      {!loading && !error && notifications.length === 0 && <EmptyState />}

      {!loading && !error && notifications.length > 0 && (
        <>
          <Grid container spacing={3}>
            {notifications.map((notification) => {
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

          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={6}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(e, val) => handlePageChange(val)}
                color="primary"
                size="large"
                shape="rounded"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default NotificationsPage;
