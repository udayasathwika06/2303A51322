import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export const LoadingState = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '300px',
        gap: 2,
      }}
    >
      <CircularProgress color="primary" size={50} thickness={4} />
      <Typography variant="body1" color="text.secondary" fontWeight={500}>
        Loading notifications...
      </Typography>
    </Box>
  );
};

export default LoadingState;
