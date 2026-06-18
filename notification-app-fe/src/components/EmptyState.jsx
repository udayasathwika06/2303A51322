import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import NotificationsOffIcon from '@mui/icons-material/NotificationsOff';

export const EmptyState = () => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '250px', width: '100%' }}>
      <Paper
        elevation={0}
        sx={{
          padding: 4,
          textAlign: 'center',
          backgroundColor: 'background.paper',
          border: '1px dashed',
          borderColor: 'divider',
          borderRadius: 3,
          maxWidth: '400px',
          width: '100%',
        }}
      >
        <NotificationsOffIcon color="action" sx={{ fontSize: 48, mb: 2 }} />
        <Typography variant="h6" color="text.primary" gutterBottom>
          No Notifications
        </Typography>
        <Typography variant="body2" color="text.secondary">
          No notifications found
        </Typography>
      </Paper>
    </Box>
  );
};

export default EmptyState;
