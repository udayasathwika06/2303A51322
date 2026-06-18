import React from 'react';
import { Card, CardContent, Typography, Chip, Badge, Box } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

export const NotificationCard = ({ notification, isRead, onMarkAsRead }) => {
  // Support both uppercase (API standard) and lowercase fallback keys defensively
  const id = notification.ID || notification.id;
  const message = notification.Message || notification.message;
  const type = notification.Type || notification.type;
  const timestamp = notification.Timestamp || notification.timestamp;

  // Styling properties per notification type
  const getTypeColors = (t) => {
    switch (t) {
      case 'Placement':
        return { color: 'error', label: 'Placement' }; // Placement weight = 3 (high importance)
      case 'Result':
        return { color: 'warning', label: 'Result' };   // Result weight = 2
      case 'Event':
        return { color: 'success', label: 'Event' };    // Event weight = 1
      default:
        return { color: 'default', label: t };
    }
  };

  const typeConfig = getTypeColors(type);

  const handleClick = () => {
    if (!isRead && onMarkAsRead) {
      onMarkAsRead(id);
    }
  };

  const formattedDate = () => {
    if (!timestamp) return '';
    try {
      const cleanTimestamp = timestamp.replace(' ', 'T'); // Convert to standard format
      return new Date(cleanTimestamp).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return timestamp;
    }
  };

  return (
    <Card
      onClick={handleClick}
      className={`animate-card ${!isRead ? 'card-unread card-highlight' : ''}`}
      sx={{
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        borderRadius: 3,
        border: '1px solid',
        borderColor: isRead ? 'divider' : 'primary.light',
        boxShadow: isRead ? 0 : '0 4px 12px rgba(59, 130, 246, 0.05)',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
          borderColor: 'primary.main',
        },
        position: 'relative',
        overflow: 'visible',
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 2 }}>
          <Chip
            label={typeConfig.label}
            color={typeConfig.color}
            size="small"
            sx={{ fontWeight: 600, borderRadius: 2 }}
          />
          {!isRead && (
            <Badge
              badgeContent="NEW"
              color="primary"
              sx={{
                '& .MuiBadge-badge': {
                  position: 'static',
                  transform: 'none',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  px: 1.2,
                  py: 0.8,
                  borderRadius: 1.5,
                },
              }}
            />
          )}
        </Box>
        <Typography
          variant="body1"
          color="text.primary"
          sx={{
            fontWeight: isRead ? 400 : 600,
            mb: 2,
            textAlign: 'left',
            lineHeight: 1.5,
          }}
        >
          {message}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, color: 'text.secondary' }}>
          <CalendarTodayIcon sx={{ fontSize: 15 }} />
          <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
            {formattedDate()}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
