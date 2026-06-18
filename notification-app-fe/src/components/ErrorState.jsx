import React from 'react';
import { Box, Typography, Alert, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineRounded';

export const ErrorState = ({ error, onRetry }) => {
  let displayMessage = "Something went wrong";

  if (error) {
    if (error.response && error.response.status === 401) {
      displayMessage = "Authentication failed";
    } else if (
      error.request ||
      error.message?.toLowerCase().includes('network') ||
      error.message?.toLowerCase().includes('connect')
    ) {
      displayMessage = "Unable to connect to server";
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '250px',
        gap: 2,
        p: 2,
      }}
    >
      <Alert
        severity="error"
        icon={<ErrorOutlineIcon fontSize="large" />}
        sx={{
          width: '100%',
          maxWidth: '500px',
          borderRadius: 3,
          '& .MuiAlert-message': {
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          },
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          Error Encountered
        </Typography>
        <Typography variant="body2">
          {displayMessage}
        </Typography>
        {onRetry && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={onRetry}
            sx={{ mt: 1, alignSelf: 'flex-start' }}
          >
            Try Again
          </Button>
        )}
      </Alert>
    </Box>
  );
};

export default ErrorState;
